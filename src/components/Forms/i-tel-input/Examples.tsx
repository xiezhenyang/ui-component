import React, { useState } from 'react';
import { Space } from 'antd';
import ITelInput from './index';

const ITelInputExamples: React.FC = () => {
  const [phoneValue, setPhoneValue] = useState('');
  const [requiredPhone, setRequiredPhone] = useState('');
  const [regularSizePhone, setRegularSizePhone] = useState('');
  const [largeSizePhone, setLargeSizePhone] = useState('');

  return (
    <div style={{ padding: 40, minHeight: '100vh' }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>ITelInput 组件示例</h2>
      <div style={{ marginBottom: 24, color: '#666', maxWidth: 800 }}>
        电话号码输入框，自动格式化：10位时 4-3-3，不足10位时从后往前3位分组。
      </div>

      <div
        style={{
          background: '#fff',
          padding: 24,
          borderRadius: 12,
          maxWidth: 600,
        }}>
        <Space direction="vertical" size={24} style={{ width: '100%' }}>
          {/* 基础用法 */}
          <ITelInput
            title="手机号码"
            value={phoneValue}
            onChange={(val: string) => setPhoneValue(val)}
            style={{ width: 300 }}
          />
          <div style={{ color: '#666', fontSize: 12 }}>
            当前值（无格式）: {phoneValue || '(空)'}
          </div>

          {/* 必填项 */}
          <ITelInput
            title="必填电话"
            required
            value={requiredPhone}
            onChange={(val: string) => setRequiredPhone(val)}
            style={{ width: 300 }}
          />

          {/* 不同尺寸 */}
          <h4 style={{ margin: '16px 0 8px' }}>尺寸</h4>
          <Space direction="vertical" size={16}>
            <ITelInput
              title="Regular 尺寸"
              size="Regular"
              value={regularSizePhone}
              onChange={(val: string) => setRegularSizePhone(val)}
              style={{ width: 300 }}
            />
            <ITelInput
              title="Large 尺寸"
              size="Large"
              value={largeSizePhone}
              onChange={(val: string) => setLargeSizePhone(val)}
              style={{ width: 300 }}
            />
          </Space>

          {/* 禁用状态 */}
          <ITelInput
            title="禁用状态"
            disabled
            value="0412345678"
            onChange={() => {}}
            style={{ width: 300 }}
          />
        </Space>
      </div>
    </div>
  );
};

export default ITelInputExamples;
