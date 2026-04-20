import React, { useMemo } from 'react';
import { TreeSelect } from 'antd';
import type { TreeSelectProps } from 'antd';
import styles from './index.module.less';
import IIcon from '@/components/General/i-icon';
import ISpin from '@/components/Feedback/i-spin';
import IFloatingLabel, { useFloatingLabel } from '../i-floating-label';
import ITooltip from '@/components/Feedback/i-tooltip';

export interface ITreeSelectProps extends Omit<TreeSelectProps<any>, 'size'> {
  title?: string;
  subTitle?: string;
  required?: boolean;
  tooltips?: string;
  /** 校验错误提示文案（配合 status="error" 使用） */
  errorMessage?: React.ReactNode;
  /** 是否一直展示label(固定浮动) */
  fixed?: boolean;
  /**
   * 聚焦时是否仍展示 placeholder 文案（仅在“无值”时生效）。
   * 默认 false：保持现有行为（聚焦后隐藏 placeholder，避免与浮动 label 干扰）。
   */
  keepPlaceholderOnFocus?: boolean;
}

const ITreeSelect: React.FC<ITreeSelectProps> & {
  TreeNode: typeof TreeSelect.TreeNode;
} = ({
  title,
  subTitle,
  required = false,
  tooltips,
  fixed = false,
  keepPlaceholderOnFocus = false,

  suffixIcon,
  loading,
  onDropdownVisibleChange,
  className,
  popupClassName,
  placeholder,
  onFocus: onFocusProp,
  onBlur: onBlurProp,
  value,
  disabled,
  errorMessage,
  ...props
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const { isActive, handleFocus, handleBlur } = useFloatingLabel({
    value,
    onFocus: onFocusProp,
    onBlur: onBlurProp,
  });

  const hasLabelText = Boolean(title || subTitle || tooltips);

  const labelContent = useMemo(() => {
    // 只有 required 但未传 title/subTitle/tooltips 时：
    // 仍需渲染一个空的 label 占位，触发 IFloatingLabel 的必填标记展示
    if (!title && !subTitle && !tooltips) {
      return required ? <span className={styles.label} /> : null;
    }
    return (
      <span className={styles.label}>
        {title}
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
  }, [title, subTitle, tooltips, required]);

  // IFloatingLabel 在“未浮动”状态下也支持展示必填标记（左上角），
  // 这里直接透传 required，确保初始态即可看到星号。
  const shouldPassRequired = required;

  // 只有 required 没有 label 文案时，不需要 label 浮动，避免星号在聚焦/失焦间切换形态产生残影
  const floatingActive = hasLabelText ? isActive : false;
  const floatingFixed = hasLabelText ? fixed : false;

  const requiredInactive =
    shouldPassRequired && hasLabelText && !floatingActive && !floatingFixed;

  // 目标效果：初始/失焦无值时只显示左上角星号；聚焦/有值时显示 title(+subTitle/tooltip)+星号。
  // 在 requiredInactive 场景下把 label 置为空占位，避免“未浮动”的 label 文案压在输入框里。
  const labelForFloating = requiredInactive ? (
    <span className={styles.label} />
  ) : (
    labelContent
  );

  const handleDropdownVisibleChange: NonNullable<
    TreeSelectProps['onDropdownVisibleChange']
  > = open => {
    setIsOpen(open);
    onDropdownVisibleChange?.(open);
  };

  const isMultiple = Boolean(props.multiple || props.treeCheckable);
  const mergedClassName = [
    isMultiple ? styles.treeSelectMultiple : styles.treeSelectSingle,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const rawStyle = (props.style || {}) as React.CSSProperties;
  const shouldFullWidth =
    rawStyle.width != null || rawStyle.flex != null || rawStyle.flexGrow != null;

  const mergedStyle: React.CSSProperties = {
    ...(shouldFullWidth ? { width: '100%' } : null),
    minWidth: 320,
    ...rawStyle,
  };

  const mergedPopupClassName = [styles.treeSelectPopup, popupClassName]
    .filter(Boolean)
    .join(' ');

  const showErrorMessage = props.status === 'error' && Boolean(errorMessage);

  return (
    <IFloatingLabel
      label={labelForFloating}
      fixed={floatingFixed}
      disabled={disabled}
      required={shouldPassRequired}
      isActive={floatingActive}
      size="Regular"
      className={[
        styles.treeSelectWrapper,
        requiredInactive ? styles.requiredInactive : null,
      ]
        .filter(Boolean)
        .join(' ')}>
      <TreeSelect
        {...props}
        value={value}
        disabled={disabled}
        virtual={false} // 禁用虚拟列表
        className={mergedClassName}
        style={mergedStyle}
        popupClassName={mergedPopupClassName}
        placeholder={
          keepPlaceholderOnFocus
            ? placeholder
            : !floatingActive
              ? title || placeholder
              : ''
        }
        onFocus={handleFocus}
        onBlur={handleBlur}
        suffixIcon={
          loading ? (
            <ISpin size="small" />
          ) : (
            suffixIcon || (
              <IIcon
                name={isOpen ? 'magnifying-glass' : 'caret-down-regular'}
                className={isOpen ? styles.suffixIconOpen : styles.suffixIcon}
              />
            )
          )
        }
        onDropdownVisibleChange={handleDropdownVisibleChange}
      />
      {showErrorMessage && (
        <div className={styles.errorMessage}>
          <span className={styles.errorText}>{errorMessage}</span>
        </div>
      )}
    </IFloatingLabel>
  );
};

ITreeSelect.TreeNode = TreeSelect.TreeNode;

export type { TreeSelectProps };
export default ITreeSelect;
