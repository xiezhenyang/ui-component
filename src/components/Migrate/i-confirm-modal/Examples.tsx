import React, { useState } from 'react';
import IConfirmModal from './index';
import IButton from '@/components/Navigation/i-button';

const Examples: React.FC = () => {
  const [isBasicOpen, setIsBasicOpen] = useState(false);
  const [isSolidNormalOpen, setIsSolidNormalOpen] = useState(false);
  const [isSolidReverseOpen, setIsSolidReverseOpen] = useState(false);
  const [isReverseOpen, setIsReverseOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsBasicOpen(false);
      setIsSolidNormalOpen(false);
      setIsSolidReverseOpen(false);
      setIsReverseOpen(false);
    }, 1500);
  };

  return (
    <div style={{ padding: '24px' }}>
      <h2>IConfirmModal 示例</h2>

      <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
        <IButton variant="solid" onClick={() => setIsBasicOpen(true)}>
          显示基础确认弹窗
        </IButton>

        <IButton variant="outline" onClick={() => setIsReverseOpen(true)}>
          显示反转按钮弹窗
        </IButton>

        <IButton variant="solid" onClick={() => setIsSolidNormalOpen(true)}>
          非反转：确认按钮 solid
        </IButton>

        <IButton variant="outline" onClick={() => setIsSolidReverseOpen(true)}>
          反转：确认按钮 solid
        </IButton>
      </div>

      {/* 基础示例：左取消，右确认 */}
      <IConfirmModal
        isOpen={isBasicOpen}
        onCancel={() => setIsBasicOpen(false)}
        onOk={handleConfirm}
        title="Delete Item"
        content="Are you sure you want to delete this item? This action cannot be undone."
        cancel="Cancel"
        confirm="Delete"
        confirmLoading={loading}
      />

      <IConfirmModal
        isOpen={isSolidNormalOpen}
        onCancel={() => setIsSolidNormalOpen(false)}
        onOk={handleConfirm}
        title="Restart deposit?"
        content="左取消（outline）+ 右确认（solid，默认主色实心样式）。"
        cancel="Cancel"
        confirm="Create new order"
        confirmVariant="solid"
        confirmLoading={loading}
      />

      <IConfirmModal
        isOpen={isSolidReverseOpen}
        onCancel={() => setIsSolidReverseOpen(false)}
        onOk={handleConfirm}
        title="Save Changes"
        content="左确认（outline）+ 右取消（solid），确认使用默认主色实心样式。"
        cancel="Keep Editing"
        confirm="Save"
        cancelVariant="solid"
        confirmLoading={loading}
        reverseButtons
      />

      {/* 反转按钮示例：左确认（通常用于主要动作），右取消 */}
      <IConfirmModal
        isOpen={isReverseOpen}
        onCancel={() => setIsReverseOpen(false)}
        onOk={handleConfirm}
        title="Save Changes"
        content="Do you want to save the changes you made to this document?"
        cancel="Keep Editing"
        confirm="Save"
        confirmLoading={loading}
        reverseButtons={true}
      />
    </div>
  );
};

export default Examples;
