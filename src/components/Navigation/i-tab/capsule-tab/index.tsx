import styles from './index.module.less';
import { useEffect, useRef, useState } from 'react';

export type Options = {
  label: string;
  value: string;
  disabled?: boolean;
}[];

export type CapsuleTabProps = {
  baseTabsItemStyle?: React.CSSProperties;
  baseTabsBoxStyle?: React.CSSProperties;
  tabsOptions: Options;
  handleTab?: (value: string) => void;
  /** 受控场景下传入的激活 tab */
  activeTabValue?: string;
  /** 选中的tab的字体权重 默认600 */
  activeTabFontWeight?: string;
  /** tabItem 之间的右间隔 最后一项无右间隔 */
  tabItemRightMargin?: string;
};

const CapsuleTab: React.FC<CapsuleTabProps> = ({
  baseTabsItemStyle,
  baseTabsBoxStyle,
  tabsOptions,
  handleTab,
  activeTabValue,
  activeTabFontWeight = '600',
  tabItemRightMargin,
}) => {
  const baseTabsItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [internalActiveTab, setInternalActiveTab] = useState(
    tabsOptions.length > 0 ? tabsOptions[0].value : '',
  );
  const [sliderStyle, setSliderStyle] = useState({ left: 0, width: 0 });

  const resolvedActiveTab = activeTabValue ?? internalActiveTab;
  const activeTabIndexRaw = tabsOptions.findIndex(
    option => option.value === resolvedActiveTab,
  );
  const activeTabIndex = activeTabIndexRaw === -1 ? 0 : activeTabIndexRaw;

  const isFirstTab = activeTabIndex === 0;
  const isLastTab =
    tabsOptions.length > 0 ? activeTabIndex === tabsOptions.length - 1 : false;

  // 设置tab ref
  const setItemRef = (index: number) => (element: HTMLDivElement | null) => {
    baseTabsItemRefs.current[index] = element;
  };

  // 点击tab
  const handleTabClick = (value: string, disabled?: boolean) => {
    if (disabled) return;
    if (activeTabValue === undefined) {
      setInternalActiveTab(value);
    }
    handleTab?.(value);
  };

  // 受控模式下同步外部传入的 activeTabValue
  useEffect(() => {
    if (activeTabValue !== undefined) {
      setInternalActiveTab(activeTabValue);
    }
  }, [activeTabValue]);

  // tabsOptions 变化时确保内部状态始终指向有效 tab
  useEffect(() => {
    if (tabsOptions.length === 0) {
      setInternalActiveTab('');
      return;
    }

    const hasActive = tabsOptions.some(
      option => option.value === resolvedActiveTab,
    );
    if (!hasActive && activeTabValue === undefined) {
      setInternalActiveTab(tabsOptions[0].value);
    }
  }, [tabsOptions, resolvedActiveTab, activeTabValue]);

  // 更新 slider 位置
  useEffect(() => {
    const activeTabElement = baseTabsItemRefs.current[activeTabIndex];
    if (activeTabElement) {
      setSliderStyle({
        left: activeTabElement.offsetLeft,
        width: activeTabElement.offsetWidth,
      });
    }
  }, [activeTabIndex, tabsOptions]);

  if (tabsOptions.length === 0) return null;

  return (
    <div className={styles.baseTabsBox} style={baseTabsBoxStyle}>
      {tabsOptions.length > 0 &&
        tabsOptions.map((option, index) => (
          <div
            ref={setItemRef(index)}
            key={option.value}
            className={`${styles.baseTabsItem} ${option.disabled ? styles.disabled : ''} ${index === activeTabIndex ? styles.active : ''}`}
            style={{
              fontWeight:
                index === activeTabIndex ? activeTabFontWeight : undefined,
              cursor: option.disabled ? 'not-allowed' : 'pointer',
              marginRight:
                index === tabsOptions.length - 1 ? '0' : tabItemRightMargin,
              ...baseTabsItemStyle,
            }}
            onClick={() => handleTabClick(option.value, option.disabled)}>
            <span data-label={option.label}>{option.label}</span>
          </div>
        ))}

      {tabsOptions.length > 0 && (
        <div
          className={styles.sliderIndicator}
          style={{
            left: `${sliderStyle.left}px`,
            width: `${sliderStyle.width}px`,
            borderLeft: isFirstTab ? 'none' : undefined,
            borderRight: isLastTab ? 'none' : undefined,
          }}
        />
      )}
    </div>
  );
};

export default CapsuleTab;
