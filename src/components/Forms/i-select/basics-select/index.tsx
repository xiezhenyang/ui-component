import React, { useMemo } from 'react';
import { Select, type SelectProps } from 'antd';
import ITooltip from '@/components/Feedback/i-tooltip';
import IIcon from '@/components/General/i-icon';
import SelectDefaultNotData from '../select-default-not-data';
import styles from './index.module.less';
import IFloatingLabel, { useFloatingLabel } from '../../i-floating-label';
import ISpin from '@/components/Feedback/i-spin';

export interface BasicsSelectProps extends Omit<SelectProps, 'size'> {
  title?: string;
  subTitle?: string;
  required?: boolean;
  tooltips?: string;
  /** 是否一直展示label(固定浮动) */
  fixed?: boolean;
  /** 尺寸大小 */
  size?: 'Regular' | 'Large';
  /**
   * 聚焦时是否仍展示 placeholder 文案（仅在“无值”时生效）。
   * 默认 false：保持现有行为（聚焦后隐藏 placeholder，避免与浮动 label 干扰）。
   */
  keepPlaceholderOnFocus?: boolean;
}

const BasicsSelect: React.FC<BasicsSelectProps> = ({
  // 自定义属性
  title,
  subTitle,
  required = false,
  tooltips,
  fixed = false,
  size = 'Regular',
  keepPlaceholderOnFocus = false,

  // Select 组件的属性
  className,
  suffixIcon,
  notFoundContent,
  placeholder,
  onFocus: onFocusProp,
  onBlur: onBlurProp,
  value,
  loading,
  disabled,
  classNames: classNamesProp,
  ...props
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  // 使用 useFloatingLabel hook 管理浮动标签状态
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

  return (
    <IFloatingLabel
      label={labelContent}
      fixed={fixed}
      disabled={disabled}
      required={required}
      isActive={isActive}
      size={size}
      className={`${styles.selectWrapper} ${styles[`size${size}`]} ${className || ''}`}>
      <Select
        {...props}
        disabled={disabled}
        listHeight={396}
        listItemHeight={44}
        virtual={false} // 禁用虚拟列表
        value={value}
        classNames={{
          ...classNamesProp,
          popup: {
            ...(classNamesProp?.popup || {}),
            root: [styles.dropdown, classNamesProp?.popup?.root]
              .filter(Boolean)
              .join(' '),
          },
        }}
        placeholder={
          keepPlaceholderOnFocus
            ? // 保留 placeholder；避免与已选内容冲突
              placeholder
            : // 默认行为：未激活时用 title 兜底作为 placeholder
              !isActive
              ? title || placeholder
              : ''
        }
        onFocus={handleFocus}
        onBlur={handleBlur}
        onOpenChange={setIsOpen}
        suffixIcon={
          loading ? (
            <ISpin size="small" />
          ) : (
            suffixIcon || (
              <IIcon
                name={isOpen ? 'caret-up-regular' : 'caret-down-regular'}
                className={styles.suffixIcon}
              />
            )
          )
        }
        notFoundContent={notFoundContent || <SelectDefaultNotData />}
        // dropdownRender={menu => (
        //   <div className={styles.dropdownContainer}>
        //     {loading && (
        //       <div className={styles.loadingOverlay}>
        //         <Spin size="small" />
        //       </div>
        //     )}
        //     {menu}
        //   </div>
        // )}
      />
    </IFloatingLabel>
  );
};

export default BasicsSelect;
