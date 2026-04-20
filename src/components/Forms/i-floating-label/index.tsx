import React from 'react';
import IIcon from '../../General/i-icon';
import styles from './index.module.less';

export interface FloatingLabelProps {
  /** 标签内容 */
  label?: React.ReactNode;
  /** 是否必填，如果为 true，会在标签旁显示必填图标 */
  required?: boolean;
  /**
   * 未浮动状态（未激活且未 fixed）时，是否显示左上角必填标记。
   * 默认 true：保持现有行为；可按需关闭以避免遮挡 placeholder。
   */
  showRequiredWhenInactive?: boolean;
  /** 是否处于激活状态（输入框有值或聚焦），激活状态下标签会浮动 */
  isActive?: boolean;
  /** 是否固定标签位置（始终浮动在左上角），不再随输入框状态变化 */
  fixed?: boolean;
  className?: string;
  children: React.ReactNode;
  /** 尺寸 */
  size?: 'Regular' | 'Large';
  /** 是否禁用 */
  disabled?: boolean;
}

const FloatingLabel: React.FC<FloatingLabelProps> = ({
  label,
  required = false,
  showRequiredWhenInactive = true,
  isActive = false,
  fixed = false,
  className,
  children,
  size = 'Regular',
  disabled = false,
}) => {
  const showLabel = !!label;
  // 无论是 激活状态(isActive) 还是 固定状态(fixed)，只要需要展示 Label，都添加 .active 类名使其浮动
  const shouldFloat = (isActive || fixed) && showLabel;

  return (
    <div
      className={`${styles.wrapper} ${shouldFloat ? styles.active : ''} ${
        disabled ? styles.disabled : ''
      } ${className || ''}`}>
      {/* 
        当不处于 浮动状态（即未激活且未固定）但属于必填项时，显示单独的必填标记 
        这种情况通常是输入框为空且未聚焦时的初始状态
      */}
      {showLabel && !shouldFloat && required && showRequiredWhenInactive && (
        <span className={styles.requireIcon}>
          <IIcon name="require" className={styles.requireSvgIcon} />
        </span>
      )}

      {/* 
        浮动标签区域：
        showLabel 为 true 时渲染。
        通过 styles.active 控制其位置（浮动在左上角还是在输入框内占位）。
      */}
      {showLabel && (
        <span
          className={[styles.label, styles[`size${size}`], className].join(
            ' ',
          )}>
          {label}
          {/* 当标签浮动显示时，必填图标跟随在标签文字后面 */}
          {required && shouldFloat && (
            <IIcon
              name="require"
              className={styles.requireSvgIcon}
              style={{ marginTop: '-3px' }}
            />
          )}
        </span>
      )}

      {children}
    </div>
  );
};

export { useFloatingLabel } from './useFloatingLabel';
export type { UseFloatingLabelProps } from './useFloatingLabel';
export default FloatingLabel;
