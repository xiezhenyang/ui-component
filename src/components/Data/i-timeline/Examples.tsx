import React from 'react';

import { IIcon } from '@/components/General';
import ITimeline from './index';

const basicItems = [
  {
    children: 'Create account',
  },
  {
    children: 'Verify identity',
  },
  {
    children: 'Start investing',
  },
];

const detailedItems = [
  {
    children: (
      <div>
        <div style={{ fontWeight: 600 }}>Order submitted</div>
        <div style={{ color: '#666', fontSize: 12 }}>2026-03-18 09:30</div>
      </div>
    ),
  },
  {
    children: (
      <div>
        <div style={{ fontWeight: 600 }}>Compliance review</div>
        <div style={{ color: '#666', fontSize: 12 }}>
          Additional documents are required
        </div>
      </div>
    ),
  },
  {
    children: (
      <div>
        <div style={{ fontWeight: 600 }}>Approved</div>
        <div style={{ color: '#666', fontSize: 12 }}>Ready to trade</div>
      </div>
    ),
  },
];

const customItems = [
  {
    color: 'green',
    children: 'Deposit completed',
  },
  {
    color: 'blue',
    children: 'Funds are being transferred',
  },
  {
    color: 'red',
    children: 'Transfer failed',
  },
];

const pendingItems = [
  {
    dot: <IIcon name="check-circle-fill" style={{ color: '#22c55e' }} />,
    children: 'Application created',
  },
  {
    dot: <IIcon name="loading" style={{ color: '#1677ff' }} />,
    children: 'Processing',
  },
  {
    dot: <IIcon name="hourglass-regular" style={{ color: '#999' }} />,
    children: 'Waiting for confirmation',
  },
];

const titleStyle: React.CSSProperties = {
  marginBottom: 8,
  fontSize: 16,
  fontWeight: 600,
};

const descriptionStyle: React.CSSProperties = {
  marginBottom: 12,
  fontSize: 13,
  color: '#666',
};

const sectionStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
};

const Examples = () => {
  return (
    <div
      style={{
        padding: 40,
        display: 'flex',
        flexDirection: 'column',
        gap: 28,
      }}>
      <div style={sectionStyle}>
        <div>
          <div style={titleStyle}>基础时间线</div>
          <div style={descriptionStyle}>最简单的纵向时间线展示。</div>
        </div>
        <ITimeline items={basicItems} />
      </div>

      <div style={sectionStyle}>
        <div>
          <div style={titleStyle}>带详细说明</div>
          <div style={descriptionStyle}>
            适合展示每个节点的时间、状态和补充信息。
          </div>
        </div>
        <ITimeline items={detailedItems} />
      </div>

      <div style={sectionStyle}>
        <div>
          <div style={titleStyle}>自定义颜色</div>
          <div style={descriptionStyle}>
            可以通过 color 区分成功、进行中和失败状态。
          </div>
        </div>
        <ITimeline items={customItems} />
      </div>

      <div style={sectionStyle}>
        <div>
          <div style={titleStyle}>自定义节点图标</div>
          <div style={descriptionStyle}>
            通过 dot 自定义每个时间节点的样式。
          </div>
        </div>
        <ITimeline items={pendingItems} />
      </div>

      <div style={sectionStyle}>
        <div>
          <div style={titleStyle}>横向时间线</div>
          <div style={descriptionStyle}>如果业务需要，也可以使用横向布局。</div>
        </div>
        <ITimeline
          mode="alternate"
          items={[
            { children: 'Submitted' },
            { children: 'Reviewed' },
            { children: 'Approved' },
            { children: 'Completed' },
          ]}
        />
      </div>
    </div>
  );
};

export default Examples;
