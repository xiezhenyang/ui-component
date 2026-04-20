import React from 'react';
import styles from './index.module.less';

export type IStatusIndicatorType =
  | 'warning'
  | 'blue'
  | 'error'
  | 'success'
  | 'neutral4';

export interface IStatusIndicatorProps {
  type: IStatusIndicatorType;
  children?: React.ReactNode;
  className?: string;
}

const IStatusIndicator: React.FC<IStatusIndicatorProps> = ({
  type,
  children,
  className,
}) => {
  return (
    <div className={`${styles.indicatorWrapper} ${className || ''}`}>
      <span className={`${styles.indicator} ${styles[type]}`} />
      {children && <span className={styles.label}>{children}</span>}
    </div>
  );
};

export default IStatusIndicator;
