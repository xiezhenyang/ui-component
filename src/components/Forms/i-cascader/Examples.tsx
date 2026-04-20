import React from 'react';
import { Space } from 'antd';
import ICascader from './index';

const cascaderOptions = [
  {
    value: 'zhejiang',
    label: '浙江省',
    children: [
      {
        value: 'hangzhou',
        label: '杭州市',
        children: [
          { value: 'xihu', label: '西湖区' },
          { value: 'yuhang', label: '余杭区' },
        ],
      },
      {
        value: 'ningbo',
        label: '宁波市',
        children: [{ value: 'jiangbei', label: '江北区' }],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: '江苏省',
    children: [
      {
        value: 'nanjing',
        label: '南京市',
        children: [
          { value: 'xuanwu', label: '玄武区' },
          { value: 'qinhuai', label: '秦淮区' },
        ],
      },
    ],
  },
];

const fieldStyle = { maxWidth: 400 };
const wideFieldStyle = { maxWidth: 480 };

/**
 * ICascader 组件示例
 */
const ICascaderExamples: React.FC = () => {
  const [singleValue, setSingleValue] = React.useState<string[] | undefined>();
  const [multiValue, setMultiValue] = React.useState<
    (string | number | null)[][] | undefined
  >();
  const [placeholderOnFocusValue, setPlaceholderOnFocusValue] = React.useState<
    string[] | undefined
  >();
  const [fixedValue, setFixedValue] = React.useState<string[] | undefined>();
  const [largeValue, setLargeValue] = React.useState<string[] | undefined>();
  const [requiredValue, setRequiredValue] = React.useState<
    string[] | undefined
  >();
  const [tooltipValue, setTooltipValue] = React.useState<
    string[] | undefined
  >();

  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>ICascader 示例</h2>

      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>基础（浮动标签 + Regular）</h3>
        <Space direction="vertical" size={16} style={{ width: '100%' }}>
          <div style={fieldStyle}>
            <ICascader
              title="所在地区"
              options={cascaderOptions}
              placeholder="请选择省 / 市 / 区"
            />
          </div>
          <div style={fieldStyle}>
            <ICascader
              title="地区"
              subTitle="（选填）"
              options={cascaderOptions}
              placeholder="请选择"
            />
          </div>
          <div style={fieldStyle}>
            <ICascader
              title="仅 title（无副标题）"
              options={cascaderOptions}
              placeholder="请选择"
            />
          </div>
        </Space>
      </div>

      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>size（Regular / Large）</h3>
        <Space direction="vertical" size={16} style={{ width: '100%' }}>
          <div style={fieldStyle}>
            <ICascader
              title="Regular（默认）"
              options={cascaderOptions}
              value={singleValue}
              placeholder="请选择"
              onChange={v => setSingleValue(v as string[])}
            />
          </div>
          <div style={fieldStyle}>
            <ICascader
              title="Large"
              size="Large"
              options={cascaderOptions}
              value={largeValue}
              placeholder="请选择"
              onChange={v => setLargeValue(v as string[])}
            />
          </div>
        </Space>
      </div>

      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>required（必填标识）</h3>
        <Space direction="vertical" size={16} style={{ width: '100%' }}>
          <div style={fieldStyle}>
            <ICascader
              title="必填项"
              required
              options={cascaderOptions}
              value={requiredValue}
              placeholder="请选择"
              onChange={v => setRequiredValue(v as string[])}
            />
          </div>
          <div style={fieldStyle}>
            <ICascader
              title="选填项（对照）"
              options={cascaderOptions}
              placeholder="请选择"
            />
          </div>
        </Space>
      </div>

      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>tooltips（标签提示）</h3>
        <Space direction="vertical" size={16} style={{ width: '100%' }}>
          <div style={fieldStyle}>
            <ICascader
              title="带提示的地区"
              tooltips="请选择完整的省/市/区三级路径"
              options={cascaderOptions}
              value={tooltipValue}
              placeholder="请选择"
              onChange={v => setTooltipValue(v as string[])}
            />
          </div>
          <div style={fieldStyle}>
            <ICascader
              title="必填 + 提示"
              required
              tooltips="该字段用于生成地址标签"
              options={cascaderOptions}
              placeholder="请选择"
            />
          </div>
        </Space>
      </div>

      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>fixed（固定浮动标签）</h3>
        <Space direction="vertical" size={16} style={{ width: '100%' }}>
          <div style={fieldStyle}>
            <ICascader
              title="fixed = true"
              fixed
              options={cascaderOptions}
              value={fixedValue}
              placeholder="请选择"
              onChange={v => setFixedValue(v as string[])}
            />
          </div>
          <div style={fieldStyle}>
            <ICascader
              title="fixed = false（默认）"
              options={cascaderOptions}
              placeholder="请选择"
            />
          </div>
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
          keepPlaceholderOnFocus（聚焦时是否保留 placeholder）
        </h3>
        <Space direction="vertical" size={16} style={{ width: '100%' }}>
          <div style={fieldStyle}>
            <ICascader
              title="默认 false（聚焦后隐藏 placeholder）"
              options={cascaderOptions}
              placeholder="点击后 placeholder 会隐藏"
            />
          </div>
          <div style={fieldStyle}>
            <ICascader
              title="true（聚焦后保留 placeholder）"
              keepPlaceholderOnFocus
              options={cascaderOptions}
              value={placeholderOnFocusValue}
              placeholder="点击后 placeholder 仍显示"
              onChange={v => setPlaceholderOnFocusValue(v as string[])}
            />
          </div>
        </Space>
      </div>

      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>可搜索（showSearch）</h3>
        <div style={fieldStyle}>
          <ICascader
            title="搜索地区"
            options={cascaderOptions}
            placeholder="输入关键字筛选"
            showSearch
          />
        </div>
      </div>

      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>多选（multiple）</h3>
        <div style={wideFieldStyle}>
          <ICascader
            title="多选地区"
            multiple
            maxTagCount="responsive"
            options={cascaderOptions}
            placeholder="可多选路径"
            value={multiValue as never}
            onChange={v => {
              setMultiValue(v as unknown as (string | number | null)[][]);
            }}
          />
        </div>
      </div>

      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>受控单选 + 可清空</h3>
        <Space direction="vertical" size={12}>
          <div style={fieldStyle}>
            <ICascader
              title="受控"
              options={cascaderOptions}
              placeholder="请选择"
              allowClear
              value={singleValue}
              onChange={v => {
                setSingleValue(v as string[]);
              }}
            />
          </div>
          <span style={{ fontSize: 12, color: '#666' }}>
            当前 value：{singleValue ? JSON.stringify(singleValue) : '（空）'}
          </span>
        </Space>
      </div>

      <div
        style={{
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>禁用</h3>
        <div style={fieldStyle}>
          <ICascader
            title="地区"
            disabled
            options={cascaderOptions}
            value={['zhejiang', 'hangzhou', 'xihu']}
          />
        </div>
      </div>
    </div>
  );
};

export default ICascaderExamples;
