import React from 'react';
import IInfo from './index';

const Examples: React.FC = () => {
  return (
    <div
      style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        maxWidth: '800px',
      }}>
      <h2>IInfo 组件示例</h2>

      <div>
        <h3 style={{ marginBottom: '12px' }}>Warning</h3>
        <IInfo type="warning">
          For the first transfer, the bank may hold the funds within 24 hours,
          or contact you directly for further confirmation.
        </IInfo>
      </div>

      <div>
        <h3 style={{ marginBottom: '12px' }}>Info</h3>
        <IInfo type="info">
          For the first transfer, the bank may hold the funds within 24 hours,
          or contact you directly for further confirmation.
        </IInfo>
      </div>

      <div>
        <h3 style={{ marginBottom: '12px' }}>Error</h3>
        <IInfo type="error">
          For the first transfer, the bank may hold the funds within 24 hours,
          or contact you directly for further confirmation.
        </IInfo>
      </div>

      <div>
        <h3 style={{ marginBottom: '12px' }}>Success</h3>
        <IInfo type="success">
          For the first transfer, the bank may hold the funds within 24 hours,
          or contact you directly for further confirmation.
        </IInfo>
      </div>

      <div>
        <h3 style={{ marginBottom: '12px' }}>自定义宽度（通过 style）</h3>
        <IInfo type="info" style={{ width: '500px' }}>
          This is a custom width info message using inline style.
        </IInfo>
      </div>

      <div>
        <h3 style={{ marginBottom: '12px' }}>自定义宽度（通过 className）</h3>
        <IInfo type="warning" className="custom-width-class">
          This is a custom width warning message using className.
        </IInfo>
      </div>
    </div>
  );
};

export default Examples;
