import React from 'react';
import { Flex, Divider, Tooltip } from 'antd';
import IIcon, { iconNames } from './index';
import { ISnackbar } from '@/components/Feedback';

/**
 * IIcon 组件示例
 */
const IIconExamples: React.FC = () => {
  const handleClick = (name: string) => {
    console.log(`Icon clicked: ${name}`);
  };

  return (
    <div style={{ padding: 24 }}>
      {/* 基础用法 */}
      <Divider>基础用法</Divider>
      <Flex gap="middle" wrap>
        <IIcon name="search" />
        <IIcon name="close" />
        <IIcon name="edit" />
        <IIcon name="delete" />
        <IIcon name="download" />
        <IIcon name="course-up" />
        <IIcon name="layers-list" />
        <IIcon name="pause" />
      </Flex>

      {/* 不同尺寸 */}
      <Divider>不同尺寸</Divider>
      <Flex gap="middle" wrap align="center">
        <IIcon name="search" style={{ fontSize: 14 }} />
        <IIcon name="search" style={{ fontSize: 20 }} />
        <IIcon name="search" style={{ fontSize: 28 }} />
        <IIcon name="search" style={{ fontSize: 36 }} />
        <IIcon name="search" style={{ fontSize: 48 }} />
      </Flex>

      {/* 自定义颜色 */}
      <Divider>自定义颜色</Divider>
      <Flex gap="middle" wrap align="center">
        <IIcon name="check-circle" style={{ fontSize: 24, color: '#52c41a' }} />
        <IIcon name="close" style={{ fontSize: 24, color: '#ff4d4f' }} />
        <IIcon name="warning" style={{ fontSize: 24, color: '#faad14' }} />
        <IIcon name="info-circle" style={{ fontSize: 24, color: '#1890ff' }} />
        <IIcon
          name="spinner-circle"
          style={{ fontSize: 24, color: '#722ed1' }}
        />
      </Flex>

      {/* 可点击图标 */}
      <Divider>可点击图标</Divider>
      <Flex gap="middle" wrap>
        <IIcon
          name="edit"
          style={{ fontSize: 20, cursor: 'pointer' }}
          onClick={() => handleClick('edit')}
        />
        <IIcon
          name="delete"
          style={{ fontSize: 20, cursor: 'pointer', color: '#ff4d4f' }}
          onClick={() => handleClick('delete')}
        />
        <IIcon
          name="download"
          style={{ fontSize: 20, cursor: 'pointer', color: '#1890ff' }}
          onClick={() => handleClick('download')}
        />
      </Flex>

      {/* 所有可用图标 */}
      <Divider>所有可用图标 ({iconNames.length}个)</Divider>
      <Flex gap="small" wrap>
        {iconNames.map(name => (
          <Tooltip key={name} title={name}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '12px 8px',
                border: '1px solid #f0f0f0',
                borderRadius: 8,
                width: 80,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onClick={() => {
                navigator.clipboard.writeText(`<IIcon name="${name}" />`);
                console.log(`Copied: <IIcon name="${name}" />`);
                // 原生轻量提示
                ISnackbar.success(`Copied: <IIcon name="${name}" />`);
              }}>
              <IIcon name={name} style={{ fontSize: 24 }} />
              <span
                style={{
                  fontSize: 10,
                  color: '#666',
                  marginTop: 4,
                  textAlign: 'center',
                  wordBreak: 'break-all',
                }}>
                {name}
              </span>
            </div>
          </Tooltip>
        ))}
      </Flex>

      {/* 与文字组合 */}
      <Divider>与文字组合</Divider>
      <Flex gap="middle" wrap align="center">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <IIcon name="search" style={{ fontSize: 16 }} />
          搜索
        </span>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            color: '#52c41a',
          }}>
          <IIcon
            name="check-circle"
            style={{ fontSize: 16, color: '#52c41a' }}
          />
          成功
        </span>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            color: '#ff4d4f',
          }}>
          <IIcon name="warning" style={{ fontSize: 16, color: '#ff4d4f' }} />
          警告
        </span>
      </Flex>
    </div>
  );
};

export default IIconExamples;
