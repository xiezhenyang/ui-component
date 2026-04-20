import type React from 'react';
import { Progress } from 'antd';
import type { ProgressProps } from 'antd';
import SemiDashboardProgress from './semi-dashboard';

export type IProgressType =
  | NonNullable<ProgressProps['type']>
  | 'semi-dashboard';

export interface IProgressProps extends Omit<ProgressProps, 'type'> {
  type?: IProgressType;
  /**
   * 通用文案字段：不同 type 可按需消费（组件内部默认渲染时使用）。
   * 例如 semi-dashboard 未传 format 时，用于替换默认的描述文案。
   */
  label?: React.ReactNode;
}

const IProgress: React.FC<IProgressProps> = props => {
  if (props.type === 'semi-dashboard') {
    const { type: _type, ...rest } = props;
    return <SemiDashboardProgress {...rest} />;
  }

  return <Progress {...(props as ProgressProps)} />;
};

export default IProgress;
