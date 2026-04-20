import React from 'react';
import { Spin, type SpinProps } from 'antd';
import styles from './index.module.less';

export interface ISpinProps extends SpinProps {
  /** 自定义图标大小，会覆盖 size 属性对应的默认大小 */
  // iconSize?: number;
}

const ISpin: React.FC<ISpinProps> = ({
  indicator,
  // iconSize,
  className,
  size = 'default',
  ...props
}) => {
  // 根据 Antd 规范映射 size 对应的像素值
  // small: 16px, default: 24px, large: 32px
  const defaultSizeMap = {
    small: 16,
    default: 24,
    large: 32,
  };

  const finalSize = defaultSizeMap[size] || 24;

  const customIndicator = (
    <span className={styles.spinIcon} style={{ fontSize: finalSize }}>
      <svg viewBox="0 0 24 24" width="1em" height="1em">
        <circle
          cx="12"
          cy="12"
          r="9"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          opacity="0.25"
        />
        <path
          d="M12 3 a9 9 0 0 1 9 9"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );

  return (
    <Spin
      size={size}
      indicator={indicator || customIndicator}
      className={`${styles.spinWrapper} ${className || ''}`}
      {...props}
    />
  );
};

export default ISpin;
