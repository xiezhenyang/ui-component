import React from 'react';
import { Tabs, TabsProps } from 'antd';
import './index.less';

interface CustomTabProps extends TabsProps {}

const CustomTab = (props: CustomTabProps) => {
  const { items, tabBarStyle } = props;

  return (
    <div className="tabs-container">
      <Tabs
        type="card"
        items={items}
        tabBarStyle={{ ...tabBarStyle }}
        {...props}>
        {props.children}
      </Tabs>
    </div>
  );
};

export default CustomTab;
