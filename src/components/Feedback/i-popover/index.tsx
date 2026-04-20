import React from 'react';
import { Popover } from 'antd';
import type { PopoverProps } from 'antd';

import styles from './index.module.less';

export interface IPopoverProps extends Omit<PopoverProps, 'title' | 'content'> {
  /**
   * 弹出层标题
   */
  title?: React.ReactNode;
  /**
   * 弹出层内容
   */
  content?: React.ReactNode;
  /**
   * 弹出层底部
   */
  footer?: React.ReactNode;
}

const IPopover: React.FC<IPopoverProps> = ({
  children,
  title,
  content,
  footer,
  classNames,
  ...restProps
}) => {
  // 渲染完整的弹出层内容
  const renderContent = () => {
    if (!content && !footer) return null;
    
    return (
      <div className={styles.popoverBody}>
        {!title && <div className={styles.popoverTitlePlaceholder} />}
        {content && <div className={styles.popoverContent}>{content}</div>}
        {footer && <div className={styles.popoverFooter}>{footer}</div>}
      </div>
    );
  };

  // 渲染标题
  const renderTitle = () => {
    if (!title) return null;
    return <div className={styles.popoverTitle}>{title}</div>;
  };

  return (
    <Popover
      title={renderTitle()}
      content={renderContent()}
      arrow={false}
      classNames={{
        ...classNames,
        root: [
          styles.popoverOverlay,
          classNames?.root,
        ]
          .filter(Boolean)
          .join(' '),
      }}
      {...restProps}
    >
      {children}
    </Popover>
  );
};

export default IPopover;
