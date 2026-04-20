import React from 'react';
import { Space } from 'antd';

import IImagePreview from './index';
import testPng from './test.png';

const IImagePreviewExamples: React.FC = () => {
  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>IImagePreview 示例</h2>

      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>仅展示图片名称（点击预览）</h3>
        <Space direction="vertical" size={12}>
          <IImagePreview variant="name" name="Statement.png" src={testPng} />
          <IImagePreview
            variant="name"
            name="Quarterly_Report_2026_Q1.pdf"
            src={testPng}
            buttonProps={{ underlineColor: 'secondary' }}
          />
          <IImagePreview
            variant="name"
            name="Risk_Warning_List.xlsx"
            src={testPng}
            buttonProps={{ underlineColor: 'error' }}
          />
        </Space>
      </div>

      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>
          直接展示图片（点击预览，可自定义宽高）
        </h3>
        <Space direction="vertical" size={12}>
          <Space size={16} align="start">
            <IImagePreview
              variant="image"
              src={testPng}
              style={{ width: 116, height: 70 }}
            />
            <IImagePreview
              variant="image"
              src={testPng}
              style={{ width: 232, height: 140 }}
            />
            <IImagePreview
              variant="image"
              src={testPng}
              style={{ width: 348, height: 210 }}
            />
          </Space>
        </Space>
      </div>

      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>虚线边框容器（232x140）</h3>
        <Space direction="vertical" size={12}>
          <div
            style={{
              display: 'inline-flex',
              width: 552,
              height: 172,
              boxSizing: 'border-box',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 12,
              border:
                '1px dashed var(--schemes-outlines-outline-variant, #D9D9D9)',
              background: 'var(--schemes-background-background, #fff)',
            }}>
            <IImagePreview
              variant="image"
              src={testPng}
              style={{ width: 232, height: 140 }}
            />
          </div>
        </Space>
      </div>
    </div>
  );
};

export default IImagePreviewExamples;
