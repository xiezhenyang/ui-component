# IAutoComplete 自动完成

输入框自动完成功能。

## 何时使用

- 需要在输入的同时联想候选项时。
- 需要根据输入内容动态搜索数据时。

## 代码演示

### 基础用法

```tsx
import React from 'react';
import { IAutoComplete } from 'investment-fe-ui';

const options = [
  { value: 'Burns Bay Road' },
  { value: 'Downing Street' },
  { value: 'Wall Street' },
];

const App: React.FC = () => (
  <IAutoComplete
    style={{ width: 200 }}
    options={options}
    placeholder="input here"
    filterOption={(inputValue, option) =>
      option!.value.toUpperCase().indexOf(inputValue.toUpperCase()) !== -1
    }
  />
);

export default App;
```

### 查询模式（不区分大小写）

```tsx
import React from 'react';
import { IAutoComplete } from 'investment-fe-ui';

const options = [
  { value: 'Burns Bay Road' },
  { value: 'Downing Street' },
  { value: 'Wall Street' },
];

const App: React.FC = () => (
  <IAutoComplete
    style={{ width: 200 }}
    options={options}
    placeholder="try to type `b`"
    filterOption={(inputValue, option) =>
      option!.value.toUpperCase().indexOf(inputValue.toUpperCase()) !== -1
    }
  />
);

export default App;
```

## API

### IAutoCompleteProps

继承自 Ant Design
[AutoComplete](https://ant.design/components/auto-complete-cn/#API) 的属性，支持
`options`、`onChange`、`onSelect` 等常用属性。

| 属性      | 说明         | 类型              | 默认值 |
| --------- | ------------ | ----------------- | ------ |
| children  | 自定义输入框 | `React.ReactNode` | -      |
| className | 自定义类名   | `string`          | -      |

> 支持所有 Ant Design AutoComplete 的属性。
