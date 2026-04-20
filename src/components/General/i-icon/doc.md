# IIcon 图标组件

通用 SVG 图标组件，支持所有项目内置图标，可通过 `fontSize` 和 `color` 控制尺寸和颜色。组件会自动检测图标是单色还是多色，并采用不同的颜色控制策略。

## 何时使用

- 需要展示图标时
- 需要统一管理项目图标时
- 需要图标跟随文字大小和颜色时

## 代码演示

### 基础用法

```tsx
import { IIcon } from 'investment-fe-ui';

<IIcon name="search" />
<IIcon name="close" />
<IIcon name="edit" />
```

### 自定义大小

通过 `fontSize` 控制图标大小：

```tsx
<IIcon name="search" style={{ fontSize: 16 }} />
<IIcon name="search" style={{ fontSize: 24 }} />
<IIcon name="search" style={{ fontSize: 32 }} />
```

### 自定义颜色（单色图标）

单色图标传入 `style.color` 或 `className` 均可控制颜色：

```tsx
<IIcon name="check" style={{ color: '#52c41a' }} />
<IIcon name="close" style={{ color: '#ff4d4f' }} />
<IIcon name="warning" style={{ color: '#faad14' }} />

{/* 通过 className 动态控色 */}
<IIcon name="edit" className={isActive ? styles.active : styles.default} />
```

### 多色图标

多色图标（如国旗、品牌图形）默认保留 SVG 内建多色，`className` 只用于修改大小等非颜色样式：

```tsx
{/* 只改大小，保留多色 */}
<IIcon name="flag-china" style={{ fontSize: 24 }} />
<IIcon name="flag-china" className={styles.large} />

{/* 强制替换为 currentColor（谨慎使用，会丢失多色效果） */}
<IIcon name="flag-china" forceCurrentColor style={{ color: 'gray' }} />
```

### 带点击事件

```tsx
<IIcon
  name="edit"
  style={{ fontSize: 20, cursor: 'pointer' }}
  onClick={() => console.log('clicked')}
/>
```

### 无障碍支持

```tsx
// 有意义的图标，添加 aria-label
<IIcon name="search" aria-label="搜索" />

// 装饰性图标，自动隐藏
<IIcon name="arrowRight" />
```

## API

### IIconProps

| 属性               | 说明                                                                                                                                  | 类型                                             | 默认值                     |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | -------------------------- |
| name               | 图标名称（驼峰命名）                                                                                                                  | `IconName \| string`                             | -                          |
| style              | 样式对象                                                                                                                              | `React.CSSProperties`                            | -                          |
| className          | 自定义类名                                                                                                                            | `string`                                         | -                          |
| forceCurrentColor  | 强制将多色图标的颜色替换为 `currentColor`，使其可通过 CSS `color` 控制。仅对多色图标生效，单色图标传 `className`/`style.color` 即可自动控色。 | `boolean`                                        | `false`                    |
| onClick            | 点击事件                                                                                                                              | `(e: React.MouseEvent<HTMLSpanElement>) => void` | -                          |
| aria-label         | 无障碍标签                                                                                                                            | `string`                                         | -                          |
| aria-hidden        | 是否对辅助技术隐藏                                                                                                                    | `boolean`                                        | `true`（无 aria-label 时） |

## 可用图标

### 导航类

- `arrowDown` - 向下箭头
- `arrowLeft` - 向左箭头
- `arrowRight` - 向右箭头
- `arrowRightTop` - 右上箭头
- `arrowDownSelect` - 下拉箭头
- `back` - 返回

### 操作类

- `add` - 添加
- `close` - 关闭
- `check` - 勾选
- `checkCircle` - 圆形勾选
- `create` - 创建
- `delete` - 删除
- `download` - 下载
- `upload` - 上传
- `edit` - 编辑
- `editSolid` - 实心编辑
- `filter` - 过滤
- `more` - 更多
- `plus` - 加号
- `search` - 搜索
- `send` - 发送
- `switch` - 切换

### 状态类

- `infoCircle` - 信息
- `warning` - 警告
- `warnIcon` - 警告图标
- `spinnerCircle` - 加载

### 业务类

- `calendar` - 日历
- `cardTransfer` - 卡片转账
- `convert` - 转换
- `courseUp` - 趋势向上
- `deposit` - 存款
- `dollar` - 美元
- `rebalance` - 再平衡
- `user` - 用户
- `userGroup` - 用户组

### 其他

- `attachment` - 附件
- `australia` - 澳大利亚
- `layersList` - 图层列表
- `unitedStates` - 美国
- `eyeSolid` - 眼睛
- `require` - 必填
- `shareIcon` - 分享

## 添加新图标

1. 将 SVG 文件放入 `src/assets/svgs/` 目录
2. 文件名使用 kebab-case（如 `arrow-down.svg`）
3. 运行 `npm run build:icons` 生成图标对象
4. 使用驼峰命名调用（如 `arrowDown`）

## 设计规范

### 尺寸

| 场景       | 推荐 fontSize |
| ---------- | ------------- |
| 小型按钮内 | 14px          |
| 常规按钮内 | 16px          |
| 大型按钮内 | 20px          |
| 标题装饰   | 24px          |
| 大型展示   | 32px+         |

### 颜色

- **单色图标**：传入 `className` 或 `style.color` 时，SVG 内部的 fill/stroke 自动替换为 `currentColor`，颜色跟随 CSS `color` 属性
- **多色图标**：默认保留 SVG 内建多色，`className` 仅用于大小等非颜色样式；如需强制覆盖颜色，传 `forceCurrentColor`
- `fill="none"` / `stroke="none"` 始终不被替换
