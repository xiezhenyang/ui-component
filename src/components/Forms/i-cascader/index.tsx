import { useMemo, useState } from 'react';
import { Cascader, type CascaderAutoProps, type CascaderProps } from 'antd';
import ITooltip from '@/components/Feedback/i-tooltip';
import IIcon from '@/components/General/i-icon';
import SelectDefaultNotData from '../i-select/select-default-not-data';
import IFloatingLabel, { useFloatingLabel } from '../i-floating-label';
import styles from './index.module.less';

export interface ICascaderProps extends Omit<CascaderProps, 'size'> {
  title?: string;
  subTitle?: string;
  required?: boolean;
  tooltips?: string;
  /** 是否一直展示 label（固定浮动） */
  fixed?: boolean;
  /** 尺寸（与 ISelect basics 一致） */
  size?: 'Regular' | 'Large';
  /**
   * 聚焦时是否仍展示 placeholder（无值时生效）。
   * 默认 false：与 ISelect 一致，聚焦后隐藏 placeholder，避免与浮动 label 干扰。
   */
  keepPlaceholderOnFocus?: boolean;
}

const ICascader: React.FC<ICascaderProps> = ({
  title,
  subTitle,
  required = false,
  tooltips,
  fixed = false,
  size = 'Regular',
  keepPlaceholderOnFocus = false,
  className,
  classNames: classNamesProp,
  suffixIcon,
  notFoundContent,
  placeholder,
  onFocus: onFocusProp,
  onBlur: onBlurProp,
  onOpenChange: onOpenChangeProp,
  value,
  disabled,
  ...cascaderProps
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const { isActive, handleFocus, handleBlur } = useFloatingLabel({
    value,
    onFocus: onFocusProp,
    onBlur: onBlurProp,
  });

  const labelContent = useMemo(() => {
    if (!title && !subTitle && !tooltips) return null;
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
  }, [title, subTitle, tooltips]);

  const mergedCascaderProps = {
    ...(cascaderProps as CascaderAutoProps),
    disabled,
    value,
    classNames: {
      ...classNamesProp,
      popup: {
        ...(classNamesProp?.popup || {}),
        root: [styles.dropdown, classNamesProp?.popup?.root]
          .filter(Boolean)
          .join(' '),
      },
    },
    placeholder: keepPlaceholderOnFocus
      ? placeholder
      : !isActive
        ? title || placeholder
        : '',
    onFocus: handleFocus,
    onBlur: handleBlur,
    onOpenChange: (open: boolean) => {
      setIsOpen(open);
      onOpenChangeProp?.(open);
    },
    suffixIcon: suffixIcon || (
      <IIcon
        name={isOpen ? 'caret-up-regular' : 'caret-down-regular'}
        className={styles.suffixIcon}
      />
    ),
    notFoundContent: notFoundContent || <SelectDefaultNotData />,
  } as CascaderAutoProps;

  return (
    <IFloatingLabel
      label={labelContent}
      fixed={fixed}
      disabled={disabled}
      required={required}
      isActive={isActive}
      size={size}
      className={`${styles.cascaderWrapper} ${styles[`size${size}`]} ${className || ''}`}>
      <Cascader {...mergedCascaderProps} />
    </IFloatingLabel>
  );
};

export default ICascader;
