import { Input as AntInput } from 'antd';
import { useMemo, forwardRef } from 'react';
import type { InputProps, InputRef } from 'antd';
import type { TextAreaProps } from 'antd/es/input';
import ITooltip from '@/components/Feedback/i-tooltip';
import IIcon from '@/components/General/i-icon';
import IFloatingLabel, {
  useFloatingLabel,
} from '@/components/Forms/i-floating-label';

import styles from './index.module.less';

type InputMode = 'input' | 'textarea' | 'password';

export interface IInputProps extends Omit<
  InputProps,
  'value' | 'className' | 'style' | 'title' | 'subTitle' | 'size'
> {
  title?: string;
  /** 额外的标题内容，支持 React 节点 */
  titleExtra?: React.ReactNode;
  subTitle?: string;
  required?: boolean;
  height?: number;
  value?: string;
  className?: string;
  tooltips?: string;
  style?: React.CSSProperties;
  /** 支持 TextArea 模式 */
  mode?: InputMode;
  /** TextArea 特定的属性 */
  rows?: number;
  autoSize?: TextAreaProps['autoSize'];
  /** 是否一直展示label（固定浮动） */
  fixed?: boolean;
  /** 尺寸 */
  size?: 'Regular' | 'Large';
}

/** 普通输入框，不限制输入类型，支持 Input 和 TextArea 两种模式 */
const IInput = forwardRef<InputRef | HTMLTextAreaElement, IInputProps>(
  (
    {
      title,
      titleExtra,
      subTitle,
      required = false,
      value,
      onChange,
      style = {},
      className,
      height,
      onFocus: onFocusProp,
      onBlur: onBlurProp,
      placeholder,
      tooltips,
      mode = 'input',
      rows = 5,
      autoSize,
      fixed = false,
      size = 'Regular',
      ...rest
    },
    ref,
  ) => {
    // 使用 useFloatingLabel hook 管理浮动标签状态
    const { isActive, handleFocus, handleBlur } = useFloatingLabel({
      value,
      onFocus: onFocusProp,
      onBlur: onBlurProp,
    });

    // 构建 label 内容
    const labelContent = useMemo(() => {
      if (!title && !titleExtra && !subTitle && !tooltips) return null;
      return (
        <span className={styles.labelContent}
        
        style={{
          color:rest.disabled?'var(--schemes-neutral-neutral-6, #5F6367)':''
        }}>
          {title}
          {titleExtra}
          {subTitle && <span className={styles.subTitle}>{subTitle}</span>}
          {tooltips && (
            <ITooltip title={tooltips}>
              <span
                style={{
                  marginLeft: '4px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                }}>
                <IIcon name="info-circle" style={{ fontSize: 14 }} />
              </span>
            </ITooltip>
          )}
        </span>
      );
    }, [title, titleExtra, subTitle, tooltips]);

    // 过滤掉 TextArea 不支持的属性
    const textAreaRestProps = useMemo(() => {
      if (mode !== 'textarea') return {};
      const {
        prefix,
        suffix,
        addonBefore,
        addonAfter,
        allowClear,
        onCopy,
        onCut,
        onPaste,
        onCompositionStart,
        onCompositionEnd,
        onCompositionUpdate,
        ...textAreaProps
      } = rest;
      return textAreaProps as Omit<
        typeof rest,
        | 'prefix'
        | 'suffix'
        | 'addonBefore'
        | 'addonAfter'
        | 'allowClear'
        | 'onCopy'
        | 'onCut'
        | 'onPaste'
        | 'onCompositionStart'
        | 'onCompositionEnd'
        | 'onCompositionUpdate'
      >;
    }, [mode, rest]);

    return (
      <IFloatingLabel
        label={labelContent}
        required={required}
        isActive={isActive}
        fixed={fixed}
        size={size}
        className={`${styles.inputWrapper}${className ? ` ${className}` : ''}`}>
        {mode === 'textarea' ? (
          <AntInput.TextArea
            ref={ref as any}
            className={[
              styles.IInput,
              styles.textareaStyle,
              styles[`size${size}`],
              className,
            ].join(' ')}
            {...(textAreaRestProps as any)}
            value={value}
            style={{ height, minHeight: height, ...style }}
            disabled={rest.disabled}
            placeholder={placeholder ?? (isActive ? undefined : title)}
            rows={rows}
            autoSize={autoSize}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={e => {
              onChange?.(e as unknown as React.ChangeEvent<HTMLInputElement>);
            }}
          />
        ) : mode === 'password' ? (
          <AntInput.Password
            ref={ref as any}
            className={[styles.IInput, styles[`size${size}`], className].join(
              ' ',
            )}
            {...rest}
            value={value}
            style={{ height, ...style }}
            disabled={rest.disabled}
            placeholder={placeholder ?? (isActive ? undefined : title)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={e => onChange?.(e)}
            iconRender={visible => (
              <IIcon
                name={visible ? 'eye-solid' : 'eye-closed'}
                style={{
                  fontSize: '16px',
                  cursor: 'pointer',
                  color: 'var(--schemes-neutral-neutral-5)',
                }}
              />
            )}
          />
        ) : (
          <AntInput
            ref={ref as any}
            className={[styles.IInput, styles[`size${size}`], className].join(
              ' ',
            )}
            {...rest}
            value={value}
            style={{ height, ...style }}
            disabled={rest.disabled}
            placeholder={placeholder ?? (isActive ? undefined : title)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={e => onChange?.(e)}
          />
        )}
      </IFloatingLabel>
    );
  },
);

export default IInput;
