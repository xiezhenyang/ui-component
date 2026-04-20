import React from 'react';
import { Space } from 'antd';
import IButton from '@/components/Navigation/i-button';
import IPopover from './index';

/**
 * IPopover 组件示例
 */
const IPopoverExamples: React.FC = () => {
  return (
    <div style={{ padding: 40, minHeight: '100vh' }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>IPopover 示例</h2>

      {/* 基础用法 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>基础用法</h3>
        <Space>
          <IPopover
            title="Card Title"
            content={
              <div>Card Content</div>
            }
            footer={<div>07 Nov 2025, 0:00 AM</div>}
          >
            <IButton>Hover me</IButton>
          </IPopover>
        </Space>
      </div>

      {/* 不同触发方式 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>触发方式 (Trigger)</h3>
        <Space>
          <IPopover
            title="Hover触发"
            content={<div className="popover-content">鼠标悬停触发</div>}
            trigger="hover"
          >
            <IButton>Hover</IButton>
          </IPopover>
          <IPopover
            title="Click触发"
            content={<div className="popover-content">点击触发</div>}
            trigger="click"
          >
            <IButton>Click</IButton>
          </IPopover>
          <IPopover
            title="Focus触发"
            content={<div className="popover-content">聚焦触发</div>}
            trigger="focus"
          >
            <IButton>Focus</IButton>
          </IPopover>
        </Space>
      </div>

      {/* 不同位置 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>位置 (Placement)</h3>
        <Space wrap style={{ gap: 16 }}>
          <IPopover
            title="Top"
            content={<div className="popover-content">Content on top</div>}
            placement="top"
          >
            <IButton>Top</IButton>
          </IPopover>
          <IPopover
            title="Bottom"
            content={<div className="popover-content">Content on bottom</div>}
            placement="bottom"
          >
            <IButton>Bottom</IButton>
          </IPopover>
          <IPopover
            title="Left"
            content={<div className="popover-content">Content on left</div>}
            placement="left"
          >
            <IButton>Left</IButton>
          </IPopover>
          <IPopover
            title="Right"
            content={<div className="popover-content">Content on right</div>}
            placement="right"
          >
            <IButton>Right</IButton>
          </IPopover>
        </Space>
      </div>

      {/* 无标题 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>无标题</h3>
        <Space>
          <IPopover
            content={
              <div>
                <div className="popover-content">只有内容，没有标题</div>
                <div className="popover-date">07 Nov 2025, 0:00 AM</div>
              </div>
            }
          >
            <IButton>No Title</IButton>
          </IPopover>
        </Space>
      </div>
    </div>
  );
};

export default IPopoverExamples;
