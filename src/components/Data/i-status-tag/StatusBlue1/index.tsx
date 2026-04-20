import React from 'react';
import styles from './index.module.less';

interface StatusBlue1Props {
  children: React.ReactNode;
  className?: string;
}

const StatusBlue1: React.FC<StatusBlue1Props> = ({ children, className }) => {
  return <div className={`${styles.statusBlue1} ${className || ''}`}>{children}</div>;
};

export default StatusBlue1;
