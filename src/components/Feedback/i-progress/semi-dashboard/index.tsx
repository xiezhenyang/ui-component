import type React from 'react';
import { Progress } from 'antd';
import type { ProgressProps } from 'antd';
import styles from './index.module.less';

export type SemiDashboardProgressProps = Omit<ProgressProps, 'type'> & {
  /**
   * semi-dashboard 默认 format 的辅助文案
   */
  label?: React.ReactNode;
};

const SemiDashboardProgress: React.FC<SemiDashboardProgressProps> = props => {
  const { label, ...rest } = props;

  return (
    <Progress
      {...rest}
      type="dashboard"
      size={rest.size ?? 150}
      gapDegree={rest.gapDegree ?? 180}
      gapPosition={rest.gapPosition ?? 'bottom'}
      strokeWidth={rest.strokeWidth ?? 9}
      strokeLinecap={rest.strokeLinecap ?? 'round'}
      trailColor={rest.trailColor ?? 'var(--schemes-neutral-neutral-2)'}
      strokeColor={rest.strokeColor ?? 'var(--schemes-primary-primary-5)'}
      format={
        rest.format ??
        (p => (
          <div className={styles.semiCenter}>
            <div className={styles.semiPercent}>{p}%</div>
            {label ? <div className={styles.semiLabel}>{label}</div> : null}
          </div>
        ))
      }
    />
  );
};

export default SemiDashboardProgress;
