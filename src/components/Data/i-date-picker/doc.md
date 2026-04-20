# IDatePicker 组件

基于 Ant Design DatePicker 的二次封装，提供自定义样式。

## 基本用法

```tsx
import IDatePicker from '@/components/General/i-date-picker';

const { RangePicker } = IDatePicker;

const App = () => (
  <>
    <IDatePicker />
    <RangePicker />
  </>
);
```

## API

IDatePicker 继承自 Ant Design 的
[DatePicker](https://ant.design/components/date-picker-cn)
组件，支持所有原生属性。

### IDatePicker

| 属性           | 说明           | 类型     | 默认值 |
| -------------- | -------------- | -------- | ------ |
| className      | 自定义类名     | `string` | -      |
| popupClassName | 弹层自定义类名 | `string` | -      |

### IDataPicker.RangePicker

| 属性           | 说明           | 类型     | 默认值 |
| -------------- | -------------- | -------- | ------ |
| className      | 自定义类名     | `string` | -      |
| popupClassName | 弹层自定义类名 | `string` | -      |

## 示例

参见 Examples.tsx
