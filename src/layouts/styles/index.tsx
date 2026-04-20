import { useState, useEffect } from 'react';
import styles from './index.module.less';
import ScrollbarClass from './scrollbar-class';

const items = [
  {
    label: '滚动条样式',
    key: 'scrollbar',
    component: <ScrollbarClass />,
  },
];

const Styles = () => {
  const getInitialName = () => {
    const params = new URLSearchParams(window.location.search);
    return params.get('name') || items[0].key;
  };

  const [currentComponentName, setCurrentComponentName] =
    useState(getInitialName());

  const handleMenuClick = (key: string) => {
    setCurrentComponentName(key);
    const url = new URL(window.location.href);
    url.searchParams.set('name', key);
    window.history.pushState({}, '', url);
  };

  useEffect(() => {
    const initialName = getInitialName();
    if (initialName !== currentComponentName) {
      setCurrentComponentName(initialName);
    }
  }, []);

  const currentComponent = items.find(
    item => item.key === currentComponentName,
  )?.component;

  return (
    <div className={styles.stylesBox}>
      <ul className={styles.menuBox}>
        {items.map(item => {
          return (
            <li
              key={item.key}
              className={`${styles.menuItem} ${currentComponentName === item.key ? styles.menuItemActive : ''}`}
              onClick={() => handleMenuClick(item.key)}>
              {item.label}
            </li>
          );
        })}
      </ul>
      <div className={styles.contentBox}>{currentComponent}</div>
    </div>
  );
};

export default Styles;
