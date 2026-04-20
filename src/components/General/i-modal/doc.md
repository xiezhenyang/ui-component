# IModal 模态框组件

定制化的模态框组件，基于 Ant Design Modal 进行封装，提供了统一的样式和布局结构。

## 何时使用

- 需要用户处理事务，又不希望跳转页面以致打断工作流程时，可以使用 Modal 在当前页面正中打开一个浮层，承载相应的操作。
- 当需要一个对话框展示信息、表单或进行复杂操作时。
- 相比 Drawer，Modal 更适合展示需要用户立即关注和处理的内容。

## 代码演示

### 基础用法

最简单的用法，只需设置 `open`、`onClose` 和 `title`。

```tsx
import { useState } from 'react';
import { IButton, IModal } from 'investment-fe-ui';

const Demo = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <IButton onClick={() => setOpen(true)}>打开模态框</IButton>
      <IModal title="基础模态框" open={open} onClose={() => setOpen(false)}>
        <p>这里是模态框的内容...</p>
      </IModal>
    </>
  );
};
```

### 带页脚

可以通过 `footer` 属性添加自定义页脚。

```tsx
import { useState } from 'react';
import { IButton, IModal } from 'investment-fe-ui';

const Demo = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <IButton onClick={() => setOpen(true)}>打开带页脚模态框</IButton>
      <IModal
        title="模态框标题"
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
      </IModal>
    </>
  );
};
```

### 加载状态

通过 `loading` 属性展示全屏加载状态。

```tsx
import { useState } from 'react';
import { IButton, IModal } from 'investment-fe-ui';

const Demo = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <IButton onClick={() => setOpen(true)}>打开加载中模态框</IButton>
      <IModal
        title="加载中"
        open={open}
        loading={true}
        onClose={() => setOpen(false)}>
        <p>内容会被遮罩覆盖...</p>
      </IModal>
    </>
  );
};
```

### 自定义宽度

通过 `width` 属性自定义模态框宽度。

```tsx
import { useState } from 'react';
import { IButton, IModal } from 'investment-fe-ui';

const Demo = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <IButton onClick={() => setOpen(true)}>打开自定义宽度模态框</IButton>
      <IModal
        title="自定义宽度"
        open={open}
        width={800}
        onClose={() => setOpen(false)}>
        <p>这是一个宽度为 800px 的模态框...</p>
      </IModal>
    </>
  );
};
```

## API

### BaseModalProps

继承自 `antd.ModalProps`，并重写/新增了以下属性：

| 属性            | 说明                 | 类型                      | 默认值  |
| --------------- | -------------------- | ------------------------- | ------- |
| title           | 模态框标题           | `string`                  | -       |
| children        | 模态框内容           | `React.ReactNode`         | -       |
| footer          | 模态框页脚           | `React.ReactNode`         | -       |
| loading         | 是否显示加载状态     | `boolean`                 | `false` |
| open            | 是否可见             | `boolean`                 | `false` |
| onClose         | 点击关闭按钮的回调   | `() => void`              | -       |
| destroyOnHidden | 关闭时销毁子元素     | `boolean`                 | `true`  |
| maskClosable    | 点击蒙层是否允许关闭 | `boolean`                 | `false` |
| closable        | 是否显示关闭按钮     | `boolean`                 | `false` |

> 其他属性参考 [Ant Design Modal 文档](https://ant.design/components/modal-cn#api)

## 注意事项

- 默认情况下，`maskClosable` 为 `false`，点击遮罩层不会关闭模态框
- 默认情况下，`closable` 为 `false`，不显示 Ant Design 默认的关闭按钮，组件内部已实现自定义关闭按钮
- 默认情况下，`destroyOnHidden` 为 `true`，关闭时会销毁子元素
- 组件内部已禁用 Ant Design 默认的 footer，如需页脚请使用 `footer` 属性传入自定义内容
