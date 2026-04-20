import React from 'react';

import IBreadcrumb from './index';

const basicItems = [
  {
    title: 'Home',
  },
  {
    title: 'Investment',
  },
  {
    title: 'Portfolio',
  },
];

const linkItems = [
  {
    title: <a href="#/dashboard">Dashboard</a>,
  },
  {
    title: <a href="#/account">Account</a>,
  },
  {
    title: 'Profile',
  },
];

const customSeparatorItems = [
  {
    title: <a href="#/home">Home</a>,
  },
  {
    title: <a href="#/products">Products</a>,
  },
  {
    title: 'Product Detail',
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
          <div style={titleStyle}>基础面包屑</div>
          <div style={descriptionStyle}>最常见的层级导航展示方式。</div>
        </div>
        <IBreadcrumb items={basicItems} />
      </div>

      <div style={sectionStyle}>
        <div>
          <div style={titleStyle}>带链接的面包屑</div>
          <div style={descriptionStyle}>面包屑节点可以直接使用链接跳转。</div>
        </div>
        <IBreadcrumb items={linkItems} />
      </div>

      <div style={sectionStyle}>
        <div>
          <div style={titleStyle}>自定义分隔符</div>
          <div style={descriptionStyle}>
            适合按业务场景替换默认的 / 分隔样式。
          </div>
        </div>
        <IBreadcrumb items={customSeparatorItems} separator=">" />
      </div>

      <div style={sectionStyle}>
        <div>
          <div style={titleStyle}>受控当前项</div>
          <div style={descriptionStyle}>
            可以配合 items 的最后一项表示当前页面。
          </div>
        </div>
        <IBreadcrumb
          items={[
            { title: <a href="#/workspace">Workspace</a> },
            { title: <a href="#/workspace/overview">Overview</a> },
            { title: 'Current Page' },
          ]}
        />
      </div>
    </div>
  );
};

export default Examples;
