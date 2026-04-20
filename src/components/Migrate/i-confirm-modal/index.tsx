import { Modal } from 'antd';
import IButton, { type ButtonVariant } from '@/components/Navigation/i-button';
import { useCallback } from 'react';
import styles from './index.module.less';
import IIcon from '@/components/General/i-icon';

interface BasedLayerModalProps {
  isOpen: boolean; // 控制模态框显示
  onCancel?: () => void; // 父组件传递的取消回调
  onOk?: () => void; // 父组件传递的确认回调
  confirmLoading?: boolean; // 确认按钮加载状态
  content?: string;
  title?: string;
  cancel?: string;
  confirm?: string;
  // 是否反转按钮顺序：true 时左侧为确认按钮，右侧为取消按钮（默认左取消右确认）
  reverseButtons?: boolean;
  /** 确认按钮 `IButton` 的 variant；不传时：默认布局为 `warning`，反转布局为 `outline` */
  confirmVariant?: ButtonVariant;
  /** 取消按钮 `IButton` 的 variant；不传时：默认布局为 `outline`，反转布局为 `warning` */
  cancelVariant?: ButtonVariant;
  centered?: boolean;
  zIndex?: number;
}

const IConfirmModal = (props: BasedLayerModalProps) => {
  const {
    isOpen,
    onCancel,
    onOk,
    content,
    title,
    cancel,
    confirm,
    confirmLoading = false,
    reverseButtons = false,
    confirmVariant,
    cancelVariant,
    centered = false,
    zIndex = 1100,
  } = props;

  const resolvedConfirmVariant =
    confirmVariant ?? (reverseButtons ? 'outline' : 'warning');
  const resolvedCancelVariant =
    cancelVariant ?? (reverseButtons ? 'warning' : 'outline');

  const handleOk = useCallback(() => {
    onOk?.();
  }, [onOk]);

  // 使用 useCallback 优化 handleCancel 方法
  const handleCancel = useCallback(() => {
    onCancel?.();
  }, [onCancel]);

  return (
    <Modal
      open={isOpen}
      onCancel={handleCancel}
      closable={false}
      footer={null}
      className={styles.customModalStyle}
      maskClosable={false}
      centered={centered}
      zIndex={zIndex}>
      <div className={styles.content}>
        <IIcon
          name="close"
          className={styles.closeIcon}
          onClick={handleCancel}
        />

        <IIcon name="warning-regular" style={{ fontSize: '60px' }} />

        <div className={styles.titleText}>{title}</div>

        {content ? <div className={styles.contentText}>{content}</div> : null}

        <div className={styles.btn} key="footer">
          {reverseButtons ? (
            <>
              {/* 反转操作：左侧触发确认（如 Delete），右侧触发取消（如 Keep it），但保留原有样式布局 */}
              <IButton
                variant={resolvedConfirmVariant}
                loading={confirmLoading}
                onClick={handleOk}
                className={`${styles.btnView} ${styles.btnLeft}`}
                key="confirm">
                {confirm}
              </IButton>

              <IButton
                variant={resolvedCancelVariant}
                onClick={handleCancel}
                className={`${styles.btnView}`}
                key="cancel"
                style={{ marginLeft: '20px' }}>
                {cancel}
              </IButton>
            </>
          ) : (
            <>
              {/* 默认行为：左侧取消，右侧确认（兼容已有用法） */}
              <IButton
                variant={resolvedCancelVariant}
                onClick={handleCancel}
                className={`${styles.btnView} ${styles.btnLeft}`}
                key="cancel">
                {cancel}
              </IButton>

              <IButton
                variant={resolvedConfirmVariant}
                loading={confirmLoading}
                onClick={handleOk}
                className={`${styles.btnView}`}
                key="confirm"
                style={{ marginLeft: '20px' }}>
                {confirm}
              </IButton>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default IConfirmModal;
