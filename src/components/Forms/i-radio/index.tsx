import React, { useContext, InputHTMLAttributes, forwardRef } from 'react';
import styles from './index.module.less';
import RadioGroupContext from './context';
import RadioGroup from './group';

export type RadioVariant = 'regular' | 'bordered';

export interface IRadioProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size'
> {
  /**
   * 变体
   * - `regular`: 常规（默认）
   * - `bordered`: 带边框的块级样式
   */
  variant?: RadioVariant;

  /** 错误状态 */
  error?: boolean;

  /**
   * 单选框的值
   *
   * 在 Radio.Group 中使用时:
   * - 用于标识当前 Radio 的唯一值
   * - Group 通过比较 `context.value === props.value` 来判断是否选中
   * - 必须提供,否则无法正确管理选中状态
   *
   * 单独使用时:
   * - 作为原生 input[type="radio"] 的 value 属性
   * - 用于表单提交时的值
   */
  value?: any;

  /**
   * 是否选中（受控模式）
   *
   * 单独使用时:
   * - `checked`: 受控模式,组件选中状态由外部控制
   * - `defaultChecked`: 非受控模式,仅设置初始选中状态
   * - 不设置: 完全非受控
   *
   * 在 Radio.Group 中使用时:
   * - 此属性会被 Group 的 context 覆盖
   * - Group 通过 `value` 属性来控制选中状态
   * - 不应手动设置 checked
   */
  checked?: boolean;

  /**
   * 默认是否选中（非受控模式）
   *
   * 使用场景:
   * - 传统 HTML 表单(不需要 React 状态管理)
   * - SSR 场景下设置初始值
   *
   * 注意:
   * - 仅在组件首次渲染时生效
   * - Radio 一旦选中,无法通过再次点击取消选中(HTML Radio 原生行为)
   * - **推荐使用 Radio.Group 而不是单独的 Radio**
   *
   * @example
   * // 表单场景
   * <form>
   *   <IRadio name="plan" value="basic" defaultChecked>基础版</IRadio>
   *   <IRadio name="plan" value="pro">专业版</IRadio>
   * </form>
   */
  defaultChecked?: boolean;

  /** 尺寸 */
  size?: 'small' | 'medium' | 'large';
}

/**
 * IRadio - 单选框组件
 *
 * 支持两种使用方式:
 *
 * 1. 单独使用（受控/非受控）:
 * ```tsx
 * // 受控模式 - 完全由外部状态控制
 * <IRadio checked={checked} onChange={(e) => setChecked(e.target.checked)}>
 *   选项
 * </IRadio>
 *
 * // 非受控模式 - 仅设置初始状态,后续由浏览器管理
 * // 注意: Radio 一旦选中就无法通过再次点击取消选中(这是 HTML Radio 的原生行为)
 * <IRadio defaultChecked={true}>选项</IRadio>
 *
 * // 单独使用 Radio 的场景较少,通常应该使用 Radio.Group
 * ```
 *
 * 2. 在 Radio.Group 中使用（推荐）:
 * ```tsx
 * <IRadio.Group value={value} onChange={onChange}>
 *   <IRadio value="a">选项 A</IRadio>
 *   <IRadio value="b">选项 B</IRadio>
 * </IRadio.Group>
 * ```
 *
 * @param value - 在 Group 中用于标识选项,单独使用时作为表单值
 * @param checked - 受控模式下的选中状态（单独使用）
 * @param defaultChecked - 非受控模式下的初始选中状态（单独使用）
 * @param variant - 视觉变体: 'regular' | 'bordered'
 * @param error - 错误状态
 * @param ref - 转发到原生 input 元素,可调用 focus() 和 blur() 方法
 * @param disabled - 禁用状态
 * @param size - 尺寸: 'small' | 'medium' | 'large'
 * @param children - 单选框的标签内容
 * @param onChange - 受控模式下的 onChange 事件
 * @param name - 单选框的 name 属性
 */
const IRadioInternal = forwardRef<HTMLInputElement, IRadioProps>(
  (
    {
      className,
      children,
      variant = 'regular',
      size = 'large',
      error = false,
      disabled = false,
      style,
      value,
      onChange,
      ...rest
    },
    ref,
  ) => {
    // 从 RadioGroupContext 获取 Group 的状态管理
    const context = useContext(RadioGroupContext);

    // 合并 Group 和 Radio 自身的属性（Group 优先）
    const mergedVariant = context?.variant || variant;
    const mergedDisabled = context?.disabled || disabled;
    const modelValue = context?.value;
    const optionType = context?.optionType;

    // 计算选中状态:
    // - 在 Group 中: 通过比较 Group 的 value 和当前 Radio 的 value
    // - 单独使用: 使用 checked 或 defaultChecked 属性
    const isChecked =
      modelValue !== undefined
        ? String(modelValue) === String(value)
        : rest.checked;

    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      // 触发 Radio 自身的 onChange
      onChange?.(e);
      // 触发 Group 的 onChange（如果在 Group 中）
      context?.onChange?.(e);
    };

    const wrapperClasses = [
      styles.wrapper,
      styles[`wrapper-${mergedVariant}`],
      styles[`wrapper-${size}`],
      error && styles['wrapper-error'],
      mergedDisabled && styles['wrapper-disabled'],
      className,
      // Button style support
      optionType === 'button' && styles['wrapper-button'],
      optionType === 'button' && isChecked && styles['wrapper-button-checked'],
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <label className={wrapperClasses} style={style}>
        <div className={styles.radioInputWrapper}>
          <input
            {...rest}
            type="radio"
            ref={ref}
            disabled={mergedDisabled}
            className={styles.input}
            value={value}
            checked={isChecked}
            name={context?.name || rest.name} // 优先使用 Group 的 name,否则使用 props 的 name
            onChange={handleOnChange}
          />
          <span className={styles.indicator}  />
        </div>
        {children && <span className={styles.label}>{children}</span>}
      </label>
    );
  },
);

IRadioInternal.displayName = 'IRadio';

type CompoundedComponent = React.ForwardRefExoticComponent<
  IRadioProps & React.RefAttributes<HTMLInputElement>
> & {
  Group: typeof RadioGroup;
};

const IRadio = IRadioInternal as CompoundedComponent;

IRadio.Group = RadioGroup;

export default IRadio;
