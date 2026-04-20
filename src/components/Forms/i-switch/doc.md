# ISwitch 开关

基于 Ant Design `Switch` 封装的开关组件，统一了尺寸、主题色以及水波纹动效。支持自定义开启/关闭背景色、禁用态背景色，并通过 `switchSize` 预设多种尺寸。

## 何时使用

- **表单字段开关**：用于启用/禁用某个配置项，如「是否开启邮件通知」。
- **列表行操作**：快速切换某条数据的启用状态，如「账号是否可用」。
- **设置面板**：在偏好设置、系统设置中切换某项能力。
- **需要统一主题样式的开关场景**：希望开关颜色、尺寸与 `investment-fe-ui` 其他组件保持一致时。

## 代码演示

### 基础用法

```tsx
import React, { useState } from 'react';
import { ISwitch } from 'investment-fe-ui';

const BasicDemo = () => {
  const [checked, setChecked] = useState(false);

  return (
    <ISwitch
      checked={checked}
      onChange={setChecked}
    />
  );
};

export default BasicDemo;
```

### 不同尺寸

```tsx
import React from 'react';
import { ISwitch } from 'investment-fe-ui';

const SizeDemo = () => {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <ISwitch defaultChecked switchSize="small" />
      <ISwitch defaultChecked switchSize="middle" />
      <ISwitch defaultChecked switchSize="large" />
    </div>
  );
};

export default SizeDemo;
```

### 开启水波纹动效

```tsx
import React from 'react';
import { ISwitch } from 'investment-fe-ui';

const RippleDemo = () => {
  return (
    <ISwitch
      defaultChecked
      switchSize="middle"
      // 开启点击水波纹（默认即为 true，可不写）
      enableRipple
      checkedChildren="On"
      unCheckedChildren="Off"
    />
  );
};

export default RippleDemo;
```

### 自定义背景色

```tsx
import React from 'react';
import { ISwitch } from 'investment-fe-ui';

const CustomColorDemo = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* 自定义开启 / 关闭背景色 */}
      <ISwitch
        defaultChecked
        switchSize="middle"
        onBackground="var(--schemes-primary-primary, #0052CC)"
        offBackground="var(--schemes-neutral-neutral-4, #B4B9BF)"
      />

      {/* 自定义禁用态背景色 */}
      <ISwitch
        disabled
        defaultChecked
        switchSize="middle"
        disabledBackground="var(--schemes-neutral-neutral-3, #D4D7DD)"
      />
    </div>
  );
};

export default CustomColorDemo;
```

## API

### ISwitch

组件本身继承 Ant Design `Switch` 的所有 `SwitchProps`，在此基础上扩展了以下属性：

| 属性              | 说明                                                             | 类型                                      | 默认值                                                           |
| ----------------- | ---------------------------------------------------------------- | ----------------------------------------- | ---------------------------------------------------------------- |
| enableRipple      | 是否启用点击时的水波纹外发光效果                               | `boolean`                                 | `true`                                                           |
| disabledBackground| 禁用态时的背景色（开启/关闭统一使用此色）                     | `string`                                  | `var(--schemes-neutral-neutral-4, #B4B9BF)`                      |
| onBackground      | 开启态背景色                                                   | `string`                                  | `var(--schemes-success-success, #0A9706)`                        |
| offBackground     | 关闭态背景色                                                   | `string`                                  | `var(--schemes-neutral-neutral-4, #B4B9BF)`                      |
| switchSize        | 预设尺寸，控制整体宽高和手柄大小（避免直接使用 antd `size`）  | `'small' \| 'middle' \| 'large'`          | `undefined`（不传则使用 antd 默认尺寸）                          |
| className         | 自定义类名（会叠加到内部 `.iswitch-core` 上）                  | `string`                                  | -                                                                |
| style             | 自定义样式（可覆盖宽度等）                                     | `React.CSSProperties`                     | -                                                                |
| onClick           | 点击时回调，保持与 antd `Switch` 一致，内部会先处理水波纹再调用 | `SwitchProps['onClick']`                  | -                                                                |
| 其他              | 受控/非受控、加载、禁用等属性，同 Ant Design `Switch` 保持一致 | 参考 antd `SwitchProps` 文档              | -                                                                |

> 提示：
>
> - 若仅需控制尺寸，优先使用 `switchSize`，避免直接通过 `style` 单独设置宽高导致内外布局不一致。
> - 若开启 `enableRipple`，请避免在极其频繁点击的场景中开启过多实例，以免产生过多动画开销。

