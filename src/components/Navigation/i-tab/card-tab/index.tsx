import React from 'react';
import { Tabs, TabsProps } from 'antd';
import styles from './index.module.less';
import classNames from 'classnames';

export interface CardTabProps extends TabsProps {
  /** 自定义标签文字样式（作用于所有 Tab 文本） */
  tabTextStyle?: React.CSSProperties;

  /** 自定义标签文字 className（作用于所有 Tab 文本） */
  tabTextClassName?: string;

  /** 自定义容器 className */
  containerClassName?: string;
}

const CardTab: React.FC<CardTabProps> = props => {
  const {
    items,
    tabBarStyle,
    tabTextStyle,
    tabTextClassName,
    containerClassName,
    ...rest
  } = props;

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
    <div className={classNames(styles.cardTabsContainer, containerClassName)}>
      <Tabs
        type="card"
        items={processedItems}
        tabBarStyle={{ ...tabBarStyle }}
        {...rest}>
        {props.children}
      </Tabs>
    </div>
  );
};

export default CardTab;
