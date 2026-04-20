import { Modal } from 'antd';
import IIcon from '@/components/General/i-icon';
import IButton from '@/components/Navigation/i-button';
import styles from './index.module.less';

interface CloseModalProps {
  /** 是否打开 */
  isOpen: boolean;
  /** 加载状态 */
  modalLoading?: boolean;
  /** 取消按钮回调 */
  onCancel: () => void;
  /** 确认按钮回调 */
  onConfirm: () => void;
  /** 确认按钮文本 */
  confirmTxt?: string;
  /** 取消按钮文本 */
  cancelTxt?: string;
  /** 标题 */
  title?: string;
  /** 内容 */
  content?: string;
  /** 点击右上角的自定义事件 */
  closeClick?: () => void;
  /** 弹窗位置是否居中 */
  centered?: boolean;
  /** 弹窗层级 */
  zIndex?: number;
}

export default function ICloseModal({
  isOpen,
  modalLoading = false,
  onCancel,
  onConfirm,
  title,
  content,
  cancelTxt = 'Cancel',
  confirmTxt = 'Confirm',
  closeClick,
  centered = false,
  zIndex = 1100,
}: CloseModalProps) {
  const onClickClose = () => {
    if (closeClick) {
      closeClick();
      return;
    }
    onCancel();
  };

  return (
    <Modal
      open={isOpen}
      onCancel={onCancel}
      closable={false}
      footer={null}
      className={styles.customModalStyle}
      maskClosable={false}
      centered={centered}
      zIndex={zIndex}>
      <div className={styles.modalContent}>
        <IIcon
          name="close"
          className={styles.closeIcon}
          onClick={onClickClose}
        />

        <IIcon name="warn-icon" style={{ fontSize: '60px' }} />

        <div
          className={styles.title}
          style={{ marginBottom: content ? '8px' : '16px' }}>
          {title}
        </div>

        {content ? <div className={styles.contentText}>{content}</div> : null}

        <div className={styles.footer}>
          <IButton
            variant="outline"
            className={styles.btnView}
            onClick={onCancel}>
            {cancelTxt}
          </IButton>

          <IButton
            variant="warning"
            className={styles.btnView}
            loading={modalLoading}
            onClick={onConfirm}>
            {confirmTxt}
          </IButton>
        </div>
      </div>
    </Modal>
  );
}
