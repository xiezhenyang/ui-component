import React from 'react';
import { Drawer, Spin } from 'antd';
import type { DrawerProps } from 'antd';
import IIcon from '@/components/General/i-icon';

import styles from './index.module.less';

export interface IDrawerProps extends Omit<
  DrawerProps,
  'children' | 'footer' | 'title' | 'open' | 'onCancel' | 'destroyOnHidden'
> {
  children?: React.ReactNode;
  footer?: React.ReactNode;
  title?: React.ReactNode;
  extra?: React.ReactNode;
  open: boolean;
  loading?: boolean;
  onClose: () => void;
  destroyOnHidden?: boolean;
}

const IDrawer = ({
  children,
  title,
  extra,
  open,
  footer,
  onClose,
  loading,
  destroyOnHidden = true,
  maskClosable = false,
  width = 440,
  ...rest
}: IDrawerProps) => {
  const handleClose = () => {
    onClose();
  };

  return (
    <Drawer
      {...rest}
      destroyOnHidden={destroyOnHidden}
      maskClosable={maskClosable}
      open={open}
      onClose={handleClose}
      footer={null}
      closable={false}
      className={styles.drawer}
      width={width}
      rootClassName={[styles.drawerRoot, rest.className].join(' ')}>
      <div className={styles.drawerContainer}>
        <div className={styles.drawerHeader}>
          <div className={styles.headerLeft}>
            <span className={styles.drawerTitle}>{title}</span>
            {extra && <div className={styles.extraContent}>{extra}</div>}
          </div>
          <div className={styles.headerIcon}>
            <IIcon
              name="close"
              onClick={handleClose}
              className={styles.closeIcon}
            />
          </div>
        </div>
        <div className={styles.bodyBox}>
          {loading && (
            <div className={styles.loadingBox}>
              <Spin />
            </div>
          )}
          <div className={[styles.contentBox, 'CommonScrollbar'].join(' ')}>
            {children}
          </div>
          {footer ? <div className={styles.footerBox}>{footer}</div> : null}
        </div>
      </div>
    </Drawer>
  );
};

export default IDrawer;
