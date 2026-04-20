import React from 'react';
import { Space } from 'antd';
import IDatePicker from './index';

const { RangePicker } = IDatePicker;

const IDatePickerExamples: React.FC = () => {
  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>IDatePicker 示例</h2>

      {/* DatePicker */}
      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>Single Date Picker</h3>
        <Space direction="vertical" size={12}>
          <IDatePicker showNow={false} format="DD MMM YYYY" />
          <IDatePicker
            picker="month"
            placeholder="Select Month"
            format="MMM YYYY"
          />
          <IDatePicker picker="year" placeholder="Select Year" format="YYYY" />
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
        <h3 style={{ marginBottom: 16 }}>Range Picker</h3>
        <Space direction="vertical" size={12}>
          <RangePicker title="Date" format="DD MMM YYYY" />
          <RangePicker
            title="Date"
            showNow
            showTime={{ format: 'H:mm' }}
            format="DD MMM YYYY HH:mm"
          />

          <RangePicker
            title="Date"
            showNow
            showTime={{ format: 'H:mm A', use12Hours: true }}
            format="DD MMM YYYY HH:mm A"
          />
        </Space>
      </div>

      {/* Time Picker */}
      <div
        style={{
          marginBottom: 32,
          background: '#fff',
          padding: 24,
          borderRadius: 12,
        }}>
        <h3 style={{ marginBottom: 16 }}>Date Time Picker</h3>
        <Space direction="vertical" size={12}>
          <IDatePicker
            showTime
            title="Date"
            format="DD MMM YYYY,h:mm:ss A"
            onChange={(value, dateString) => {
              console.log('Selected Time: ', value, dateString);
            }}
            onOk={value => {
              console.log('onOk: ', value);
            }}
          />
        </Space>
      </div>
    </div>
  );
};

export default IDatePickerExamples;
