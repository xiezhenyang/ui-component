import React, { useState } from 'react';
import { Space, Input, Select, DatePicker, TimePicker } from 'antd';
import type { Dayjs } from 'dayjs';
import FloatingLabel from './index';
import { useFloatingLabel } from './useFloatingLabel';

// --- 1. FloatingInput ---
const FloatingInput = ({ label, placeholder, ...props }: any) => {
  const [value, setValue] = useState(props.value || '');
  
  const floating = useFloatingLabel({
    value,
    onFocus: props.onFocus,
    onBlur: props.onBlur,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    props.onChange?.(e);
  };

  return (
    <FloatingLabel
        fixed
        label={label}
        isActive={floating.isActive}
        required={props.required}
    >
        <Input
            {...props}
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            onFocus={floating.handleFocus}
            onBlur={floating.handleBlur}
            style={{ width: 250 }}
        />
    </FloatingLabel>
  );
};

// --- 2. FloatingSelect ---
const FloatingSelect = ({ label, placeholder, ...props }: any) => {
    const [value, setValue] = useState(props.value);
    
    const floating = useFloatingLabel({
        value,
        onFocus: props.onFocus,
        onBlur: props.onBlur,
    });

    const handleChange = (val: any) => {
        setValue(val);
        props.onChange?.(val);
    }

    return (
        <FloatingLabel label={label || placeholder} isActive={floating.isActive} required={props.required}>
            <Select
                {...props}
                value={value}
                onChange={handleChange}
                placeholder={floating.isActive ? "" : placeholder}
                onFocus={floating.handleFocus}
                onBlur={floating.handleBlur}
                style={{ width: 250 }}
            />
        </FloatingLabel>
    );
}

// --- 3. FloatingDatePicker ---
const FloatingDatePicker = ({ label, placeholder, ...props }: any) => {
    const [value, setValue] = useState<Dayjs | null>(null);

    const floating = useFloatingLabel({
        value,
        onFocus: props.onFocus,
        onBlur: props.onBlur,
    });

    const handleChange = (date: Dayjs | null, dateString: string | string[]) => {
        setValue(date);
        props.onChange?.(date, dateString);
    };

    return (
        <FloatingLabel label={label || placeholder} isActive={floating.isActive} required={props.required}>
            <DatePicker
                {...props}
                value={value}
                onChange={handleChange}
                placeholder={placeholder}
                onFocus={floating.handleFocus}
                onBlur={floating.handleBlur}
                style={{ width: 250 }}
            />
        </FloatingLabel>
    );
}

// --- 4. FloatingTimePicker ---
const FloatingTimePicker = ({ label, placeholder, ...props }: any) => {
    const [value, setValue] = useState<Dayjs | null>(null);

    const floating = useFloatingLabel({
        value,
        onFocus: props.onFocus,
        onBlur: props.onBlur,
    });

    const handleChange = (time: Dayjs | null, timeString: string | string[]) => {
        setValue(time);
        props.onChange?.(time, timeString);
    };

    return (
         <FloatingLabel label={label} isActive={floating.isActive} required={props.required}>
            <TimePicker
                {...props}
                value={value}
                onChange={handleChange}
                placeholder={floating.isActive ? "" : placeholder}
                onFocus={floating.handleFocus}
                onBlur={floating.handleBlur}
                style={{ width: 250 }}
            />
        </FloatingLabel>
    )
}


const IFloatingLabelExamples: React.FC = () => {
  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>IFloatingLabel 示例</h2>
      <div style={{ marginBottom: 24, color: '#666', maxWidth: 800 }}>
        FloatingLabel 组件通常用于包装 Ant Design 的表单组件，实现 Material Design 风格的 Floating Label 效果。
        核心逻辑是通过 <code>useFloatingLabel</code> hook 来管理组件的 <code>focus</code> 和 <code>value</code> 状态，从而控制 Label 的浮动位置。
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 32 }}>
        
        {/* Input */}
        <div style={{ background: '#fff', padding: 24, borderRadius: 12 }}>
            <h3 style={{ marginBottom: 16 }}>Input 输入框</h3>
            <Space direction="vertical" size={24}>
                <FloatingInput label="用户名" placeholder="请输入用户名" />
                <FloatingInput label="密码" type="password" required />
            </Space>
        </div>

        {/* Select */}
        <div style={{ background: '#fff', padding: 24, borderRadius: 12 }}>
            <h3 style={{ marginBottom: 16 }}>Select 选择器</h3>
            <Space direction="vertical" size={24}>
                <FloatingSelect 
                    // label="城市" 
                    placeholder="请选择城市"
                    options={[
                        { value: 'shanghai', label: 'Shanghai' },
                        { value: 'beijing', label: 'Beijing' },
                    ]} 
                />
                 <FloatingSelect 
                    // label="多选标签" 
                    mode="multiple"
                    placeholder="请选择"
                    options={[
                        { value: 'red', label: 'Red' },
                        { value: 'blue', label: 'Blue' },
                    ]} 
                />
            </Space>
        </div>

        {/* DatePicker */}
        <div style={{ background: '#fff', padding: 24, borderRadius: 12 }}>
            <h3 style={{ marginBottom: 16 }}>DatePicker 日期选择</h3>
            <Space direction="vertical" size={24}>
                <FloatingDatePicker label="出生日期" placeholder="YYYY-MM-DD" />
                <FloatingDatePicker label="开始时间" showTime placeholder="Select Date Time" />
            </Space>
        </div>

         {/* TimePicker */}
         <div style={{ background: '#fff', padding: 24, borderRadius: 12 }}>
            <h3 style={{ marginBottom: 16 }}>TimePicker 时间选择</h3>
            <Space direction="vertical" size={24}>
                <FloatingTimePicker label="起床时间" />
                 <FloatingTimePicker label="会议时间" format="HH:mm" />
            </Space>
        </div>

      </div>
    </div>
  );
};

export default IFloatingLabelExamples;
