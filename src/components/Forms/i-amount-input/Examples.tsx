import React, { useState } from 'react';
import { Space } from 'antd';
import IAmountInput from './index';

const IAmountInputExamples: React.FC = () => {
  const [amount1, setAmount1] = useState<number>();
  const [amount2, setAmount2] = useState<number>(1234567.89);
  const [amount3, setAmount3] = useState<number>(100);

  return (
    <div style={{ padding: 40, minHeight: '100vh' }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>IAmountInput 组件示例</h2>
      <div style={{ marginBottom: 24, color: '#666', maxWidth: 800 }}>
        金额输入框组件,基于 antd InputNumber,支持千分位格式化和两位小数显示。
      </div>

      <div style={{ background: '#fff', padding: 24, borderRadius: 12, maxWidth: 600 }}>
        <Space direction="vertical" size={24} style={{ width: '100%' }}>
          {/* 基础金额输入 */}
          <IAmountInput
            title="金额"
            value={amount1}
            onChange={val => setAmount1(val ?? undefined)}
            style={{ width: 300 }}
          />

          {/* 带初始值 */}
          <IAmountInput
            title="带初始值"
            value={amount2}
            onChange={val => setAmount2(val ?? 0)}
            style={{ width: 300 }}
          />

          {/* 失焦后强制两位小数 */}
          <IAmountInput
            title="失焦后强制两位小数"
            value={amount3}
            onChange={val => setAmount3(val ?? 0)}
            style={{ width: 300 }}
          />

          {/* 带后缀 */}
          <IAmountInput
            title="带后缀"
            suffix="元"
            value={undefined}
            onChange={() => {}}
            style={{ width: 300 }}
          />

          {/* 必填金额 */}
          <IAmountInput
            title="必填金额"
            required
            value={undefined}
            onChange={() => {}}
            style={{ width: 300 }}
          />

          {/* 不同尺寸 */}
          <h4 style={{ margin: '16px 0 8px' }}>尺寸</h4>
          <Space direction="vertical" size={16}>
            <IAmountInput
              title="Regular 尺寸"
              size="Regular"
              value={undefined}
              onChange={() => {}}
              style={{ width: 300 }}
            />
            <IAmountInput
              title="Large 尺寸"
              size="Large"
              value={undefined}
              onChange={() => {}}
              style={{ width: 300 }}
            />
          </Space>

          {/* 禁用状态 */}
          <IAmountInput
            title="禁用状态"
            disabled
            value={9999999.99}
            onChange={() => {}}
            style={{ width: 300 }}
          />

          {/* 设置最小最大值 */}
          <IAmountInput
            title="限制范围 (0-10000)"
            min={0}
            max={10000}
            value={undefined}
            onChange={() => {}}
            style={{ width: 300 }}
          />
        </Space>
      </div>
    </div>
  );
};

export default IAmountInputExamples;
