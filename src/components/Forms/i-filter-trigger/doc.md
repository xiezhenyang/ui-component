# IFilterTrigger 筛选触发器

筛选触发器组件，用于展示已选筛选条件并触发选择弹层（如 Drawer、Popover）。组件本身不包含选择 UI，需配合 `IDrawer`、`IPopover` 等实现完整筛选交互。

## 何时使用

- 需要展示多选筛选条件的已选摘要时
- 需要点击触发器打开抽屉/弹窗进行选项选择时
- 适用于表格筛选、列表筛选等场景
- 与 `IDrawer` + `ICheckbox` 组合实现「点击 → 弹层选择 → 确定」的筛选流程

## 代码演示

### 基础用法（配合 Drawer）

```tsx
import { IFilterTrigger, IDrawer, ICheckbox, IButton } from 'investment-fe-ui';

const [value, setValue] = useState<string[]>([]);
const [drawerOpen, setDrawerOpen] = useState(false);
const [tempValue, setTempValue] = useState<string[]>([]);

const options = [
  { label: '全部客户', value: '1' },
  { label: '普通客户', value: '3' },
  { label: '潜在客户', value: '4' },
];

const optionsMap = new Map(options.map(opt => [String(opt.value), opt.label]));
const displayValue = value.map(v => optionsMap.get(v) ?? v);

<IFilterTrigger
  labelName="客户类型"
  keyName="customerType"
  value={displayValue}
  onChange={() => setValue([])}
  onClickTrigger={() => {
    setTempValue(value);
    setDrawerOpen(true);
  }}
  fullWidth={false}
/>

<IDrawer
  open={drawerOpen}
  title="选择客户类型"
  onClose={() => setDrawerOpen(false)}
  footer={
    <>
      <IButton variant="outline" onClick={() => setDrawerOpen(false)}>取消</IButton>
      <IButton onClick={() => { setValue(tempValue); setDrawerOpen(false); }}>确定</IButton>
    </>
  }
>
  {options.map(opt => (
    <ICheckbox
      key={opt.value}
      checked={tempValue.includes(String(opt.value))}
      onChange={e => {
        const v = String(opt.value);
        setTempValue(prev =>
          e.target.checked ? [...prev, v] : prev.filter(x => x !== v)
        );
      }}
    >
      {opt.label}
    </ICheckbox>
  ))}
</IDrawer>
```

### 抽屉内使用 ISelect(type="filter")

```tsx
import { IFilterTrigger, IDrawer, ISelect, IButton } from 'investment-fe-ui';

const advisorOptions = [
  { label: 'Alice', value: 'alice' },
  { label: 'Bob', value: 'bob' },
  { label: 'Charlie', value: 'charlie' },
  { label: 'Daisy（不可选）', value: 'daisy', disabled: true },
  { label: 'Ethan', value: 'ethan' },
];

const [advisor, setAdvisor] = useState<string | undefined>(undefined);
const [drawerOpen, setDrawerOpen] = useState(false);
const [tempAdvisor, setTempAdvisor] = useState<string | undefined>(undefined);

const advisorLabel =
  advisorOptions.find(opt => String(opt.value) === String(advisor))?.label ??
  advisor;

<IButton
  variant="outline"
  onClick={() => {
    setTempAdvisor(advisor);
    setDrawerOpen(true);
  }}
>
  打开客户经理抽屉
</IButton>

{!!advisor && (
  <IFilterTrigger
    labelName="客户经理"
    keyName="advisor"
    value={advisorLabel ? [advisorLabel] : []}
    onChange={() => setAdvisor(undefined)}
    onClickTrigger={() => {
      setTempAdvisor(advisor);
      setDrawerOpen(true);
    }}
    fullWidth={false}
  />
)}

<IDrawer
  open={drawerOpen}
  title="选择客户经理"
  onClose={() => {
    setAdvisor(tempAdvisor);
    setDrawerOpen(false);
  }}
  footer={
    <>
      <IButton
        variant="outline"
        onClick={() => {
          setTempAdvisor(advisor);
          setDrawerOpen(false);
        }}
      >
        取消
      </IButton>
      <IButton
        onClick={() => {
          setAdvisor(tempAdvisor);
          setDrawerOpen(false);
        }}
      >
        确定
      </IButton>
    </>
  }
>
  <div style={{ padding: 16 }}>
    <ISelect
      type="filter"
      title="客户经理"
      placeholder="搜索/选择客户经理"
      options={advisorOptions}
      value={tempAdvisor}
      onChange={v => setTempAdvisor(v as string)}
      allowClear
    />
  </div>
</IDrawer>
```

### 受控模式

```tsx
const [selected, setSelected] = useState<string[]>(['1', '3']);
const statusOptions = [
  { label: '启用', value: '1' },
  { label: '禁用', value: '0' },
  { label: '待审核', value: '2' },
];
const statusMap = new Map(statusOptions.map(opt => [String(opt.value), opt.label]));

<IFilterTrigger
  labelName="状态"
  keyName="status"
  value={selected.map(v => statusMap.get(v) ?? v)}
  onChange={() => setSelected([])}
  onClickTrigger={() => openSelectDrawer()}
/>
```

### 自适应宽度

```tsx
// fullWidth={true}（默认）：占满父容器宽度
<IFilterTrigger labelName="筛选" keyName="filter" value={['选项 A', '选项 B']} fullWidth />

// fullWidth={false}：根据内容自适应宽度
<IFilterTrigger labelName="筛选" keyName="filter" value={['选项 A', '选项 B']} fullWidth={false} />
```

## API

### IFilterTriggerProps

| 属性           | 说明                                   | 类型                                                                 | 默认值  |
| -------------- | -------------------------------------- | -------------------------------------------------------------------- | ------- |
| labelName      | 触发器上展示的标签名                   | `string`                                                             | -       |
| keyName?       | 唯一标识，onChange 回调时带回          | `string`                                                             | -       |
| value          | 仅用于展示的已选文案列表               | `string[]`                                                           | -       |
| onChange       | 清空时触发，回传 `{ keyName, value }`  | `(params: { keyName?: string; value: string[] }) => void`            | -       |
| onClickTrigger | 点击触发器时回调，用于打开选择弹层     | `(e: React.MouseEvent<HTMLDivElement>) => void`                      | -       |
| fullWidth      | 是否占满父容器宽度                     | `boolean`                                                            | `true`  |
| className      | 自定义类名                             | `string`                                                             | -       |
| style          | 自定义样式                             | `React.CSSProperties`                                                | -       |

## 设计规范

### 交互行为

- **点击触发器**：触发 `onClickTrigger`，由父组件打开 Drawer/Popover 等选择 UI
- **清空操作**：有选中值时显示关闭图标，点击可清空所有选中项并触发 `onChange`
- **有选中**：显示标签 + 已选文案列表（逗号分隔）+ 关闭图标；无选中时通常由父组件隐藏本组件
- **显示规则**：最多展示 3 个选中项的 label，超出部分显示为 `+N`

### 样式特点

- 圆角边框（16px），高度 34px
- 悬停时边框和文字变为主题色
- 选中时标签文字为中性色，已选值为主色

### 尺寸

- 高度：34px
- 内边距：8px 12px
- 圆角：16px（`--radius-xl`）

### 颜色变量

- `--schemes-primary-primary`：主色（悬停、选中态）
- `--schemes-background-on-background`：文字色
- `--schemes-neutral-neutral-6`：有值时的标签色
- `--schemes-outlines-outline-variant`：边框色
- `--schemes-state-layers-primary-8`：悬停背景
