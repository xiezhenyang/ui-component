import React, { useState } from 'react';
import { Space } from 'antd';
import IInput from './index';

const IInputExamples: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const [textareaValue, setTextareaValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  return (
    <div style={{ padding: 40, minHeight: '100vh' }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>IInput 组件示例</h2>
      <div style={{ marginBottom: 24, color: '#666', maxWidth: 800 }}>
        通用输入框组件，支持 Input 和 TextArea 两种模式，带浮动标签效果。
      </div>

      <div
        style={{
          background: '#fff',
          padding: 24,
          borderRadius: 12,
          maxWidth: 600,
        }}>
        <Space direction="vertical" size={24} style={{ width: '100%' }}>
          {/* 基础用法 */}
          <IInput
            title="用户名"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            style={{ width: 300 }}
          />
          {/* 基础用法 */}
          <IInput
            title="金额"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            style={{ width: 300 }}
            suffix="元"
          />

          {/* 必填项 */}
          <IInput title="必填项" required style={{ width: 300 }} />

          {/* 带提示 */}
          <IInput
            title="带提示"
            tooltips="这是一个提示信息，鼠标悬停在图标上可以看到"
            value="有值才能看到浮动标签和提示图标"
            style={{ width: 300 }}
          />

          {/* 带 titleExtra */}
          <IInput
            title="标题"
            subTitle="(可选)"
            // titleExtra={<span style={{ color: '#999', fontSize: 12 }}>(可选)</span>}
            value="带 titleExtra 的输入框"
            onChange={() => {}}
            style={{ width: 300 }}
          />

          {/* 禁用状态 */}
          <IInput
            title="禁用状态"
            disabled
            value="禁用的值"
            onChange={() => {}}
            style={{ width: 300 }}
          />

          {/* 不同尺寸 */}
          <h4 style={{ margin: '16px 0 8px' }}>尺寸</h4>
          <Space direction="vertical" size={16}>
            <IInput
              title="Regular 尺寸"
              size="Regular"
              style={{ width: 300 }}
            />
            <IInput title="Large 尺寸" size="Large" style={{ width: 300 }} />
          </Space>

          {/* TextArea 模式 */}
          <h4 style={{ margin: '16px 0 8px' }}>TextArea 模式</h4>
          <IInput
            title="TextArea 模式"
            mode="textarea"
            // rows={}
            value={textareaValue}
            onChange={e => setTextareaValue(e.target.value)}
            style={{ width: 300 }}
          />

          {/* Password 模式 */}
          <h4 style={{ margin: '16px 0 8px' }}>Password 模式</h4>
          <IInput
            title="Password 模式"
            mode="password"
            value={passwordValue}
            onChange={e => setPasswordValue(e.target.value)}
            style={{ width: 300 }}
          />
        </Space>
      </div>
    </div>
  );
};

export default IInputExamples;
