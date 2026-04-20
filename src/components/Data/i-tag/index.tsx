import React from 'react';
import IIcon from '@/components/General/i-icon';
import styles from './index.module.less';

export type ITagSize = 'small' | 'regular' | 'large';

export type ITagVariant = 'text' | 'text-filled';

export interface ITagProps {
  /** 尺寸，对应设计稿 SMALL / REGULAR / LARGE */
  size?: ITagSize;
  /** 视觉类型，对应设计稿 TEXT / TEXT-FILLED */
  variant?: ITagVariant;
  /** 是否选中，选中时左侧展示勾选图标并采用选中样式 */
  checked?: boolean;
  /** 是否可关闭，右侧展示关闭图标 */
  closable?: boolean;
  /** 禁用态 */
  disabled?: boolean;
  /** 标签内容 */
  children?: React.ReactNode;
  /** 点击整块 Tag 时触发 */
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  /** 点击关闭图标时触发，点击关闭不会触发 onClick */
  onClose?: (e: React.MouseEvent<HTMLSpanElement>) => void;
  className?: string;
  style?: React.CSSProperties;
}

const ITag: React.FC<ITagProps> = ({
  size = 'regular',
  variant = 'text',
  checked,
  closable,
  disabled,
  children,
  onClick,
  onClose,
  className,
  style,
}) => {
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    onClick?.(e);
  };

  const handleCloseClick = (e: React.MouseEvent<HTMLSpanElement>) => {
    e.stopPropagation();
    if (disabled) return;
    onClose?.(e);
  };

  const rootClassName = [
    styles.tag,
    styles[size],
    variant === 'text-filled' ? styles.textFilled : styles.text,
    checked ? styles.checked : '',
    disabled ? styles.disabled : '',
    className || '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rootClassName} style={style} onClick={handleClick}>
      {checked && (
        <IIcon name="check-regular" className={styles.checkIcon} aria-hidden />
      )}
      {children && <span className={styles.label}>{children}</span>}
      {closable && (
        <IIcon
          name="close-regular"
          className={styles.closeIcon}
          onClick={handleCloseClick}
          aria-hidden
        />
      )}
    </div>
  );
};

export default ITag;
