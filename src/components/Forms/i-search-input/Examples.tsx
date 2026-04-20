import React, { useState } from 'react';
import { Space } from 'antd';
import ISearchInput from './index';

const ISearchInputExamples: React.FC = () => {
  const [searchValue, setSearchValue] = useState('');
  const [debouncedValue, setDebouncedValue] = useState('');
  const [changeCount, setChangeCount] = useState(0);

  // 模拟用户场景
  const [userSearchValue, setUserSearchValue] = useState('');
  const [userChangeCount, setUserChangeCount] = useState(0);
  const onSearchChange = (val: string) => {
    setUserSearchValue(val);
    setUserChangeCount(c => c + 1);
    console.log('Search triggered:', val);
  };

  return (
    <div style={{ padding: 40, minHeight: '100vh' }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>
        ISearchInput 组件示例
      </h2>
      <div style={{ marginBottom: 24, color: '#666', maxWidth: 800 }}>
        搜索输入框组件，基于 IInput，前置搜索图标，适用于搜索场景。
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
          <h4 style={{ margin: '0 0 8px' }}>基础用法</h4>
          <ISearchInput
            placeholder="请输入搜索内容"
            value={searchValue}
            onChange={e => setSearchValue(e.target.value)}
            style={{ width: 300 }}
          />

          {/* 带标题 */}
          <h4 style={{ margin: '16px 0 8px' }}>带标题</h4>
          <ISearchInput
            title="搜索用户"
            placeholder="输入用户名搜索"
            style={{ width: 300 }}
          />

          {/* 带副标题和提示 */}
          <h4 style={{ margin: '16px 0 8px' }}>带副标题和提示</h4>
          <ISearchInput
            title="高级搜索"
            subTitle="(支持模糊匹配)"
            tooltips="支持输入ID或名称进行搜索"
            placeholder="搜索..."
            style={{ width: 300 }}
          />

          {/* 可清除 */}
          <h4 style={{ margin: '16px 0 8px' }}>可清除</h4>
          <ISearchInput
            title="可清除搜索"
            allowClear
            placeholder="输入内容后出现清除按钮"
            style={{ width: 300 }}
          />

          {/* 禁用状态 */}
          <h4 style={{ margin: '16px 0 8px' }}>禁用状态</h4>
          <ISearchInput
            title="禁用状态"
            disabled
            value="无法输入"
            style={{ width: 300 }}
          />

          {/* 大尺寸 */}
          <h4 style={{ margin: '16px 0 8px' }}>大尺寸</h4>
          <ISearchInput
            title="大尺寸搜索框"
            size="Large"
            placeholder="Large size"
            style={{ width: 300,fontSize: '16px' }}
          />

          {/* 防抖示例 */}
          <h4 style={{ margin: '16px 0 8px' }}>防抖示例 (1000ms)</h4>
          <div
            style={{
              padding: '12px',
              background: '#f5f5f5',
              borderRadius: '4px',
            }}>
            <ISearchInput
              title="防抖搜索"
              placeholder="快速输入看看效果"
              debounceTime={1000}
              value={debouncedValue}
              onChange={e => {
                setDebouncedValue(e.target.value);
                setChangeCount(c => c + 1);
              }}
              style={{ width: 300 }}
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#666' }}>
              <div>
                实际触发 onChange 次数:{' '}
                <span style={{ color: '#1890ff', fontWeight: 'bold' }}>
                  {changeCount}
                </span>
              </div>
              <div>
                当前生效值:{' '}
                <span style={{ color: '#1890ff', fontWeight: 'bold' }}>
                  {debouncedValue}
                </span>
              </div>
            </div>
          </div>

          {/* 用户场景复现 */}
          <h4 style={{ margin: '16px 0 8px' }}>
            用户场景复现 (存在双重防抖问题)
          </h4>
          <div
            style={{
              padding: '12px',
              background: '#e6f7ff',
              borderRadius: '4px',
              border: '1px solid #91d5ff',
            }}>
            <p style={{ fontSize: 12, color: '#666', marginBottom: 8 }}>
              当前问题：组件自带 300ms 防抖 + 外部逻辑延迟，导致响应迟钝。
              <br />
              尝试输入字符，观察“最终执行搜索”的延迟。
            </p>
            <ISearchInput
              allowClear
              value={userSearchValue}
              placeholder="Search by name or entity"
              onChange={e => {
                const val = e.target.value;
                // 模拟用户代码逻辑
                console.log('组件 onChange 触发:', val);
                // 模拟外部防抖 (比如 500ms)
                setTimeout(() => {
                  onSearchChange(val);
                }, 500);
              }}
              style={{ width: 300 }}
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#666' }}>
              <div>
                实际触发次数:{' '}
                <span style={{ color: '#1890ff', fontWeight: 'bold' }}>
                  {userChangeCount}
                </span>
              </div>
              <div>
                当前生效值:{' '}
                <span style={{ color: '#1890ff', fontWeight: 'bold' }}>
                  {userSearchValue}
                </span>
              </div>
            </div>
          </div>
        </Space>
      </div>
    </div>
  );
};

export default ISearchInputExamples;
