import React, { useState } from 'react';
import ITab, { CapsuleTab, CardTab, LineTab, SmallCapsuleTab } from './index';
import styles from './index.module.less';

const Examples: React.FC = () => {
  const [activeTab1, setActiveTab1] = useState('1');
  const [activeTab2, setActiveTab2] = useState('1');

  const capsuleOptions = [
    { label: 'Navigation', value: '1' },
    { label: 'Navigation', value: '2' },
    { label: 'Navigation', value: '3', disabled: true },
    { label: 'Navigation', value: '4' },
  ];

  const manyOptions = Array.from({ length: 10 }, (_, i) => ({
    label: 'Navigation',
    value: `${i + 1}`,
  }));

  const cardItems = [
    {
      key: '1',
      label: 'Navigation',
      children: <div style={{ padding: 20 }}>这是 Tab 1 的内容区域</div>,
    },
    {
      key: '2',
      label: 'Navigation',
      children: <div style={{ padding: 20 }}>这是 Tab 2 的内容区域</div>,
    },
    {
      key: '3',
      label: 'Navigation',
      disabled: true,
      children: <div style={{ padding: 20 }}>这是禁用 Tab 的内容区域</div>,
    },
  ];

  const manyCardItems = Array.from({ length: 10 }, (_, i) => ({
    key: `${i + 1}`,
    label: 'Navigation',
    children: <div style={{ padding: 20 }}>这是 Tab {i + 1} 的内容区域</div>,
  }));

  const nestedTabItems = [
    {
      key: 'tab1',
      label: 'Tab 1',
      children: (
        <div style={{ padding: 20 }}>
          <h5 style={{ marginBottom: 16 }}>Tab 1 的子 Tab</h5>
          <ITab
            tabType="line"
            defaultActiveKey="sub1"
            items={[
              {
                key: 'sub1',
                label: 'Sub Tab 1-1',
                children: (
                  <div style={{ padding: '10px 0' }}>Sub Tab 1-1 内容</div>
                ),
              },
              {
                key: 'sub2',
                label: 'Sub Tab 1-2',
                children: (
                  <div style={{ padding: '10px 0' }}>Sub Tab 1-2 内容</div>
                ),
              },
            ]}
          />
        </div>
      ),
    },
    {
      key: 'tab2',
      label: 'Tab 2',
      children: (
        <div style={{ padding: 20 }}>
          <h5 style={{ marginBottom: 16 }}>Tab 2 的子 Tab</h5>
          <ITab
            tabType="line"
            defaultActiveKey="sub3"
            items={[
              {
                key: 'sub3',
                label: 'Sub Tab 2-1',
                children: (
                  <div style={{ padding: '10px 0' }}>Sub Tab 2-1 内容</div>
                ),
              },
              {
                key: 'sub4',
                label: 'Sub Tab 2-2',
                children: (
                  <div style={{ padding: '10px 0' }}>Sub Tab 2-2 内容</div>
                ),
              },
            ]}
          />
        </div>
      ),
    },
  ];

  return (
    <div
      style={{
        padding: 40,
        display: 'flex',
        flexDirection: 'column',
        gap: 60,
      }}>
      {/* Line Tab - 下划线样式 */}
      <div>
        <h2 style={{ marginBottom: 24, fontSize: 18, fontWeight: 600 }}>
          Line Tab (下划线样式)
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div>
            <h4 style={{ marginBottom: 12, color: '#666', fontSize: 14 }}>
              基础示例
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <LineTab items={cardItems} defaultActiveKey="1" />
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: 12, color: '#666', fontSize: 14 }}>
              多项示例
            </h4>
            <LineTab items={manyCardItems} defaultActiveKey="1" />
          </div>
          <div>
            <h4 style={{ marginBottom: 12, color: '#666', fontSize: 14 }}>
              自定义字体样式（通过 className）
            </h4>
            <LineTab
              items={cardItems}
              defaultActiveKey="1"
              tabTextClassName={styles.lineTabCustomText}
            />
          </div>
        </div>
      </div>

      {/* Card Tab - 卡片样式 */}
      <div>
        <h2 style={{ marginBottom: 24, fontSize: 18, fontWeight: 600 }}>
          Card Tab (卡片样式)
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div>
            <h4 style={{ marginBottom: 12, color: '#666', fontSize: 14 }}>
              基础示例
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <CardTab items={cardItems} defaultActiveKey="1" />
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: 12, color: '#666', fontSize: 14 }}>
              多项示例
            </h4>
            <CardTab items={manyCardItems} defaultActiveKey="1" />
          </div>
          <div>
            <h4 style={{ marginBottom: 12, color: '#666', fontSize: 14 }}>
              自定义字体样式（通过 className）
            </h4>
            <CardTab
              items={cardItems}
              defaultActiveKey="1"
              tabTextClassName={styles.lineTabCustomText}
            />
          </div>
        </div>
      </div>

      {/* Capsule Tab - 胶囊样式 */}
      <div>
        <h2 style={{ marginBottom: 24, fontSize: 18, fontWeight: 600 }}>
          Capsule Tab (胶囊样式)
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div>
            <h4 style={{ marginBottom: 12, color: '#666', fontSize: 14 }}>
              基础示例
            </h4>
            <CapsuleTab
              tabsOptions={capsuleOptions}
              activeTabValue={activeTab1}
              handleTab={setActiveTab1}
              activeTabFontWeight="600"
            />
          </div>
          <div>
            <h4 style={{ marginBottom: 12, color: '#666', fontSize: 14 }}>
              多项示例
            </h4>
            <CapsuleTab tabsOptions={manyOptions} activeTabFontWeight="600" />
          </div>
        </div>
      </div>

      {/* Small Capsule Tab - 小胶囊样式 */}
      <div>
        <h2 style={{ marginBottom: 24, fontSize: 18, fontWeight: 600 }}>
          Small Capsule Tab (小胶囊样式)
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div>
            <h4 style={{ marginBottom: 12, color: '#666', fontSize: 14 }}>
              基础示例
            </h4>

            <SmallCapsuleTab
              tabsOptions={capsuleOptions}
              activeTabValue={activeTab2}
              handleTab={setActiveTab2}
              activeTabFontWeight="600"
              baseTabsItemStyle={{
                minWidth: '90px',
              }}
            />
          </div>
          <div>
            <h4 style={{ marginBottom: 12, color: '#666', fontSize: 14 }}>
              多项示例
            </h4>
            <SmallCapsuleTab
              tabsOptions={manyOptions}
              activeTabFontWeight="600"
            />
          </div>
        </div>
      </div>

      {/* 使用统一 ITab 组件示例 */}
      <div>
        <h2 style={{ marginBottom: 24, fontSize: 18, fontWeight: 600 }}>
          使用统一 ITab 组件
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div>
            <h4 style={{ marginBottom: 12, color: '#666', fontSize: 14 }}>
              Line 类型
            </h4>
            <ITab tabType="line" items={cardItems} defaultActiveKey="1" />
          </div>
          <div>
            <h4 style={{ marginBottom: 12, color: '#666', fontSize: 14 }}>
              Card 类型
            </h4>
            <ITab tabType="card" items={cardItems} defaultActiveKey="1" />
          </div>
          <div>
            <h4 style={{ marginBottom: 12, color: '#666', fontSize: 14 }}>
              Capsule 类型
            </h4>
            <ITab
              tabType="capsule"
              tabsOptions={capsuleOptions}
              activeTabValue={activeTab1}
              handleTab={setActiveTab1}
            />
          </div>
          <div>
            <h4 style={{ marginBottom: 12, color: '#666', fontSize: 14 }}>
              Small Capsule 类型
            </h4>
            <ITab
              tabType="small-capsule"
              tabsOptions={capsuleOptions}
              activeTabValue={activeTab2}
              handleTab={setActiveTab2}
            />
          </div>
          <div>
            <h4 style={{ marginBottom: 12, color: '#666', fontSize: 14 }}>
              Card 嵌套 Line 类型
            </h4>
            <ITab
              tabType="card"
              items={nestedTabItems}
              defaultActiveKey="tab1"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Examples;
