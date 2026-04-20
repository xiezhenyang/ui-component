import React from 'react';
import ISteps from './index';

const basicItems = [
  {
    title: 'Create Account',
    description: 'Fill in your basic information',
  },
  {
    title: 'Verify Identity',
    description: 'Upload identity documents',
  },
  {
    title: 'Complete',
    description: 'Start using the platform',
  },
];

const statusItems = [
  {
    title: 'Application Submitted',
    description: 'We have received your request',
  },
  {
    title: 'Compliance Review',
    description: 'Additional documents are required',
  },
  {
    title: 'Approval Result',
    description: 'Waiting for final confirmation',
  },
];

const verticalItems = [
  {
    title: 'Select Product',
    description: 'Choose a portfolio to continue',
  },
  {
    title: 'Confirm Details',
    description: 'Review the order information',
  },
  {
    title: 'Make Payment',
    description: 'Finish the transfer process',
  },
  {
    title: 'Done',
    description: 'Order has been created successfully',
  },
];

const titleStyle: React.CSSProperties = {
  marginBottom: 12,
  fontSize: 16,
  fontWeight: 600,
};

const descriptionStyle: React.CSSProperties = {
  marginBottom: 16,
  color: '#666',
  fontSize: 13,
};

const sectionStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
};

const Examples = () => {
  return (
    <div
      style={{
        padding: 40,
        display: 'flex',
        flexDirection: 'column',
        gap: 40,
      }}>
      <div style={sectionStyle}>
        <div>
          <div style={titleStyle}>Basic Steps</div>
          <div style={descriptionStyle}>基础横向步骤条示例</div>
        </div>
        <ISteps items={basicItems} />
      </div>

      <div style={sectionStyle}>
        <div>
          <div style={titleStyle}>Current Step With Error</div>
          <div style={descriptionStyle}>展示当前步骤和错误态</div>
        </div>
        <ISteps current={1} status="error" items={statusItems} />
      </div>

      <div style={sectionStyle}>
        <div>
          <div style={titleStyle}>Vertical Small Steps</div>
          <div style={descriptionStyle}>竖向小尺寸步骤条示例</div>
        </div>
        <ISteps
          direction="vertical"
          size="small"
          current={2}
          items={verticalItems}
        />
      </div>
    </div>
  );
};

export default Examples;
