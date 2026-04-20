import React from 'react';
import IEmpty from './index';

/**
 * IEmpty 组件示例
 */
const Examples: React.FC = () => {
  const sectionStyle: React.CSSProperties = {
    marginBottom: 40,
  };

  const titleStyle: React.CSSProperties = {
    marginBottom: 12,
    fontSize: 16,
    fontWeight: 500,
    color: '#1f1f1f',
  };

  const descStyle: React.CSSProperties = {
    marginBottom: 16,
    color: '#666',
    fontSize: 14,
  };

  const demoBoxStyle: React.CSSProperties = {
    border: '1px solid #f0f0f0',
    borderRadius: 8,
    padding: 24,
    backgroundColor: '#fff',
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={sectionStyle}>
        <h3 style={titleStyle}>基础用法</h3>
        <p style={descStyle}>默认的空状态展示。</p>
        <div style={demoBoxStyle}>
          <IEmpty />
        </div>
      </div>

      <div style={sectionStyle}>
        <h3 style={titleStyle}>自定义提示文案</h3>
        <p style={descStyle}>通过 title 属性自定义提示文案。</p>
        <div style={demoBoxStyle}>
          <IEmpty title="暂无数据，请稍后再试" />
        </div>
      </div>

      <div style={sectionStyle}>
        <h3 style={titleStyle}>自定义样式</h3>
        <p style={descStyle}>通过 style 或 className 自定义样式。</p>
        <div style={demoBoxStyle}>
          <IEmpty
            title="自定义背景色"
            style={{
              backgroundColor: '#fafafa',
              padding: 20,
              borderRadius: 8,
            }}
          />
        </div>
      </div>

      <div style={sectionStyle}>
        <h3 style={titleStyle}>自定义图片</h3>
        <p style={descStyle}>通过 src 属性自定义显示的图片。</p>
        <div style={demoBoxStyle}>
          <IEmpty
            title="自定义图片"
            src="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
          />
        </div>
      </div>
    </div>
  );
};

export default Examples;
