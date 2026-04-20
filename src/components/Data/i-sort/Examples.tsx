import React, { useState } from 'react';
import ISort, { SortValue } from './index';

/**
 * ISort 组件示例
 */
const Examples: React.FC = () => {
  const [controlledValue, setControlledValue] = useState<SortValue>('asc');
  const [uncontrolledValue, setUncontrolledValue] = useState<SortValue>('desc');

  return (
    <div style={{ padding: 40, background: '#F9F9F9' }}>
      <h2 style={{ marginBottom: 24 }}>ISort 排序组件示例</h2>

      {/* 基础用法 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16 }}>基础用法</h3>
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <ISort onChange={val => console.log('排序状态:', val)} />
          <span style={{ color: '#666', fontSize: 14 }}>点击切换排序状态</span>
        </div>
      </div>

      {/* 受控模式 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16 }}>受控模式</h3>
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <ISort value={controlledValue} onChange={setControlledValue} />
          <div style={{ color: '#666', fontSize: 14 }}>
            当前状态: <strong>{controlledValue}</strong>
          </div>
          <button
            onClick={() => setControlledValue('default')}
            style={{
              padding: '4px 12px',
              border: '1px solid #d9d9d9',
              borderRadius: 4,
              cursor: 'pointer',
              background: '#fff',
            }}>
            重置
          </button>
        </div>
      </div>

      {/* 非受控模式 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16 }}>非受控模式</h3>
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <ISort
            defaultValue="desc"
            onChange={val => setUncontrolledValue(val)}
          />
          <div style={{ color: '#666', fontSize: 14 }}>
            当前状态: <strong>{uncontrolledValue}</strong>
          </div>
          <span style={{ color: '#999', fontSize: 12 }}>(默认值: desc)</span>
        </div>
      </div>

      {/* direction 属性 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16 }}>设置初始排序方向</h3>
        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <ISort
                direction="asc"
                onChange={val => console.log('asc:', val)}
              />
              <span style={{ color: '#666', fontSize: 14 }}>
                direction="asc" (先升序)
              </span>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <ISort
                direction="desc"
                onChange={val => console.log('desc:', val)}
              />
              <span style={{ color: '#666', fontSize: 14 }}>
                direction="desc" (先降序)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 自定义样式 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16 }}>自定义样式</h3>
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <ISort
            style={{ fontSize: 20, color: '#1890ff' }}
            onChange={val => console.log('自定义样式:', val)}
          />
          <ISort
            style={{ fontSize: 24, color: '#52c41a' }}
            onChange={val => console.log('自定义样式:', val)}
          />
          <ISort
            className="custom-sort"
            style={{ fontSize: 28, color: '#ff4d4f' }}
            onChange={val => console.log('自定义样式:', val)}
          />
        </div>
      </div>
    </div>
  );
};

export default Examples;
