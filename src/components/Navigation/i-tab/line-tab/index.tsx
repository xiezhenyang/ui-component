import React from 'react';
import { Tabs, TabsProps } from 'antd';
import styles from './index.module.less';
import classNames from 'classnames';

export interface LineTabProps extends TabsProps {
  /** 自定义标签文字样式（作用于所有 Tab 文本） */
  tabTextStyle?: React.CSSProperties;

  /** 自定义标签文字 className（作用于所有 Tab 文本） */
  tabTextClassName?: string;

  /** 自定义容器 className */
  containerClassName?: string;
}

const LineTab: React.FC<LineTabProps> = props => {
  const { items, tabTextStyle, tabTextClassName, containerClassName, ...rest } =
    props;

  const processedItems = React.useMemo(
    () =>
      items?.map(item => ({
        ...item,
        label: (
          <span
            className={tabTextClassName}
            style={tabTextStyle}
            data-label={
              typeof item.label === 'string' ? item.label : undefined
            }>
            {item.label}
          </span>
        ),
      })),
    [items, tabTextStyle, tabTextClassName],
  );

  return (
    <div className={classNames(styles.lineTabsContainer, containerClassName)}>
      <Tabs type="line" items={processedItems} {...rest}>
        {props.children}
      </Tabs>
    </div>
  );
};

export default LineTab;
