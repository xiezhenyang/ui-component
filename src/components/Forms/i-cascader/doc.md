### ICascader

基于 antd `Cascader` 的二次封装，触发器与下拉视觉对齐 `ISelect`（basics）：

- 支持浮动标签（`title` / `subTitle` / `required` / `fixed`）
- 支持尺寸 `Regular` / `Large`
- 支持主题化边框、hover/focus/error/disabled 状态
- 支持通过 `classNames.popup.root` 注入下拉面板样式

---

### 类型定义

`ICascaderProps` 继承：`Omit<CascaderProps, 'size'>`，并扩展自定义字段。

---

### 自定义 Props（封装层新增）

| Props                    | 类型                   | 默认值      | 说明                                                                 |
| ------------------------ | ---------------------- | ----------- | -------------------------------------------------------------------- |
| `title`                  | `string`               | `-`         | 浮动标签主标题                                                       |
| `subTitle`               | `string`               | `-`         | 标签副标题，跟随 `title` 展示                                        |
| `required`               | `boolean`              | `false`     | 是否必填，展示必填标记                                               |
| `tooltips`               | `string`               | `-`         | 标签右侧提示文案（问号 icon）                                        |
| `fixed`                  | `boolean`              | `false`     | 是否固定浮动标签（始终浮动，不受聚焦/有值影响）                      |
| `size`                   | `'Regular' \| 'Large'` | `'Regular'` | 组件尺寸（封装层尺寸，映射到样式）                                   |
| `keepPlaceholderOnFocus` | `boolean`              | `false`     | 聚焦且无值时是否保留 placeholder；默认聚焦后隐藏以避免与浮动标签重叠 |

---

### 继承自 antd Cascader 的常用 Props

以下为项目中常见使用项（完整能力以 antd Cascader 为准）：

| Props               | 类型                                   | 说明                                         |
| ------------------- | -------------------------------------- | -------------------------------------------- |
| `options`           | `CascaderProps['options']`             | 级联选项数据                                 |
| `value`             | `CascaderProps['value']`               | 当前值（单选为路径数组；多选为路径数组集合） |
| `defaultValue`      | `CascaderProps['defaultValue']`        | 默认值                                       |
| `multiple`          | `boolean`                              | 多选模式（开启后 value 类型变为二维数组）    |
| `showSearch`        | `boolean \| object`                    | 是否启用搜索                                 |
| `allowClear`        | `boolean \| { clearIcon?: ReactNode }` | 是否展示清空按钮                             |
| `disabled`          | `boolean`                              | 禁用                                         |
| `placeholder`       | `string`                               | 占位文案                                     |
| `changeOnSelect`    | `boolean`                              | 选择中间级节点时即触发变更                   |
| `expandTrigger`     | `'click' \| 'hover'`                   | 子菜单展开触发方式                           |
| `displayRender`     | `(...) => ReactNode`                   | 选中值展示自定义渲染                         |
| `maxTagCount`       | `number \| 'responsive'`               | 多选标签数量策略                             |
| `getPopupContainer` | `(triggerNode) => HTMLElement`         | 自定义下拉挂载容器                           |
| `classNames`        | `CascaderProps['classNames']`          | 推荐用 `classNames.popup.root` 扩展弹层类名  |
| `styles`            | `CascaderProps['styles']`              | 弹层/根节点内联样式                          |

---

### 事件

| 事件           | 签名                               | 说明                                   |
| -------------- | ---------------------------------- | -------------------------------------- |
| `onChange`     | `(value, selectedOptions) => void` | 值变化回调                             |
| `onOpenChange` | `(open: boolean) => void`          | 下拉展开/收起回调                      |
| `onFocus`      | `(event) => void`                  | 聚焦回调（封装内部也用于浮动标签状态） |
| `onBlur`       | `(event) => void`                  | 失焦回调（封装内部也用于浮动标签状态） |
| `onSearch`     | `(keyword: string) => void`        | 搜索输入回调（配合 `showSearch`）      |

---

### 使用示例

```tsx
import { ICascader } from 'investment-fe-ui';

<ICascader
  title="所在地区"
  subTitle="（选填）"
  required
  tooltips="请选择完整的省/市/区路径"
  size="Regular"
  options={options}
  placeholder="请选择"
  showSearch
/>;
```

```tsx
<ICascader
  title="多选地区"
  multiple
  maxTagCount="responsive"
  options={options}
  value={value}
  onChange={setValue}
/>
```

---

### 说明与注意

- `size` 为封装层字段，不同于 antd 原生 `size`，用于匹配组件库统一视觉规范。
- 使用 `title` 时，默认在聚焦后会隐藏 placeholder；若希望保留，请设置
  `keepPlaceholderOnFocus={true}`。
- 多选模式下请确保 `value` / `onChange` 使用二维路径数组结构。
