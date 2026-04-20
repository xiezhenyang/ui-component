import React from 'react';
import IAffix from './index';

/**
 * i-affix 组件示例
 *
 * 演示：使用 `offsetTop` 在页面滚动中实现吸顶效果。
 */
const IAffixExamples: React.FC = () => {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const items = React.useMemo(
    () => Array.from({ length: 28 }, (_, i) => i + 1),
    [],
  );

  return (
    <div style={{ padding: 24, minHeight: 1200 }}>
      <h3 style={{ marginTop: 0 }}>IAffix Examples</h3>
      <p style={{ margin: '8px 0 16px', color: '#666', fontSize: 12 }}>
        在下面的“滚动容器”内滚动，观察吸顶条贴住容器顶部。 （这里把 `offsetTop`
        调大 + 吸顶条高度固定，减少抖动风险。）
      </p>

      <div
        ref={containerRef}
        style={{
          height: 320,
          overflow: 'auto',
          border: '1px solid #eee',
          borderRadius: 8,
          background: '#fff',
        }}>
        {/* 顶部内容用于触发吸顶切换 */}
        <div style={{ height: 120 }} />

        <IAffix
          offsetTop={60}
          target={() => containerRef.current}
          style={{
            background: 'rgba(255, 255, 255, 0.98)',
            height: 44,
            boxSizing: 'border-box',
            padding: '0 12px',
            width: '100%',
            borderBottom: '1px solid #f0f0f0',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
          }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              width: '100%',
            }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>
              吸顶：offsetTop=60
            </span>
            <span style={{ fontSize: 12, color: '#888' }}>
              滚动后贴住容器顶部
            </span>
          </div>
        </IAffix>

        {items.map(i => (
          <div
            key={i}
            style={{
              padding: '10px 12px',
              borderBottom: '1px solid #f7f7f7',
              fontSize: 13,
              color: '#333',
            }}>
            内容区 {i}
          </div>
        ))}

        <div style={{ height: 220 }} />
      </div>

      <div style={{ marginTop: 16 }}>
        <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 8 }}>
          常用 Props
        </div>
        <div style={{ color: '#666', fontSize: 12, lineHeight: '20px' }}>
          <div>
            <code>offsetTop</code>：离顶部的偏移
          </div>
          <div>
            <code>offsetBottom</code>：离底部的偏移
          </div>
          <div>
            <code>target</code>：指定吸顶基于哪个滚动容器计算
          </div>
        </div>
      </div>
    </div>
  );
};

export default IAffixExamples;
