import React, { useState } from 'react';
import IInfoModal from './index';
import IButton from '@/components/Navigation/i-button';

const Examples: React.FC = () => {
  const [isBasicOpen, setIsBasicOpen] = useState(false);
  const [isCustomOpen, setIsCustomOpen] = useState(false);

  return (
    <div style={{ padding: '24px' }}>
      <h2>IInfoModal 示例</h2>

      <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
        <IButton variant="solid" onClick={() => setIsBasicOpen(true)}>
          显示基础信息弹窗
        </IButton>

        <IButton variant="outline" onClick={() => setIsCustomOpen(true)}>
          显示自定义按钮弹窗
        </IButton>
      </div>

      {/* 基础示例 */}
      <IInfoModal
        isOpen={isBasicOpen}
        onOk={() => setIsBasicOpen(false)}
        title="Account Verified"
        content="Your account has been successfully verified. You can now access all features of the platform."
      />

      {/* 自定义按钮文案示例 */}
      <IInfoModal
        isOpen={isCustomOpen}
        onOk={() => setIsCustomOpen(false)}
        title="Session Expired"
        content="Your session has expired due to inactivity. Please log in again to continue."
        okText="Log In Now"
      />
    </div>
  );
};

export default Examples;
