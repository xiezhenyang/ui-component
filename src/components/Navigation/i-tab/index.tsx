import React from 'react';
import CapsuleTab from './capsule-tab';
import CardTab from './card-tab';
import LineTab from './line-tab';
import SmallCapsuleTab from './small-capsule-tab';

// 从各个组件导入并重新导出 Props 类型
export type { CapsuleTabProps } from './capsule-tab';
export type { CardTabProps } from './card-tab';
export type { LineTabProps } from './line-tab';
export type { SmallCapsuleTabProps } from './small-capsule-tab';

// 从组件导入的类型
import type { CapsuleTabProps as CapsuleTabPropsImport } from './capsule-tab';
import type { CardTabProps as CardTabPropsImport } from './card-tab';
import type { LineTabProps as LineTabPropsImport } from './line-tab';
import type { SmallCapsuleTabProps as SmallCapsuleTabPropsImport } from './small-capsule-tab';

// Tab 类型枚举
export type ITabType = 'capsule' | 'card' | 'line' | 'small-capsule';

// 根据不同 type 定义对应的 Props 联合类型
export type ITabProps =
  | ({ tabType: 'capsule' } & CapsuleTabPropsImport)
  | ({ tabType: 'card' } & CardTabPropsImport)
  | ({ tabType: 'line' } & LineTabPropsImport)
  | ({ tabType: 'small-capsule' } & SmallCapsuleTabPropsImport);

// 统一的 ITab 组件
const ITab: React.FC<ITabProps> = props => {
  switch (props.tabType) {
    case 'capsule': {
      const { tabType, ...capsuleProps } = props;
      return <CapsuleTab {...capsuleProps} />;
    }
    case 'card': {
      const { tabType, ...cardProps } = props;
      return <CardTab {...cardProps} />;
    }
    case 'line': {
      const { tabType, ...lineProps } = props;
      return <LineTab {...lineProps} />;
    }
    case 'small-capsule': {
      const { tabType, ...smallCapsuleProps } = props;
      return <SmallCapsuleTab {...smallCapsuleProps} />;
    }
    default:
      return null;
  }
};

// 导出各个 Tab 组件
export { CapsuleTab, CardTab, LineTab, SmallCapsuleTab };

// 导出统一的 ITab 组件
export default ITab;
