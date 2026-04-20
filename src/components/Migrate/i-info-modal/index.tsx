import { Modal, Typography } from 'antd';
import { useCallback } from 'react';
import IButton from '@/components/Navigation/i-button';
import IIcon from '@/components/General/i-icon';
import styles from './index.module.less';

const { Text } = Typography;

interface InfoModalProps {
  isOpen: boolean; // 控制模态框显示
  onOk?: () => void; // 父组件传递的确认回调
  title: string | React.ReactNode; // 标题（必传）
  content: string | React.ReactNode; // 内容（必传）
  okText?: string; // OK按钮文案（可选，默认使用多语言）
  zIndex?: number; // 弹窗的 z-index 值（可选）
}

/**
 * 信息提示弹窗组件 (Info Modal)
 * 用于显示信息提示，只有一个确认按钮
 */
const IInfoModal = (props: InfoModalProps) => {
  const { isOpen, onOk, content, title, okText, zIndex } = props;

  // 如果没有传入 okText，使用默认的多语言文案
  const displayOkText = okText || 'OK';

  const handleOk = useCallback(() => {
    onOk?.();
  }, [onOk]);

  return (
    <Modal
      zIndex={zIndex}
      open={isOpen}
      onCancel={handleOk}
      closable={false}
      footer={null}
      className={styles.customModalStyle}
      maskClosable={false}>
      <div className={styles.content}>
        <IIcon name="close" className={styles.closeIcon} onClick={handleOk} />

        <IIcon name="info-circle-dialog" style={{ fontSize: '60px' }} />

        <div className={styles.titleText}>{title}</div>

        {content && <div className={styles.contentText}>{content}</div>}

        <div className={styles.btn} key="footer">
          <IButton variant="outline" onClick={handleOk} block key="ok">
            {displayOkText}
          </IButton>
        </div>
      </div>
    </Modal>
  );
};

export default IInfoModal;
