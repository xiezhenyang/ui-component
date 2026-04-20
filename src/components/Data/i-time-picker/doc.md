# ITimePicker

## 概述

`ITimePicker` 是基于 Ant Design 的 `TimePicker`
进行二次封装的组件，提供了符合设计规范的样式。

## 代码演示

### 基础用法

```tsx
import { ITimePicker } from '@/components/General/i-time-picker';

<ITimePicker onChange={onChange} />;
```

### 范围选择

```tsx
import { ITimePicker } from '@/components/General/i-time-picker';

const { RangePicker } = ITimePicker;

<RangePicker />;
```

## API

`ITimePicker` 继承自 `TimePicker`，支持 `TimePicker` 的所有属性。

| 属性       | 说明           | 类型    | 默认值 |
| ---------- | -------------- | ------- | ------ |
| showFooter | 是否显示底部栏 | boolean | false  |

更多属性请参考
[Ant Design TimePicker](https://ant.design/components/time-picker-cn/)
