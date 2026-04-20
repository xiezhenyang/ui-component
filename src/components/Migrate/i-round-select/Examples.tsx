import React, { useState } from 'react';
import IRoundSelect from './index';

/**
 * IRoundSelect 组件示例
 */
const IRoundSelectExamples: React.FC = () => {
  const [multipleValue, setMultipleValue] = useState<string[]>(['1', '3']);
  const [singleValue, setSingleValue] = useState<string[]>([]);
  const [filterValue, setFilterValue] = useState<string[]>([]);

  const options = [
    { label: '全部客户', value: '1' },
    { label: 'VIP 客户', value: '2' },
    { label: '普通客户', value: '3' },
    { label: '潜在客户', value: '4' },
    { label: '流失客户', value: '5' },
  ];

  const statusOptions = [
    { label: '待处理', value: 'pending' },
    { label: '进行中', value: 'processing' },
    { label: '已完成', value: 'completed' },
    { label: '已取消', value: 'cancelled' },
  ];

  const tagOptions = [
    { label: '重要', value: 'important' },
    { label: '紧急', value: 'urgent' },
    { label: '待办', value: 'todo' },
    { label: '已读', value: 'read' },
    { label: '未读', value: 'unread' },
    { label: '归档', value: 'archived' },
    { label: '草稿', value: 'draft' },
    { label: '发布', value: 'published' },
    { label: '重要', value: 'important' },
    { label: '紧急', value: 'urgent' },
    { label: '待办', value: 'todo' },
    { label: '已读', value: 'read' },
    { label: '未读', value: 'unread' },
    { label: '归档', value: 'archived' },
    { label: '草稿', value: 'draft' },
    { label: '发布', value: 'published' },
  ];

  const booleanOptions = [
    { label: '是', value: true },
    { label: '否', value: false },
  ];

  return (
    <div style={{ padding: 40, minHeight: '100vh' }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>IRoundSelect 示例</h2>

      {/* 多选模式 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>多选模式 (Multiple)</h3>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <IRoundSelect
            labelName="客户类型"
            keyName="customerType"
            options={options}
            mode="multiple"
            value={multipleValue}
            onChange={({ keyName, value }) => {
              console.log('多选变化:', keyName, value);
              setMultipleValue(value);
            }}
          />
          <div style={{ padding: '8px 16px', background: '#fff', borderRadius: 8, fontSize: 12 }}>
            已选中: {multipleValue.length > 0 ? multipleValue.join(', ') : '无'}
          </div>
        </div>
      </div>

      {/* 单选模式 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>单选模式 (Single)</h3>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <IRoundSelect
            labelName="状态"
            keyName="status"
            options={statusOptions}
            mode="single"
            value={singleValue}
            onChange={({ keyName, value }) => {
              console.log('单选变化:', keyName, value);
              setSingleValue(value);
            }}
          />
          <div style={{ padding: '8px 16px', background: '#fff', borderRadius: 8, fontSize: 12 }}>
            已选中: {singleValue.length > 0 ? singleValue[0] : '无'}
          </div>
        </div>
      </div>

      {/* 长列表滚动 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>长列表滚动</h3>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <IRoundSelect
            labelName="标签"
            keyName="tags"
            options={tagOptions}
            mode="multiple"
            value={filterValue}
            onChange={({ keyName, value }) => {
              console.log('标签变化:', keyName, value);
              setFilterValue(value);
            }}
          />
          <div style={{ padding: '8px 16px', background: '#fff', borderRadius: 8, fontSize: 12 }}>
            已选中: {filterValue.length > 0 ? filterValue.join(', ') : '无'}
          </div>
        </div>
      </div>

      {/* 布尔值选项 */}
      <div style={{ marginBottom: 32, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>布尔值选项</h3>
        <IRoundSelect
          labelName="是否启用"
          keyName="enabled"
          options={booleanOptions}
          mode="single"
          onChange={({ keyName, value }) => {
            console.log('布尔值变化:', keyName, value);
          }}
        />
      </div>

      {/* 组合使用 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>组合使用 - 筛选条件</h3>
        <div
          style={{
            display: 'flex',
            gap: 12,
            flexWrap: 'wrap',
            padding: 20,
            background: '#fff',
            borderRadius: 12,
          }}>
          <IRoundSelect
            labelName="客户类型"
            keyName="type"
            options={options}
            mode="multiple"
            onChange={({ keyName, value }) => {
              console.log('筛选:', keyName, value);
            }}
          />
          <IRoundSelect
            labelName="状态"
            keyName="status"
            options={statusOptions}
            mode="single"
            onChange={({ keyName, value }) => {
              console.log('筛选:', keyName, value);
            }}
          />
          <IRoundSelect
            labelName="标签"
            keyName="tags"
            options={tagOptions.slice(0, 4)}
            mode="multiple"
            onChange={({ keyName, value }) => {
              console.log('筛选:', keyName, value);
            }}
          />
        </div>
      </div>

      {/* 状态展示 */}
      <div>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>不同状态</h3>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          <IRoundSelect
            labelName="未选中"
            keyName="empty"
            options={options}
            mode="multiple"
          />
          <IRoundSelect
            labelName="已选中 1 项"
            keyName="one"
            options={options}
            mode="multiple"
            value={['1']}
          />
          <IRoundSelect
            labelName="已选中 3 项"
            keyName="three"
            options={options}
            mode="multiple"
            value={['1', '2', '3']}
          />
          <IRoundSelect
            labelName="超过 3 项"
            keyName="many"
            options={tagOptions}
            mode="multiple"
            value={['important', 'urgent', 'todo', 'read', 'unread']}
          />
        </div>
      </div>
    </div>
  );
};

export default IRoundSelectExamples;
