import React from 'react';
import styles from './index.module.less';

export type StatusTagSize = 'small' | 'medium' | 'large';

export type StatusTagType =
  | 'success1'
  | 'error1'
  | 'neutral2'
  | 'warning1'
  | 'warning5'
  | 'blue1';

export interface IStatusTagProps {
  type: StatusTagType;
  size?: StatusTagSize;
  children: React.ReactNode;
  className?: string;
}

const IStatusTag: React.FC<IStatusTagProps> = ({
  type,
  size = 'medium',
  children,
  className,
}) => {
  return (
    <div
      className={`${styles.statusTag} ${styles[size]} ${styles[type]} ${className || ''}`}>
      {children}
    </div>
  );
};

export default IStatusTag;
