# IDrawer 抽屉组件

定制化的抽屉组件，基于 Ant Design Drawer 进行封装，提供了统一的样式和布局结构。

## 何时使用

- 当需要一个屏幕边缘滑出的浮层面板时。
- 当需要在这个面板中展示大量信息、创建表单或进行复杂操作时。
- 相比 Modal，Drawer 提供更大的操作空间，且不会完全遮挡底部页面。

## 代码演示

### 基础用法

最简单的用法，只需设置 `open` 和 `onClose`。

```tsx
import { useState } from 'react';
import { IButton, IDrawer } from 'investment-fe-ui';

const Demo = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <IButton onClick={() => setOpen(true)}>打开抽屉</IButton>
      <IDrawer title="基础抽屉" open={open} onClose={() => setOpen(false)}>
        <p>这里是抽屉的内容...</p>
      </IDrawer>
    </>
  );
};
```

### 带页脚

可以通过 `footer` 属性添加自定义页脚。

```tsx
import { useState } from 'react';
import { IButton, IDrawer } from 'investment-fe-ui';

const Demo = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <IButton onClick={() => setOpen(true)}>打开带页脚抽屉</IButton>
      <IDrawer
        title="抽屉标题"
        open={open}
        onClose={() => setOpen(false)}
        footer={
          <div style={{ textAlign: 'right' }}>
            <IButton
              onClick={() => setOpen(false)}
              variant="outline"
              style={{ marginRight: 8 }}>
              取消
            </IButton>
            <IButton onClick={() => setOpen(false)}>提交</IButton>
          </div>
        }>
        <p>这里是内容...</p>
      </IDrawer>
    </>
  );
};
```

### 头部扩展信息

使用 `extra` 属性在头部右侧添加操作区。

```tsx
import { useState } from 'react';
import { IButton, IDrawer } from 'investment-fe-ui';

const Demo = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <IButton onClick={() => setOpen(true)}>打开扩展头部抽屉</IButton>
      <IDrawer
        title="详情信息"
        extra={
          <IButton size="small" variant="text-primary">
            编辑
          </IButton>
        }
        open={open}
        onClose={() => setOpen(false)}>
        <p>这里是内容...</p>
      </IDrawer>
    </>
  );
};
```

### 加载状态

通过 `loading` 属性展示全屏加载状态。

```tsx
<IDrawer title="加载中" open={true} loading={true} onClose={onClose}>
  <p>内容会被遮罩覆盖...</p>
</IDrawer>
```

## API

### IDrawerProps

继承自 `antd.DrawerProps`，并重写/新增了以下属性：

| 属性            | 说明                                 | 类型                                     | 默认值           |
| --------------- | ------------------------------------ | ---------------------------------------- | ---------------- |
| title           | 抽屉标题                             | `React.ReactNode`                        | -                |
| extra           | 头部右侧扩展信息                     | `React.ReactNode`                        | -                |
| footer          | 抽屉页脚                             | `React.ReactNode`                        | -                |
| loading         | 是否显示加载状态                     | `boolean`                                | `false`          |
| open            | 是否可见                             | `boolean`                                | `false`          |
| onClose         | 点击遮罩层或右上角叉或取消按钮的回调 | `() => void`                             | -                |
| destroyOnHidden | 关闭时销毁子元素                     | `boolean`                                | `true`           |
| maskClosable    | 点击蒙层是否允许关闭                 | `boolean`                                | `false`          |
| width           | 抽屉宽度                             | `string \| number`                       | `378` (AntD默认) |
| placement       | 抽屉方向                             | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'`        |

> 其他属性参考
> [Ant Design Drawer 文档](https://ant.design/components/drawer-cn#api)
