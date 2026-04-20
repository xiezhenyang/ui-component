import React, { useState } from 'react';
import { Space } from 'antd';
import INumberInput from './index';

const INumberInputExamples: React.FC = () => {
  const [numberValue, setNumberValue] = useState('');
  const [decimalValue, setDecimalValue] = useState('');

  return (
    <div style={{ padding: 40, minHeight: '100vh' }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>
        INumberInput 组件示例
      </h2>
      <div style={{ marginBottom: 24, color: '#666', maxWidth: 800 }}>
        数字输入框组件，支持整数和小数输入，带浮动标签效果。
      </div>

      <div
        style={{
          background: '#fff',
          padding: 24,
          borderRadius: 12,
          maxWidth: 600,
        }}>
        <Space direction="vertical" size={24} style={{ width: '100%' }}>
          {/* 带后缀 */}
          <INumberInput
            title="带后缀"
            suffix="元"
            value={undefined}
            onChange={() => {}}
            style={{ width: 300 }}
          />

          {/* 必填数字 */}
          <INumberInput
            title="必填"
            required
            value={undefined}
            onChange={() => {}}
            style={{ width: 300 }}
          />

          {/* 不同尺寸 */}
          <h4 style={{ margin: '16px 0 8px' }}>尺寸</h4>
          <Space direction="vertical" size={16}>
            <INumberInput
              title="Regular 尺寸"
              size="Regular"
              value={undefined}
              onChange={() => {}}
              style={{ width: 300,fontSize: 14 }}
            />
            <INumberInput
              title="Large 尺寸"
              size="Large"
              value={undefined}
              onChange={() => {}}
              style={{ width: 300 ,fontSize: 16 }}
            />
          </Space>

          {/* 禁用状态 */}
          <INumberInput
            title="禁用状态"
            disabled
            value={12345}
            onChange={() => {}}
            style={{ width: 300 }}
          />
        </Space>
      </div>
    </div>
  );
};

export default INumberInputExamples;
