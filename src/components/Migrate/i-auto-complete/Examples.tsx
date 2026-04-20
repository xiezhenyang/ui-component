import React, { useState } from 'react';
import IAutoComplete from './index';
import IInput from '@/components/Forms/i-input';

const mockVal = (str: string, repeat: number = 1) => ({
  value: str.repeat(repeat),
});

const IAutoCompleteExamples: React.FC = () => {
  const [options, setOptions] = useState<{ value: string }[]>([]);
  const [value, setValue] = useState('');

  const onSearch = (searchText: string) => {
    setOptions(
      !searchText
        ? []
        : [mockVal(searchText), mockVal(searchText, 2), mockVal(searchText, 3)],
    );
  };

  const onSelect = (data: string) => {
    console.log('onSelect', data);
  };

  const onChange = (data: string) => {
    setValue(data);
  };

  return (
    <div style={{ padding: 24 }}>
      <h3>基础使用</h3>
      <div style={{ marginBottom: 16 }}>
        <IAutoComplete
          options={options}
          style={{ width: 200 }}
          onSelect={onSelect}
          onSearch={onSearch}
          placeholder="input here">
          <IInput />
        </IAutoComplete>
      </div>

      <h3>受控组件</h3>
      <div style={{ marginBottom: 16 }}>
        <IAutoComplete
          value={value}
          options={options}
          style={{ width: 200 }}
          onSelect={onSelect}
          onSearch={onSearch}
          onChange={onChange}
          placeholder="control mode">
          <IInput />
        </IAutoComplete>
      </div>

      <h3>自定义选项</h3>
      <div style={{ marginBottom: 16 }}>
        <IAutoComplete
          style={{ width: 200 }}
          placeholder="custom options"
          options={[
            { value: 'Light', label: <span>Light 💡</span> },
            { value: 'Bamboo', label: <span>Bamboo 🎍</span> },
            { value: 'All', label: <span>All 🏳️</span> },
          ]}
          filterOption={(inputValue, option) =>
            String(option?.value)
              .toUpperCase()
              .indexOf(inputValue.toUpperCase()) !== -1
          }>
          <IInput />
        </IAutoComplete>
      </div>
    </div>
  );
};

export default IAutoCompleteExamples;
