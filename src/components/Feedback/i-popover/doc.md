# IPopover 组件

基于 Ant Design Popover 的二次封装，提供卡片式弹出层功能。

## 基本用法

```tsx
import IPopover from '@/components/General/i-popover';
import IButton from '@/components/Navigation/i-button';

const App = () => (
  <IPopover
    title="Card Title"
    content={
      <div>
        <div className="popover-content">Card Content</div>
        <div className="popover-date">07 Nov 2025, 0:00 AM</div>
      </div>
    }>
    <IButton>Hover me</IButton>
  </IPopover>
);
```

## API

IPopover 继承自 Ant Design 的
[Popover](https://ant.design/components/popover-cn) 组件，支持所有原生属性。

### 常用属性

| 属性         | 说明           | 类型                                               | 默认值  |
| ------------ | -------------- | -------------------------------------------------- | ------- |
| title        | 卡片标题       | `ReactNode`                                        | -       |
| content      | 卡片内容       | `ReactNode`                                        | -       |
| placement    | 气泡框位置     | `top \| left \| right \| bottom \| topLeft \| ...` | `top`   |
| trigger      | 触发行为       | `hover \| focus \| click \| contextMenu`           | `hover` |
| open         | 受控显示隐藏   | `boolean`                                          | -       |
| onOpenChange | 显示隐藏的回调 | `(open: boolean) => void`                          | -       |

### 内容样式 Class

| Class 名称        | 说明          |
| ----------------- | ------------- |
| `popover-content` | 正文内容样式  |
| `popover-date`    | 日期/时间样式 |

## 示例

参见 Examples.tsx
