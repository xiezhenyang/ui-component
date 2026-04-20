import React from 'react';
import IStatusIndicator from './index';

const Examples: React.FC = () => {
  return (
    <div
      style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        alignItems: 'flex-start',
      }}>
      <IStatusIndicator type="warning">Label</IStatusIndicator>
      <IStatusIndicator type="blue">Label</IStatusIndicator>
      <IStatusIndicator type="error">Label</IStatusIndicator>
      <IStatusIndicator type="success">Label</IStatusIndicator>
      <IStatusIndicator type="neutral4">Label</IStatusIndicator>
    </div>
  );
};

export default Examples;
