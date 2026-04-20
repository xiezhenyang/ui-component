# ITable 表格组件

基于 Ant Design Table 封装的表格组件，提供统一的样式和功能扩展。

## 功能特性

- 📋 **基础表格**：支持 Ant Design Table 所有基础功能
- 📌 **固定表头**：支持表头固定，表体滚动
- 📄 **分页功能**：集成自定义分页器组件
- ✅ **行选择**：支持单选、多选功能
- 🎨 **主题定制**：自动应用项目主题样式
- 🔍 **空状态**：自定义空数据展示
- 📱 **响应式**：支持横向滚动和固定列

## 基础用法

### 简单表格

```tsx
import ITable from '@/components/General/i-table';

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',
  },
];

const data = [
  { key: '1', name: 'John', age: 32 },
  { key: '2', name: 'Jim', age: 42 },
];

<ITable columns={columns} dataSource={data} />;
```

### 固定表头

固定表头需要在外层容器设置固定高度，表格会自动填充父容器高度。

```tsx
<div style={{ height: 400 }}>
  <ITable fixedHeader columns={columns} dataSource={data} />
</div>
```

#### 自动计算高度与滚动条

开启 `fixedHeader`
后，组件会自动判断是否需要纵向滚动，并在需要时启用滚动容器高度：

- 以父容器高度为基准，扣除分页器高度，得到可用表体高度
- 计算表头高度与表体内容高度（tbody 的实际高度）
- 当表头 + 表体内容高度超过可用高度时，自动开启纵向滚动
- 监听父容器高度变化、tbody 高度变化及 DOM 结构变化，确保展开行或数据变化时及时更新

因此在树形展开、可展开行、动态增减行等场景下，也能正确判断是否需要出现滚动条。

### 带分页的表格

#### 后端分页（推荐）

适用于大数据量场景，由后端返回分页后的数据。

```tsx
const [current, setCurrent] = useState(1);
const [pageSize, setPageSize] = useState(20);
const [data, setData] = useState([]);

const handlePageChange = async (page: number, size: number) => {
  setCurrent(page);
  setPageSize(size);
  // 请求后端数据
  const response = await fetchData({ page, size });
  setData(response.data);
};

<ITable
  columns={columns}
  dataSource={data} // 当前页数据
  showPagination
  pagination={{
    current,
    pageSize,
    total: 1000, // 总数据量
    onChange: handlePageChange,
  }}
/>;
```

#### 前端分页

适用于小数据量场景，外部自行切分数据。

```tsx
const [current, setCurrent] = useState(1);
const [pageSize, setPageSize] = useState(20);
const allData = [...]; // 所有数据

// 手动切分数据
const displayData = useMemo(() => {
  const start = (current - 1) * pageSize;
  const end = start + pageSize;
  return allData.slice(start, end);
}, [allData, current, pageSize]);

<ITable
  columns={columns}
  dataSource={displayData} // 当前页数据
  showPagination
  pagination={{
    current,
    pageSize,
    total: allData.length,
    onChange: (page, size) => {
      setCurrent(page);
      setPageSize(size);
    },
  }}
/>
```

### 行选择

#### 多选

```tsx
<ITable
  columns={columns}
  dataSource={data}
  rowSelection={{
    type: 'checkbox',
    onChange: (selectedRowKeys, selectedRows) => {
      console.log('选中的 keys:', selectedRowKeys);
      console.log('选中的行:', selectedRows);
    },
  }}
/>
```

#### 单选

```tsx
<ITable
  columns={columns}
  dataSource={data}
  rowSelection={{
    type: 'radio',
    onChange: (selectedRowKeys, selectedRows) => {
      console.log('选中的 key:', selectedRowKeys[0]);
      console.log('选中的行:', selectedRows[0]);
    },
  }}
/>
```

#### 自定义选择项

```tsx
<ITable
  columns={columns}
  dataSource={data}
  rowSelection={{
    type: 'checkbox',
    selections: [
      {
        key: 'all',
        text: '全选所有',
        onSelect: changableRowKeys => {
          // 全选逻辑
        },
      },
      {
        key: 'invert',
        text: '反选',
        onSelect: changableRowKeys => {
          // 反选逻辑
        },
      },
    ],
    onChange: (selectedRowKeys, selectedRows) => {
      console.log('选中:', selectedRowKeys);
    },
  }}
/>
```

### 固定列和滚动

```tsx
<ITable columns={columns} dataSource={data} scroll={{ x: 1500, y: 400 }} />
```

### 列宽度设置

#### 部分列设置宽度，其他列自适应（推荐）

默认 `tableLayout="auto"`，为需要控制宽度的列设置
`width`，其他列会自动分配剩余空间。

```tsx
const columns = [
  {
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
    width: 80, // 设置宽度
  },
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
    // 不设置 width，自动分配剩余空间
  },
  {
    title: 'Description',
    dataIndex: 'description',
    key: 'description',
    // 不设置 width，自动分配剩余空间
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
    width: 100,
  },
  {
    title: 'Action',
    key: 'action',
    width: 120,
    fixed: 'right',
    render: () => <a>Edit</a>,
  },
];

<ITable
  columns={columns}
  dataSource={data}
  scroll={{ x: 'max-content' }} // 内容过宽时可横向滚动
/>;
```

#### 真正固定列宽（不随容器自适应）

需要同时设置 `scroll.x`
为固定值（所有列宽之和），这样表格总宽度固定，列宽才不会自适应扩展。

```tsx
const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
    width: 200,
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',
    width: 100,
  },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address',
    width: 300,
  },
];

<ITable
  columns={columns}
  dataSource={data}
  scroll={{ x: 600 }} // 固定表格总宽度 = 所有列宽之和
/>;
```

**注意**：不设置 `scroll.x` 或设置为 `'100%'` / `'max-content'`
时，表格会占满容器宽度或根据内容自适应，列宽会按比例扩展。

## API

### ITableProps

继承 Ant Design `TableProps` 的所有属性（除了
`bordered`、`size`、`pagination`），额外扩展以下属性：

| 参数           | 说明                                   | 类型                  | 默认值  |
| -------------- | -------------------------------------- | --------------------- | ------- |
| className      | 自定义类名                             | `string`              | -       |
| style          | 自定义样式                             | `React.CSSProperties` | -       |
| showPagination | 是否显示分页器                         | `boolean`             | `false` |
| pagination     | 分页配置，详见 IPagination             | `IPaginationProps`    | -       |
| fixedHeader    | 是否固定表头（需要外层容器有固定高度） | `boolean`             | `false` |
| loading        | 是否显示加载状态                       | `boolean`             | -       |

### IPaginationProps

| 参数            | 说明                     | 类型                                          | 默认值                |
| --------------- | ------------------------ | --------------------------------------------- | --------------------- |
| current         | 当前页码                 | `number`                                      | -                     |
| pageSize        | 每页显示数量             | `number`                                      | `20`                  |
| pageSizeOptions | 每页数量选项             | `number[]`                                    | `[5, 10, 20, 30, 50]` |
| total           | 总数据量                 | `number`                                      | -                     |
| mode            | 分页器模式               | `'default' \| 'simple'`                       | `'default'`           |
| onChange        | 页码或每页数量变化的回调 | `(current: number, pageSize: number) => void` | -                     |
| className       | 自定义类名               | `string`                                      | -                     |
| style           | 自定义样式               | `React.CSSProperties`                         | -                     |

## 常见问题

### 1. 固定表头不生效？

确保外层容器设置了固定高度：

```tsx
<div style={{ height: 400 }}>
  {' '}
  {/* 或使用 calc(100vh - 200px) */}
  <ITable fixedHeader columns={columns} dataSource={data} />
</div>
```

### 2. 如何实现前端分页？

外部手动切分数据即可：

```tsx
const displayData = useMemo(() => {
  const start = (current - 1) * pageSize;
  return allData.slice(start, start + pageSize);
}, [allData, current, pageSize]);
```

### 3. 如何自定义空状态？

使用 `locale` 属性：

```tsx
<ITable
  columns={columns}
  dataSource={[]}
  locale={{
    emptyText: <div>自定义空状态内容</div>,
  }}
/>
```

### 4. 列宽度如何设置？

**部分列设置宽度（推荐）**

为需要控制的列设置 `width`，其他列自动分配剩余空间：

```tsx
const columns = [
  { title: 'ID', dataIndex: 'id', width: 80 }, // 设置宽度
  { title: 'Name', dataIndex: 'name' }, // 自动分配
  { title: 'Action', key: 'action', width: 120 }, // 设置宽度
];
```

**真正固定列宽（不随容器扩展）**

如果不希望列宽随容器自适应扩展，需要设置 `scroll.x` 为固定值：

```tsx
<ITable
  columns={columns}
  dataSource={data}
  scroll={{ x: 600 }} // 固定总宽度 = 所有列宽之和
/>
```

**注意**：只设置列的 `width` 而不设置 `scroll.x`
时，表格会占满容器宽度，列宽会按比例扩展。

## 样式定制

组件会自动应用项目主题样式，包括：

- 行悬停背景色：`schemes-neutral-neutral-2`
- 行选中背景色：`--schemes-primary-primary-1`
- 行选中悬停背景色：`--schemes-primary-primary-2`

如需进一步定制，可通过 `className` 或 `style` 属性覆盖样式。

## 注意事项

1. **分页数据处理**：
   - 后端分页：`dataSource` 传入当前页数据，`pagination.total` 为总数据量
   - 前端分页：外部自行使用 `Array.slice()` 切分数据

2. **固定表头**：
   - 必须给外层容器设置固定高度
   - 表格会自动填充父容器的 100% 高度

3. **列宽度设置**：
   - 推荐做法：只给需要的列设置 `width`，其他列自动分配剩余空间
   - 真正固定列宽：设置 `scroll={{ x: 总宽度 }}`，否则列宽会随容器按比例扩展
   - 一般不需要设置 `tableLayout`，使用默认的 `auto` 即可

4. **性能优化**：
   - 大数据量场景建议使用后端分页
   - 固定列过多可能影响性能

5. **TypeScript 支持**：
   - 支持泛型，可指定数据类型：`<ITable<DataType> />`
