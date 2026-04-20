# ISort 排序组件

轻量级排序指示器组件，用于表格列头或列表中显示和切换排序状态。

## 何时使用

- 表格列需要排序功能时
- 列表需要按某个字段排序时
- 需要可视化展示当前排序状态时

## 代码演示

### 基础用法

```tsx
import { ISort } from 'investment-fe-ui';

// 非受控模式
<ISort onChange={(value) => console.log(value)} />
```

### 受控模式

```tsx
const [sortValue, setSortValue] = useState<SortValue>('default');

<ISort value={sortValue} onChange={setSortValue} />
```

### 非受控模式（设置默认值）

```tsx
// 默认显示升序状态
<ISort defaultValue="asc" onChange={(value) => console.log(value)} />

// 默认显示降序状态
<ISort defaultValue="desc" onChange={(value) => console.log(value)} />
```

### 设置排序方向

```tsx
// 从 default 首次点击为升序（默认行为）
<ISort direction="asc" onChange={handleChange} />

// 从 default 首次点击为降序
<ISort direction="desc" onChange={handleChange} />
```

### 表格场景使用

```tsx
const TableHeader = () => {
  const [ageSort, setAgeSort] = useState<SortValue>('default');
  const [salarySort, setSalarySort] = useState<SortValue>('default');

  return (
    <thead>
      <tr>
        <th>姓名</th>
        <th>
          年龄 <ISort value={ageSort} onChange={setAgeSort} />
        </th>
        <th>
          工资 <ISort value={salarySort} onChange={setSalarySort} />
        </th>
      </tr>
    </thead>
  );
};
```

### 自定义样式

```tsx
// 自定义大小和颜色
<ISort
  style={{ fontSize: 20, color: '#1890ff' }}
  onChange={handleChange}
/>

// 使用类名
<ISort className="custom-sort" onChange={handleChange} />
```

## API

### ISortProps

| 属性         | 说明                                   | 类型                              | 默认值      |
| ------------ | -------------------------------------- | --------------------------------- | ----------- |
| value        | 受控模式的值                           | `'asc' \| 'desc' \| 'default'`    | -           |
| defaultValue | 非受控模式的默认值                     | `'asc' \| 'desc' \| 'default'`    | `'default'` |
| direction    | 从 default 首次点击的排序方向          | `'asc' \| 'desc'`                 | `'asc'`     |
| onChange     | 排序状态变化时的回调                   | `(value: SortValue) => void`      | -           |
| style        | 自定义样式                             | `React.CSSProperties`             | -           |
| className    | 自定义类名                             | `string`                          | -           |

### 类型定义

```tsx
type SortValue = 'asc' | 'desc' | 'default';
type SortDirection = 'asc' | 'desc';
```

## 状态流转

组件的状态流转逻辑如下：

### direction="asc" 时（默认）

```
default → asc → desc → default → ...
```

### direction="desc" 时

```
default → desc → asc → default → ...
```

## 图标说明

| 状态    | 图标名称      | 说明       |
| ------- | ------------- | ---------- |
| default | sortDefault   | 默认状态   |
| asc     | sortAsc       | 升序状态   |
| desc    | sortDesc      | 降序状态   |

## 注意事项

1. **受控 vs 非受控**：组件同时支持受控和非受控模式，当传入 `value` 时为受控模式，否则为非受控模式
2. **onChange 必需性**：虽然 `onChange` 为可选属性，但建议始终提供以响应排序变化
3. **direction 影响**：`direction` 仅影响从 `default` 状态首次点击时的方向，后续循环固定为 `asc → desc → default`
4. **样式覆盖**：通过 `style` 传入的样式会覆盖默认的 `fontSize: 16` 和 `cursor: 'pointer'`