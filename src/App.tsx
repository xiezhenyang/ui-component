import React, { useState, useEffect, useMemo } from 'react';
import styles from './index.module.less';
import { Tabs } from 'antd';
import Components from './layouts/components';
import Utils from './layouts/utils';
import Hooks from './layouts/hooks';
import Styles from './layouts/styles';
import AdvisorConfigProvider from '@/providers/advisor-config-provider';
import './themes/advisor.less';
import IIcon from './components/General/i-icon';
import packageJson from '../package.json';

const items = [
  { label: '组件', key: 'components', component: <Components /> },
  { label: 'Utils', key: 'utils', component: <Utils /> },
  { label: 'Hooks', key: 'hooks', component: <Hooks /> },
  { label: '样式', key: 'styles', component: <Styles /> },
];

const App: React.FC = () => {
  // 从 CSS 变量动态读取亮色主题值
  const lightThemeCssVars = useMemo(() => {
    // 创建一个临时元素应用亮色主题类名
    const tempElement = document.createElement('div');
    tempElement.className = 'advisor light-theme';
    tempElement.style.display = 'none';
    document.body.appendChild(tempElement);

    const computedStyles = getComputedStyle(tempElement);
    const cssVars: Record<string, string> = {};

    // 遍历所有样式属性，动态提取以 -- 开头的 CSS 变量
    Array.from(computedStyles).forEach(property => {
      if (property.startsWith('--')) {
        const value = computedStyles.getPropertyValue(property).trim();
        if (value) {
          cssVars[property] = value;
        }
      }
    });

    // 清理临时元素
    document.body.removeChild(tempElement);

    return cssVars;
  }, []);

  // 从URL获取初始activeKey，如果没有则使用第一个tab
  const getInitialActiveKey = () => {
    const params = new URLSearchParams(window.location.search);
    const keyFromUrl = params.get('activeKey');
    if (keyFromUrl && items.some(item => item.key === keyFromUrl)) {
      return keyFromUrl;
    }
    return items[0].key;
  };

  const [activeKey, setActiveKey] = useState(getInitialActiveKey());

  // 处理activeKey变化，更新URL参数
  const handleActiveKeyChange = (key: string) => {
    setActiveKey(key);
    const url = new URL(window.location.href);
    url.searchParams.set('activeKey', key);
    url.searchParams.delete('name'); // 删除name参数
    window.history.pushState({}, '', url.toString());
  };

  // 初始化时设置URL参数
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (!params.has('activeKey')) {
      const url = new URL(window.location.href);
      url.searchParams.set('activeKey', activeKey);
      window.history.replaceState({}, '', url.toString());
    }
  }, []);
  console.log('lightThemeCssVars: ', lightThemeCssVars);
  return (
    <AdvisorConfigProvider>
      <div className={styles.app}>
        <div className={styles.headerBox}>
          <IIcon name={'tabs-home-active'} className={styles.icon} />
          <span className={styles.title}>
            ZERO 组件库{' '}
            <span className={styles.version}>v{packageJson.version}</span>
          </span>
          <div className={styles.tabsBox}>
            <Tabs
              className={styles.tabs}
              size="large"
              activeKey={activeKey}
              items={items}
              onChange={handleActiveKeyChange}
            />
          </div>
        </div>
        <div className={styles.mainBox}>
          {items.find(item => item.key === activeKey)?.component}
        </div>
      </div>
    </AdvisorConfigProvider>
  );
};

export default App;
