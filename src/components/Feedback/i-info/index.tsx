import React from 'react';
import IIcon from '@/components/General/i-icon';
import styles from './index.module.less';

export type InfoType = 'warning' | 'info' | 'error' | 'success';

export interface IInfoProps {
  /** 消息类型 */
  type?: InfoType;
  /** 消息内容 */
  children: React.ReactNode;
  /** 自定义类名 */
  className?: string;
  /** 自定义样式 */
  style?: React.CSSProperties;
  /** 自定义图标 */
  icon?: React.ReactNode;
}

const IInfo: React.FC<IInfoProps> = ({
  type = 'info',
  children,
  className,
  style,
  icon,
}) => {
  const getIconColor = (infoType: InfoType): string => {
    const iconColorMap: Record<InfoType, string> = {
      warning: 'var(--schemes-warning-warning)',
      info: 'var(--schemes-background-on-background)',
      error: 'var(--schemes-error-error)',
      success: 'var(--schemes-blue-blue)',
    };
    return iconColorMap[infoType];
  };

  const containerClasses = [styles.iInfo, styles[`iInfo-${type}`], className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={containerClasses} style={style}>
      <div className={styles.iconContainer}>
        {icon || (
          <IIcon
            name="info-circle"
            className={styles.icon}
            style={{ color: getIconColor(type) }}
          />
        )}
      </div>

      <span className={styles.content}>{children}</span>
    </div>
  );
};

export default IInfo;
