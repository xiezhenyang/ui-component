import React, { useState } from 'react';
import { Space } from 'antd';
import IMixedInput from './index';

const IMixedInputExamples: React.FC = () => {
  const [mixedValue, setMixedValue] = useState('');

  return (
    <div style={{ padding: 40, minHeight: '100vh' }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>IMixedInput 组件示例</h2>
      <div style={{ marginBottom: 24, color: '#666', maxWidth: 800 }}>
        字母数字混合输入框，自动格式化：10位时 4-3-3，不足10位时从后往前3位分组。
      </div>

      <div style={{ background: '#fff', padding: 24, borderRadius: 12, maxWidth: 600 }}>
        <Space direction="vertical" size={24} style={{ width: '100%' }}>
          {/* 基础用法 */}
          <IMixedInput
            title="证件编号"
            value={mixedValue}
            onChange={val => setMixedValue(val)}
            style={{ width: 300 }}
          />
          <div style={{ color: '#666', fontSize: 12 }}>
            当前值（无格式）: {mixedValue || '(空)'}
          </div>

          {/* 必填项 */}
          <IMixedInput
            title="必填编号"
            required
            value=""
            onChange={() => {}}
            style={{ width: 300 }}
          />

          {/* 不同尺寸 */}
          <h4 style={{ margin: '16px 0 8px' }}>尺寸</h4>
          <Space direction="vertical" size={16}>
            <IMixedInput
              title="Regular 尺寸"
              size="Regular"
              value=""
              onChange={() => {}}
              style={{ width: 300 }}
            />
            <IMixedInput
              title="Large 尺寸"
              size="Large"
              value=""
              onChange={() => {}}
              style={{ width: 300 }}
            />
          </Space>

          {/* 禁用状态 */}
          <IMixedInput
            title="禁用状态"
            disabled
            value="ABCD123456"
            onChange={() => {}}
            style={{ width: 300 }}
          />
        </Space>
      </div>
    </div>
  );
};

export default IMixedInputExamples;
