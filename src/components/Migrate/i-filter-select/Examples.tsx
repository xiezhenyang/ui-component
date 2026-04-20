import React, { useState } from 'react';
import FilterSelect, { FilterSelectOption } from './index';

const Examples: React.FC = () => {
  const options: FilterSelectOption[] = [
    { label: 'Option 1', value: '1' },
    { label: 'Option 2', value: '2' },
    { label: 'Option 3', value: '3' },
    { label: 'Option 4', value: '4' },
  ];

  const [singleValue, setSingleValue] = useState<string[]>([]);
  const [multiValue, setMultiValue] = useState<string[]>(['1', '2']);

  return (
    <div
      style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
      }}>
      <h2>FilterSelect 示例</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h3>单选模式 (multiple=false)</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <FilterSelect
            options={options}
            value={singleValue}
            onChange={val => {
              console.log('Single Select Change:', val);
              setSingleValue(val);
            }}
            multiple={false}
          />
          <span style={{ fontSize: '14px', color: '#666' }}>
            已选值: {singleValue.join(', ') || '未选择'}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h3>多选模式 (multiple=true)</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <FilterSelect
            options={options}
            value={multiValue}
            onChange={val => {
              console.log('Multi Select Change:', val);
              setMultiValue(val);
            }}
            multiple={true}
          />
          <span style={{ fontSize: '14px', color: '#666' }}>
            已选值: {multiValue.join(', ') || '未选择'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Examples;
