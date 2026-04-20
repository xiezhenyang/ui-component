# LinkedModelSelect 关联模型选择器

支持分组展示和多选的选择器组件，适用于层级结构或分类数据的选择。

## 何时使用

- 当选项需要按照类别进行分组展示时
- 当需要在一个组件内完成跨组的多选操作时
- 适用于资产分类选择、地区/国家选择等场景

## 代码演示

### 基础用法

```tsx
import { BaseLinkedModelSelect } from 'investment-fe-ui';

const groups = [
  {
    label: '分组一',
    value: 'group1',
    options: [
      { label: '选项1-1', value: '1-1' },
      { label: '选项1-2', value: '1-2' },
    ],
  },
  {
    label: '分组二',
    value: 'group2',
    options: [
      { label: '选项2-1', value: '2-1' },
      { label: '选项2-2', value: '2-2' },
    ],
  },
];

<BaseLinkedModelSelect
  labelName="分类选择"
  keyName="category"
  groups={groups}
  onChange={({ keyName, value }) => {
    console.log(keyName, value);
  }}
/>;
```

### 受控模式

```tsx
const [value, setValue] = useState({
  group1: ['1-1'],
});

<BaseLinkedModelSelect
  labelName="分类选择"
  keyName="category"
  groups={groups}
  value={value}
  onChange={({ keyName, value }) => {
    setValue(value);
  }}
/>;
```

## API

### BaseLinkedModelSelectProps

| 属性      | 说明                     | 类型                                                                             | 默认值 |
| --------- | ------------------------ | -------------------------------------------------------------------------------- | ------ |
| labelName | 展示在触发器上的标签     | `string`                                                                         | -      |
| keyName   | 唯一 key，便于回调时识别 | `string`                                                                         | -      |
| groups    | 分组选项配置             | `BaseLinkedModelGroup[]`                                                         | `[]`   |
| value     | 已选的模型值             | `BaseLinkedModelValue`                                                           | -      |
| onChange  | 选择变化回调             | `({ keyName, value }: { keyName: string; value: BaseLinkedModelValue }) => void` | -      |

### BaseLinkedModelGroup

| 属性    | 说明               | 类型                      |
| ------- | ------------------ | ------------------------- |
| label   | 分组显示的名称     | `string`                  |
| value   | 分组唯一标识值     | `string`                  |
| options | 该分组下的选项列表 | `BaseLinkedModelOption[]` |

### BaseLinkedModelOption

| 属性        | 说明             | 类型     |
| ----------- | ---------------- | -------- |
| label       | 选项名称         | `string` |
| value       | 选项值           | `string` |
| description | 选项描述（可选） | `string` |

## 交互说明

- **分组导航**：左侧展示分组列表，点击切换右侧选项内容
- **多选机制**：支持跨分组选择，每个分组内的选项独立多选
- **选中展示**：触发器上展示已选中的选项 Label，超过 3 个显示 `+N`
- **确认机制**：选择过程不立即触发
  `onChange`，只有在关闭弹窗或点击清除时触发，减少不必要的更新

## 样式变量

组件遵循全局设计系统的颜色变量：

- `--schemes-primary-primary`: 选中状态和图标颜色
- `--schemes-neutral-neutral-1`: 弹窗和背景颜色
- `--schemes-neutral-neutral-2`: 悬停高亮颜色
