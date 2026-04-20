import React, { useState } from 'react';
import { Form } from 'antd';
import IButton from '@/components/Navigation/i-button';
import IRadio from './index';

const Examples = () => {
  // State for Radio Group examples
  const [value1, setValue1] = useState(1);
  const [value2, setValue2] = useState('Apple');

  const options = [
    { label: 'Apple', value: 'Apple' },
    { label: 'Pear', value: 'Pear' },
    { label: 'Orange', value: 'Orange' },
  ];

  const onChange1 = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log('radio1 checked', e.target.value);
    setValue1(Number(e.target.value));
  };

  const onChange2 = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log('radio2 checked', e.target.value);
    setValue2(e.target.value);
  };

  // Styles for the visual matrix
  const rowStyle = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: 20,
    gap: 40,
  };

  const labelStyle = {
    width: 100,
    fontSize: 12,
    color: '#666',
    textTransform: 'uppercase' as const,
  };

  const headerStyle = {
    ...rowStyle,
    gap: 50,
    marginBottom: 10,
    marginLeft: 150, // Offset for row labels
    fontSize: 12,
    color: '#666',
    textTransform: 'uppercase' as const,
  };

  const sectionStyle = {
    marginBottom: 60,
  };

  // Data configuration for rows
  const demoStates = [
    { label: 'Enabled', props: {} },
    { label: 'Hovered (Try)', props: { title: 'Hover me' } },
    { label: 'Focused (Try)', props: { autoFocus: false } },
    { label: 'Disabled', props: { disabled: true } },
    { label: 'Error', props: { error: true } },
  ];

  // Helper to render a consistent row (Interactive)
  const renderRows = (variant: 'regular' | 'bordered' = 'regular') => {
    return demoStates.map((item, index) => {
      const commonProps = {
        ...item.props,
        variant: (variant === 'bordered' ? 'bordered' : undefined) as
          | 'bordered'
          | 'regular'
          | undefined,
        children:
          variant === 'bordered' ? 'Label' : (item.props as any).children,
        name: `radio-example-${variant}-${index}`,
      };

      const nameUnchecked = `radio-${variant}-${index}-unchecked`;
      const nameChecked = `radio-${variant}-${index}-checked`;

      return (
        <div style={rowStyle} key={item.label}>
          <div style={labelStyle}>{item.label}</div>
          {/* Unselected (Uncontrolled, starts unchecked) */}
          <div style={{ width: 260 }}>
            <IRadio
              {...commonProps}
              defaultChecked={false}
              name={nameUnchecked}>
              {commonProps.children}
            </IRadio>
          </div>
          {/* Selected (Uncontrolled, starts checked) */}
          <div style={{ width: 260 }}>
            <IRadio {...commonProps} defaultChecked={true} name={nameChecked}>
              {commonProps.children}
            </IRadio>
          </div>
        </div>
      );
    });
  };

  return (
    <div style={{ padding: 40, background: '#fff' }}>
      <h2 style={{ fontSize: 20, marginBottom: 20, color: '#333' }}>
        Visual States Design Matrix (Interactive)
      </h2>

      {/* REGULAR VARIANT MATRIX */}
      <div style={sectionStyle}>
        <h2
          style={{
            textAlign: 'center',
            fontSize: 14,
            color: '#666',
            marginBottom: 40,
            textTransform: 'uppercase',
          }}>
          Regular
        </h2>

        {/* Header Row */}
        <div style={headerStyle}>
          <div style={{ width: 260 }}>Unselected</div>
          <div style={{ width: 260 }}>Selected</div>
        </div>

        {/* Rows */}
        {renderRows('regular')}
      </div>

      {/* BORDERED VARIANT MATRIX */}
      <div style={sectionStyle}>
        <h2
          style={{
            textAlign: 'center',
            fontSize: 14,
            color: '#666',
            marginBottom: 40,
            textTransform: 'uppercase',
          }}>
          Bordered
        </h2>

        {/* Header Row */}
        <div style={headerStyle}>
          <div style={{ width: 260 }}>Unselected</div>
          <div style={{ width: 260 }}>Selected</div>
        </div>

        {/* Rows */}
        {renderRows('bordered')}
      </div>

      {/* INTERACTIVE GROUP EXAMPLES */}
      <div style={sectionStyle}>
        <h2 style={{ fontSize: 20, marginBottom: 20 }}>
          Interactive Radio Group
        </h2>

        <div style={{ marginBottom: 30 }}>
          <h3 style={{ fontSize: 14, marginBottom: 10 }}>
            Basic Group (Controlled)
          </h3>
          <IRadio.Group onChange={onChange1} value={value1}>
            <IRadio value={1}>A</IRadio>
            <IRadio value={2}>B</IRadio>
            <IRadio value={3}>C</IRadio>
            <IRadio value={4}>D</IRadio>
          </IRadio.Group>
          <div style={{ marginTop: 10, fontSize: 12, color: '#999' }}>
            Current Value: {value1}
          </div>
        </div>

        <div style={{ marginBottom: 30 }}>
          <h3 style={{ fontSize: 14, marginBottom: 10 }}>
            Group with Options & Bordered (Controlled)
          </h3>
          <IRadio.Group
            options={options}
            onChange={onChange2}
            value={value2}
            variant="bordered"
          />
          <div style={{ marginTop: 10, fontSize: 12, color: '#999' }}>
            Current Value: {value2}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 20 }}>
        <h3>Controlled Standalone Demo</h3>
        <ControlledDemo />
      </div>

      <div style={{ marginTop: 20 }}>
        <h3>Form Integration Demo</h3>
        <FormDemo />
      </div>

      <div style={{ marginTop: 20 }}>
        <h3>Focus Control Demo</h3>
        <FocusDemo />
      </div>
    </div>
  );
};

// Helper component for Controlled Standalone
const ControlledDemo = () => {
  const [checked, setChecked] = useState(false);
  return (
    <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
      <IRadio checked={checked} onChange={e => setChecked(e.target.checked)}>
        Controlled Radio ({checked ? 'Checked' : 'Unchecked'})
      </IRadio>
      <IButton size="small" onClick={() => setChecked(!checked)}>
        Toggle State
      </IButton>
    </div>
  );
};

// Form 集成示例
const FormDemo = () => {
  const [formResult, setFormResult] = React.useState<string>('');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
      {/* 方式1: 原生 Form + defaultChecked (非受控) */}
      <div>
        <h4 style={{ marginBottom: 10 }}>1: Form</h4>
        <form
          onSubmit={e => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const selectedPlan = formData.get('plan');
            setFormResult(`value: ${selectedPlan}`);
          }}
          style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', gap: 20 }}>
            <IRadio name="plan" value="basic" defaultChecked>
              basic
            </IRadio>
            <IRadio name="plan" value="pro">
              pro
            </IRadio>
            <IRadio name="plan" value="enterprise">
              enterprise
            </IRadio>
          </div>
          <IButton htmlType="submit" size="small" style={{ width: 100 }}>
            submit
          </IButton>
        </form>
      </div>

      {/* 方式2: Radio.Group + Form (推荐) */}
      <div>
        <h4 style={{ marginBottom: 10 }}>2: Radio.Group + Form</h4>
        <FormWithGroup onResult={setFormResult} />
      </div>

      {/* 方式3: antd Form.Item + IRadio.Group（真实集成示例） */}
      <div>
        <h4 style={{ marginBottom: 10 }}>3: antd Form.Item + IRadio.Group</h4>
        <AntdFormItemDemo />
      </div>

      {/* 显示提交结果 */}
      {formResult && (
        <div
          style={{
            padding: 10,
            background: '#f0f0f0',
            borderRadius: 4,
            fontSize: 12,
          }}>
          {formResult}
        </div>
      )}
    </div>
  );
};

// Radio.Group 配合 Form 的示例
const FormWithGroup = ({
  onResult,
}: {
  onResult: (result: string) => void;
}) => {
  const [plan, setPlan] = React.useState('basic');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onResult(`Radio.Group value: ${plan}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <IRadio.Group value={plan} onChange={e => setPlan(e.target.value)}>
        <IRadio value="basic">basic</IRadio>
        <IRadio value="pro">pro</IRadio>
        <IRadio value="enterprise">enterprise</IRadio>
      </IRadio.Group>
      <IButton htmlType="submit" size="small" style={{ width: 100 }}>
        submit
      </IButton>
    </form>
  );
};

// antd Form.Item 集成示例：
// - Demo A: 默认行为（Form 里拿到的是 string，因为 input.value 原生就是 string）
// - Demo B: 使用 getValueFromEvent，把值转成 number，方便后端/业务使用
const AntdFormItemDemo = () => {
  const [form] = Form.useForm();
  const [snapshot, setSnapshot] = React.useState<Record<string, any>>(
    form.getFieldsValue(true),
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Form
        form={form}
        layout="vertical"
        initialValues={{ riskLevelRaw: 2, riskLevelNum: 2 }}
        onValuesChange={() => setSnapshot(form.getFieldsValue(true))}
        onFinish={values =>
          setSnapshot({
            ...values,
            __debug: {
              riskLevelRawType: typeof values?.riskLevelRaw,
              riskLevelNumType: typeof values?.riskLevelNum,
            },
          })
        }>
        <Form.Item
          label="Demo A（默认：Form 收到 string/number 取决于你怎么写 initialValues）"
          name="riskLevelRaw">
          <IRadio.Group>
            <IRadio value={1}>Level 1</IRadio>
            <IRadio value={2}>Level 2</IRadio>
            <IRadio value={3}>Level 3</IRadio>
          </IRadio.Group>
        </Form.Item>

        <Form.Item
          label="Demo B（推荐：getValueFromEvent 转 number）"
          name="riskLevelNum"
          getValueFromEvent={(e: React.ChangeEvent<HTMLInputElement>) =>
            Number(e.target.value)
          }>
          <IRadio.Group>
            <IRadio value={1}>Level 1</IRadio>
            <IRadio value={2}>Level 2</IRadio>
            <IRadio value={3}>Level 3</IRadio>
          </IRadio.Group>
        </Form.Item>

        <div style={{ display: 'flex', gap: 10 }}>
          <IButton htmlType="submit" size="small" style={{ width: 120 }}>
            submit
          </IButton>
          <IButton
            size="small"
            style={{ width: 120 }}
            onClick={() => form.resetFields()}>
            reset
          </IButton>
        </div>
      </Form>

      <div
        style={{
          padding: 10,
          background: '#f0f0f0',
          borderRadius: 4,
          fontSize: 12,
          whiteSpace: 'pre-wrap',
          fontFamily:
            'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
        }}>
        {JSON.stringify(snapshot, null, 2)}
      </div>
    </div>
  );
};

// Helper component for Focus/Blur
const FocusDemo = () => {
  const radioRef = React.useRef<HTMLInputElement>(null);

  return (
    <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
      <IRadio ref={radioRef}>Focusable Radio</IRadio>
      <div style={{ display: 'flex', gap: 8 }}>
        <IButton size="small" onClick={() => radioRef.current?.focus()}>
          Focus
        </IButton>
        <IButton size="small" onClick={() => radioRef.current?.blur()}>
          Blur
        </IButton>
      </div>
    </div>
  );
};

export default Examples;
