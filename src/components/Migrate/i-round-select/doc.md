# IRoundSelect 圆角选择器

圆角样式的选择器组件,支持单选和多选模式,提供简洁优雅的交互体验。

## 何时使用

- 需要从多个选项中进行选择时
- 需要在有限空间内展示选择器时
- 需要更轻量级、更美观的选择器样式时
- 适用于筛选条件、标签选择等场景

## 代码演示

### 基础用法

```tsx
import { IRoundSelect } from 'investment-fe-ui';

const options = [
  { label: '选项一', value: '1' },
  { label: '选项二', value: '2' },
  { label: '选项三', value: '3' },
];

<IRoundSelect
  labelName="类型"
  keyName="type"
  options={options}
  onChange={({ keyName, value }) => {
    console.log(keyName, value);
  }}
/>;
```

### 多选模式

```tsx
const [selectedValues, setSelectedValues] = useState<string[]>([]);

<IRoundSelect
  labelName="标签"
  keyName="tags"
  options={options}
  mode="multiple"
  value={selectedValues}
  onChange={({ keyName, value }) => {
    setSelectedValues(value);
  }}
/>;
```

### 单选模式

```tsx
const [selectedValue, setSelectedValue] = useState<string[]>([]);

<IRoundSelect
  labelName="状态"
  keyName="status"
  options={options}
  mode="single"
  value={selectedValue}
  onChange={({ keyName, value }) => {
    setSelectedValue(value);
  }}
/>;
```

### 受控组件

```tsx
const [value, setValue] = useState<string[]>(['1', '2']);

<IRoundSelect
  labelName="筛选"
  keyName="filter"
  options={options}
  value={value}
  onChange={({ keyName, value }) => {
    setValue(value);
  }}
/>;
```

## API

### IRoundSelectProps

| 属性      | 说明                | 类型                                                                 | 默认值       |
| --------- | ------------------- | -------------------------------------------------------------------- | ------------ |
| options   | 选项数据            | `{ label: string; value: string \| boolean }[]`                      | -            |
| labelName | 选择器标签名称      | `string`                                                             | -            |
| keyName   | 选择器的唯一标识    | `string`                                                             | -            |
| value     | 当前选中的值        | `string[]`                                                           | -            |
| onChange  | 选中值变化时的回调  | `({ keyName, value }: { keyName: string; value: string[] }) => void` | -            |
| mode      | 选择模式:单选或多选 | `'single' \| 'multiple'`                                             | `'multiple'` |

## 设计规范

### 交互行为

- **多选模式**: 点击选项进行切换,可选择多个选项,关闭弹窗时触发 `onChange`
- **单选模式**: 点击选项后立即选中并关闭弹窗,触发 `onChange`
- **清空操作**: 点击关闭图标可清空所有选中项
- **显示规则**: 最多显示 3 个选中项的标签,超出部分显示为 `+N` 的形式

### 样式特点

- 圆角边框设计,视觉更柔和
- 激活状态带有主题色高亮
- 弹窗支持滚动,最大高度 300px
- 自定义滚动条样式,更美观

### 尺寸

- 高度: 34px
- 边框圆角: 16px
- 弹窗最小宽度: 240px
- 弹窗最大高度: 300px

### 颜色变量

组件使用 CSS 变量控制颜色,支持主题切换:

- `--schemes-primary-primary`: 主色
- `--schemes-background-on-background`: 文字色
- `--schemes-outlines-outline-variant`: 边框色
- `--schemes-neutral-neutral-1`: 弹窗背景色
- `--schemes-neutral-neutral-2`: 悬停背景色
