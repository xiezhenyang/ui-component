import React, { useState } from 'react';
import ICloseModal from './index';
import IButton from '@/components/Navigation/i-button';

const Examples: React.FC = () => {
  const [isBasicOpen, setIsBasicOpen] = useState(false);
  const [isLoadingOpen, setIsLoadingOpen] = useState(false);
  const [modalLoading, setModalLoading] = useState(false);

  const handleConfirm = () => {
    setModalLoading(true);
    setTimeout(() => {
      setModalLoading(false);
      setIsBasicOpen(false);
      setIsLoadingOpen(false);
    }, 1500);
  };

  return (
    <div style={{ padding: '24px' }}>
      <h2>ICloseModal 示例</h2>

      <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
        <IButton variant="solid" onClick={() => setIsBasicOpen(true)}>
          基础确认弹窗
        </IButton>

        <IButton variant="outline" onClick={() => setIsLoadingOpen(true)}>
          带加载状态的弹窗
        </IButton>
      </div>

      {/* 基础示例 */}
      <ICloseModal
        isOpen={isBasicOpen}
        onCancel={() => setIsBasicOpen(false)}
        onConfirm={() => setIsBasicOpen(false)}
        title="Discard Changes?"
        content="You have unsaved changes. Are you sure you want to leave this page?"
        cancelTxt="Stay"
        confirmTxt="Discard"
      />

      {/* 带加载状态示例 */}
      <ICloseModal
        isOpen={isLoadingOpen}
        modalLoading={modalLoading}
        onCancel={() => setIsLoadingOpen(false)}
        onConfirm={handleConfirm}
        title="Processing Payment"
        content="Please wait while we process your transaction. This may take a few seconds."
        cancelTxt="Cancel"
        confirmTxt="Proceed"
      />
    </div>
  );
};

export default Examples;
