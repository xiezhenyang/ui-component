import React from 'react';
import { Modal } from 'antd';
import type { ModalProps } from 'antd';

import ISpin from '@/components/Feedback/i-spin';
import IIcon from '@/components/General/i-icon';

import styles from './index.module.less';

export interface IModalProps extends Omit<
  ModalProps,
  'children' | 'footer' | 'title' | 'open' | 'onCancel' | 'destroyOnHidden'
> {
  children?: React.ReactNode;
  footer?: React.ReactNode;
  title?: React.ReactNode;
  open: boolean;
  loading?: boolean;
  onClose: () => void;
  destroyOnHidden?: boolean;
}

const IModal = ({
  children,
  title,
  open,
  footer,
  onClose,
  loading,
  destroyOnHidden = true,
  width = 600,
  ...rest
}: IModalProps) => {
  const handleCancel = () => {
    onClose();
  };

  return (
    <Modal
      {...rest}
      width={width}
      destroyOnHidden={destroyOnHidden}
      maskClosable={false}
      open={open}
      onCancel={handleCancel}
      footer={null}
      closable={false}
      className={styles.modal}>
      <div className={styles.modalContainer}>
        <ISpin
          spinning={!!loading}
          wrapperClassName={styles.loadingBox}
          style={{ maxHeight: 'none' }}>
          <div className={styles.modalHeader}>
            <span className={styles.modalTitle}>{title}</span>
            <IIcon
              name="close"
              onClick={handleCancel}
              className={styles.closeIcon}
            />
          </div>
          <div
            className={[styles.contentBox, footer ? styles.hasFooter : ''].join(
              ' ',
            )}>
            {children}
          </div>
          {!footer && <div className={styles.modalFooterPlaceholder}></div>}
          {footer && <div className={styles.modalFooter}>{footer}</div>}
        </ISpin>
      </div>
    </Modal>
  );
};

export default IModal;
