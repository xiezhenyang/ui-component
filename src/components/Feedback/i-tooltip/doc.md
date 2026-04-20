# ITooltip 文字提示

简单的文字提示气泡框，基于 Ant Design Tooltip 二次封装，支持多种预设主题。

## 代码演示

### 基础用法

最简单的用法，默认样式。

```tsx
import { ITooltip } from 'investment-fe-ui';
import { Button } from 'antd';

<ITooltip title="prompt text">
  <Button>Tooltip will show on mouse enter.</Button>
</ITooltip>;
```

### 多种主题

提供了 `default`、`warning`、`error` 三种主题样式。

```tsx
import { ITooltip } from 'investment-fe-ui';
import { Button, Space } from 'antd';

<Space>
  <ITooltip title="Default style">
    <Button>Default</Button>
  </ITooltip>
  <ITooltip title="Warning message" type="warning">
    <Button>Warning</Button>
  </ITooltip>
  <ITooltip title="Error message" type="error">
    <Button danger>Error</Button>
  </ITooltip>
</Space>;
```

## API

| 属性             | 说明                                       | 类型                                             | 默认值      |
| ---------------- | ------------------------------------------ | ------------------------------------------------ | ----------- |
| title            | 提示文字                                   | `ReactNode`                                      | -           |
| type             | 样式主题类型                               | `'default' \| 'warning' \| 'error'`              | `'default'` |
| placement        | 气泡框位置                                 | `TooltipPlacement`                               | `'top'`     |
| trigger          | 触发行为                                   | `'hover' \| 'focus' \| 'click' \| 'contextMenu'` | `'hover'`   |
| mouseEnterDelay  | 鼠标移入后延时多少才显示 Tooltip，单位：秒 | `number`                                         | `0.1`       |
| mouseLeaveDelay  | 鼠标移出后延时多少才隐藏 Tooltip，单位：秒 | `number`                                         | `0.1`       |
| overlayClassName | 卡片类名                                   | `string`                                         | -           |
| overlayStyle     | 卡片样式                                   | `CSSProperties`                                  | -           |

更多属性请参考
[Ant Design Tooltip](https://ant.design/components/tooltip-cn#api)。
