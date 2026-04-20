import React from 'react';
import { Space } from 'antd';

import IColorPicker from './index';

const IColorPickerExamples: React.FC = () => {
  const [colorHex, setColorHex] = React.useState<string>('#1677ff');
  const [cssText, setCssText] = React.useState<string>('');

  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>IColorPicker 示例</h2>

      {/* Single Color */}
      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>单色（默认用法）</h3>
        <Space direction="vertical" size={12}>
          <IColorPicker
            defaultValue="#1677ff"
            format="hex"
            showText
            allowClear
          />
          <IColorPicker
            format="hex"
            presets={[
              { label: '蓝色系', colors: ['#1677ff', '#40a9ff', '#69c0ff'] },
              { label: '绿色系', colors: ['#52c41a', '#73d13d', '#a0d911'] },
            ]}
            showText
          />
        </Space>
      </div>

      {/* Controlled */}
      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>受控（展示选中后的 CSS）</h3>
        <Space direction="vertical" size={12}>
          <IColorPicker
            value={colorHex}
            format="hex"
            showText
            allowClear
            onChange={(value, css) => {
              // antd 的 ColorPicker 在不同模式/格式下可能返回 string 或 AggregationColor
              const nextHex =
                typeof value === 'string'
                  ? value
                  : ((value as any)?.toHexString?.() ?? colorHex);
              setColorHex(nextHex);
              setCssText(css);
            }}
            onClear={() => {
              setColorHex('');
              setCssText('');
            }}
          />

          <div style={{ fontSize: 12, color: '#666', lineHeight: '20px' }}>
            <div>
              当前 HEX：
              <code style={{ color: '#131313' }}>{colorHex || '—'}</code>
            </div>
            <div>
              当前 CSS：
              <code style={{ color: '#131313' }}>{cssText || '—'}</code>
            </div>
          </div>
        </Space>
      </div>

      {/* Gradient */}
      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>渐变模式</h3>
        <Space direction="vertical" size={12}>
          <IColorPicker
            mode="gradient"
            defaultValue={[
              { color: '#1677ff', percent: 0.6 },
              { color: '#52c41a', percent: 0.4 },
            ]}
            showText
          />
          <IColorPicker
            mode="gradient"
            allowClear
            showText
            presets={[
              {
                label: '自定义预设',
                colors: ['#1677ff', '#faad14', '#52c41a'],
              },
            ]}
          />
        </Space>
      </div>

      {/* Disabled */}
      <div
        style={{
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>禁用</h3>
        <Space direction="vertical" size={12}>
          <IColorPicker disabled defaultValue="#1677ff" showText />
        </Space>
      </div>
    </div>
  );
};

export default IColorPickerExamples;
