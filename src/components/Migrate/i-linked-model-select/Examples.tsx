import React, { useState } from 'react';
import ILinkedModelSelect, {
  ILinkedModelGroup,
  ILinkedModelValue,
} from './index';

/**
 * ILinkedModelSelect 组件示例
 */
const ILinkedModelSelectExamples: React.FC = () => {
  const [value, setValue] = useState<ILinkedModelValue>({
    stock: ['AAPL', 'MSFT'],
    bond: ['US10Y'],
  });

  const groups: ILinkedModelGroup[] = [
    {
      label: '股票',
      value: 'stock',
      options: [
        { label: 'Apple (AAPL)', value: 'AAPL', description: 'Tech Giant' },
        { label: 'Google (GOOG)', value: 'GOOG' },
        { label: 'Microsoft (MSFT)', value: 'MSFT' },
        { label: 'Tesla (TSLA)', value: 'TSLA' },
        { label: 'NVIDIA (NVDA)', value: 'NVDA' },
      ],
    },
    {
      label: '债券',
      value: 'bond',
      options: [
        { label: 'US 10Y Treasury', value: 'US10Y' },
        { label: 'US 2Y Treasury', value: 'US2Y' },
        { label: 'China 10Y Bond', value: 'CN10Y' },
      ],
    },
    {
      label: '加密货币',
      value: 'crypto',
      options: [
        { label: 'Bitcoin (BTC)', value: 'BTC' },
        { label: 'Ethereum (ETH)', value: 'ETH' },
        { label: 'Solana (SOL)', value: 'SOL' },
        { label: 'Bitcoin (BTC)', value: 'BTC1' },
        { label: 'Ethereum (ETH)', value: 'ETH1' },
        { label: 'Solana (SOL)', value: 'SOL1' },
        { label: 'Bitcoin (BTC)', value: 'BTC2' },
        { label: 'Ethereum (ETH)', value: 'ETH2' },
        { label: 'Solana (SOL)', value: 'SOL2' },
        { label: 'Bitcoin (BTC)', value: 'BTC3' },
        { label: 'Ethereum (ETH)', value: 'ETH3' },
        { label: 'Solana (SOL)', value: 'SOL3' },
        { label: 'Bitcoin (BTC)', value: 'BTC4' },
        { label: 'Ethereum (ETH)', value: 'ETH4' },
        { label: 'Solana (SOL)', value: 'SOL4' },
      ],
    },
    {
      label: '大宗商品',
      value: 'commodity',
      options: [
        { label: 'Gold', value: 'XAU' },
        { label: 'Silver', value: 'XAG' },
        { label: 'Crude Oil', value: 'WTI' },
      ],
    },
  ];

  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>
        LinkedModelSelect 示例
      </h2>

      {/* 基础用法 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>
          基础用法 (Basic Usage)
        </h3>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <ILinkedModelSelect
            labelName="资产选择"
            keyName="assets"
            groups={groups}
            value={value}
            onChange={({ keyName, value: newValue }) => {
              console.log('选择变化:', keyName, newValue);
              setValue(newValue);
            }}
          />
          <div
            style={{
              padding: '8px 16px',
              background: '#fff',
              borderRadius: 8,
              fontSize: 12,
              maxWidth: 400,
            }}>
            <div>已选数据结构:</div>
            <pre style={{ margin: '8px 0 0', overflow: 'auto' }}>
              {JSON.stringify(value, null, 2)}
            </pre>
          </div>
        </div>
      </div>

      {/* 空状态 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>
          空状态 (Empty State)
        </h3>
        <div style={{ display: 'flex', gap: 16 }}>
          <ILinkedModelSelect
            labelName="选择资产"
            keyName="empty_demo"
            groups={groups}
            onChange={({ keyName, value }) => {
              console.log('空状态变化:', keyName, value);
            }}
          />
        </div>
      </div>

      {/* 只读展示/回显测试 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>
          回显测试 (Initial Value)
        </h3>
        <div style={{ display: 'flex', gap: 16 }}>
          <ILinkedModelSelect
            labelName="默认选中"
            keyName="initial_demo"
            groups={groups}
            value={{
              crypto: ['BTC', 'ETH'],
              commodity: ['XAU'],
            }}
            onChange={({ keyName, value }) => {
              console.log('回显变化:', keyName, value);
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ILinkedModelSelectExamples;
