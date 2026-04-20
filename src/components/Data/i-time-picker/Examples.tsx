import React from 'react';
import { Space } from 'antd';
import ITimePicker from './index';
import dayjs from 'dayjs';

const { RangePicker } = ITimePicker;

const ITimePickerExamples: React.FC = () => {
  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>ITimePicker 示例</h2>

      {/* Basic TimePicker */}
      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>Basic Time Picker</h3>
        <Space direction="vertical" size={12}>
          <ITimePicker onChange={value => console.log(value)} />
          <ITimePicker
            defaultValue={dayjs('12:08:23', 'HH:mm:ss')}
            size="large"
          />
          <ITimePicker
            defaultValue={dayjs('12:08:23', 'HH:mm:ss')}
            size="small"
          />
        </Space>
      </div>

      {/* 12 Hours */}
      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>12 Hours Format</h3>
        <Space direction="vertical" size={12}>
          <ITimePicker
            use12Hours
            format="h:mm A"
            onChange={value => console.log(value)}
          />
          <ITimePicker
            use12Hours
            format="h:mm:ss A"
            onChange={value => console.log(value)}
          />
        </Space>
      </div>

      {/* HH:mm Format */}
      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>HH:mm Format</h3>
        <Space direction="vertical" size={12}>
          <ITimePicker format="HH:mm" />
        </Space>
      </div>

      {/* RangePicker */}
      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>Time Range Picker</h3>
        <Space direction="vertical" size={12}>
          <RangePicker />
          <RangePicker format="h:mm A" />
        </Space>
      </div>

      {/* Disabled */}
      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>Disabled</h3>
        <Space direction="vertical" size={12}>
          <ITimePicker disabled defaultValue={dayjs('12:08:23', 'HH:mm:ss')} />
        </Space>
      </div>
    </div>
  );
};

export default ITimePickerExamples;
