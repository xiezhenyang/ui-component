import React, { useState, useEffect } from 'react';
import { Form } from 'antd';
import BasicsSelect from './basics-select';
import FilterSelect from './filter-select';
import CapsuleSelect from './capsule-select';
import { ISelect } from '@/index';
import styles from './index.module.less';

const Examples: React.FC = () => {
  const [value1, setValue1] = useState<string>('item-1');
  const [value2, setValue2] = useState<string>();
  const [value3, setValue3] = useState<string>();
  const [value4, setValue4] = useState<string[]>([]);
  const [value5, setValue5] = useState<string[]>([]);
  const [value6, setValue6] = useState<string>();
  const [value7, setValue7] = useState<string>('item-1');
  const [value8, setValue8] = useState<string[]>([]);
  const [value9, setValue9] = useState<string>();
  const [value10, setValue10] = useState<string[]>([]);
  const [value11, setValue11] = useState<string>();
  const [value12, setValue12] = useState<string>();
  const [value13, setValue13] = useState<string>();
  const [value14, setValue14] = useState<string>();
  const [value15, setValue15] = useState<string>();
  const [value16, setValue16] = useState<string>();
  const [value17, setValue17] = useState<string>();
  const [value18, setValue18] = useState<string>();
  const [value19, setValue19] = useState<string>();
  const [value20, setValue20] = useState<string[]>([]);
  const [value21, setValue21] = useState<string>();
  const [value22, setValue22] = useState<string>('lease');
  const [form] = Form.useForm();
  const [remoteOptions, setRemoteOptions] = useState<
    { label: string; value: string }[]
  >([]);
  const [remoteLoading, setRemoteLoading] = useState(false);
  const searchTimerRef = React.useRef<any>(null);

  const options = Array.from({ length: 15 }, (_, i) => ({
    label: `Menu item ${i + 1}`,
    value: `item-${i + 1}`,
    disabled: i === 2, // 示例禁用项
  }));
  const documentOptions = [
    { label: 'Lease', value: 'lease' },
    {
      label: 'Utility Bill',
      value: 'utility-bill',
      description: 'Issued within the last 30 days',
    },
    { label: 'Lease', value: 'lease1' },
    { label: 'Lease', value: 'lease2' },
    {
      label: 'Bank Statement',
      value: 'bank-statement',
      description: 'Issued within the last 30 days',
    },
  ];

  const handleRemoteSearch = (val: string) => {
    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current);
    }

    if (!val) {
      setRemoteOptions([]);
      setRemoteLoading(false);
      return;
    }

    setRemoteLoading(true);
    // 模拟接口调用
    searchTimerRef.current = setTimeout(() => {
      const newOptions = Array.from({ length: 5 }, (_, i) => ({
        label: `Remote Result ${val} ${i + 1}`,
        value: `remote-${val}-${i + 1}`,
      }));
      setRemoteOptions(newOptions);
      setRemoteLoading(false);
    }, 2000);
  };

  useEffect(() => {
    form.validateFields().catch(() => {});
  }, [form]);

  return (
    <div style={{ padding: '24px' }}>
      {/* --- Regular Size Section --- */}
      <h2
        style={{
          marginBottom: '24px',
          borderBottom: '1px solid #eee',
          paddingBottom: '8px',
        }}>
        Regular Size (Default)
      </h2>
      <div
        style={{
          display: 'flex',
          gap: '48px',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          marginBottom: '48px',
        }}>
        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>BasicsSelect 基础</h3>
          <BasicsSelect
            title="Title"
            required
            disabled
            placeholder="Select Example"
            options={options}
            value={value1}
            onChange={setValue1}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>BasicsSelect 辅助文本</h3>
          <BasicsSelect
            allowClear
            title="Select Example"
            subTitle="(subtitle)"
            placeholder="Select Example"
            options={options}
            value={value2}
            onChange={setValue2}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>
            BasicsSelect 聚焦仍显示 placeholder
          </h3>
          <BasicsSelect
            allowClear
            // title="Keep Placeholder"
            placeholder="Focus me, placeholder stays"
            keepPlaceholderOnFocus
            options={options}
            value={value19}
            onChange={setValue19}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>
            BasicsSelect 多选 + 聚焦仍显示 placeholder
          </h3>
          <BasicsSelect
            mode="multiple"
            allowClear
            // title="Keep Placeholder"
            placeholder="Type or select items"
            keepPlaceholderOnFocus
            options={options}
            value={value20}
            onChange={setValue20}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>
            ISelect（第一项上方分割线）
          </h3>
          <ISelect
            title="OptionRender Example"
            placeholder="Select with divider on first option"
            options={options}
            value={value21}
            onChange={setValue21}
            style={{ width: '100%' }}
            classNames={{ popup: { root: styles.optionDividerDemo } }}
          />
        </div>

        <div style={{ width: '420px' }}>
          <h3 style={{ marginBottom: '16px' }}>
            ISelect 使用 optionRender（主标题 + 次描述）
          </h3>
          <ISelect
            title="Document Type"
            placeholder="Select document type"
            options={documentOptions}
            value={value22}
            onChange={setValue22}
            style={{ width: '100%' }}
            optionRender={option => {
              const data = option.data as {
                label: string;
                description?: string;
              };

              return (
                <div>
                  <div
                    style={{
                      color: 'var(--schemes-background-on-background, #131313)',
                      fontFamily: 'Poppins',
                      fontSize: '14px',
                      fontStyle: 'normal',
                      fontWeight: 400,
                      lineHeight: '20px',
                    }}>
                    {data.label}
                  </div>

                  {data.description && (
                    <div
                      style={{
                        color: 'var(--schemes-neutral-neutral-5, #8E9394)',
                        fontFamily: 'Poppins',
                        fontSize: '12px',
                        fontStyle: 'normal',
                        fontWeight: 400,
                        lineHeight: '16px',
                        marginTop: '4px',
                      }}>
                      {data.description}
                    </div>
                  )}
                </div>
              );
            }}
          />
        </div>

        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>ISelect 带提示</h3>
          <ISelect
            title="With Tooltip"
            tooltips="这里是提示信息内容，可以展示更多说明"
            placeholder="Select with tooltip"
            options={options}
            value={value18}
            onChange={setValue18}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>BasicsSelect 多选</h3>
          <ISelect
            required
            allowClear
            title="Multi Select"
            placeholder="Multiple selection"
            mode="multiple"
            options={options}
            value={value5}
            onChange={setValue5}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>FilterSelect 搜索筛选</h3>
          <FilterSelect
            title="Search Select"
            placeholder="Search to filter"
            options={options}
            value={value3}
            onChange={setValue3}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>FilterSelect 多选搜索</h3>
          <FilterSelect
            title="Multi Select"
            required
            placeholder="Multiple selection"
            mode="multiple"
            options={options}
            value={value4}
            onChange={setValue4}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>FilterSelect 远程搜索</h3>
          <FilterSelect
            title="Remote Search"
            placeholder="Type to search..."
            options={remoteOptions}
            value={value6}
            onChange={setValue6}
            onSearch={handleRemoteSearch}
            loading={remoteLoading}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>
            ISelect 集成 Form（必填错误示例）
          </h3>
          <Form form={form} layout="vertical">
            <Form.Item
              label="Frequency (Form ISelect)"
              name="frequency"
              className={styles.required}
              rules={[
                {
                  required: true,
                  message: 'Please select a frequency',
                },
              ]}>
              <ISelect
                required
                placeholder="Select frequency"
                options={[
                  { label: 'Monthly', value: 'monthly' },
                  { label: 'Quarterly', value: 'quarterly' },
                  { label: 'Annually', value: 'annually' },
                ]}
                style={{ width: '100%' }}
              />
            </Form.Item>
          </Form>
        </div>
      </div>

      {/* --- Large Size Section --- */}
      <h2
        style={{
          marginBottom: '24px',
          borderBottom: '1px solid #eee',
          paddingBottom: '8px',
        }}>
        Large Size
      </h2>
      <div
        style={{
          display: 'flex',
          gap: '48px',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
        }}>
        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>BasicsSelect 基础 (Large)</h3>
          <BasicsSelect
            size="Large"
            title="Title"
            required
            disabled
            placeholder="Select Example"
            options={options}
            value={value7}
            onChange={setValue7}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>
            BasicsSelect 辅助文本 (Large)
          </h3>
          <BasicsSelect
            size="Large"
            title="Select Example"
            subTitle="(subtitle)"
            placeholder="Select Example"
            options={options}
            value={value9}
            onChange={setValue9}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>BasicsSelect 多选 (Large)</h3>
          <BasicsSelect
            size="Large"
            title="Multi Select"
            required
            placeholder="Multiple selection"
            mode="multiple"
            options={options}
            value={value8}
            allowClear
            onChange={setValue8}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>
            FilterSelect 搜索筛选 (Large)
          </h3>
          <FilterSelect
            size="Large"
            title="Search Select"
            placeholder="Search to filter"
            options={options}
            value={value11}
            onChange={setValue11}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>
            FilterSelect 多选搜索 (Large)
          </h3>
          <FilterSelect
            size="Large"
            title="Multi Select"
            required
            placeholder="Multiple selection"
            mode="multiple"
            options={options}
            value={value10}
            onChange={setValue10}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>
            FilterSelect 远程搜索 (Large)
          </h3>
          <FilterSelect
            size="Large"
            title="Remote Search"
            placeholder="Type to search..."
            options={remoteOptions}
            value={value12}
            onChange={setValue12}
            onSearch={handleRemoteSearch}
            loading={remoteLoading}
            style={{ width: '100%' }}
          />
        </div>
      </div>

      {/* --- Capsule Style Section --- */}
      <h2
        style={{
          marginBottom: '24px',
          borderBottom: '1px solid #eee',
          paddingBottom: '8px',
          marginTop: '48px',
        }}>
        Capsule Style (胶囊样式)
      </h2>
      <div
        style={{
          display: 'flex',
          gap: '48px',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
        }}>
        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>胶囊样式基础</h3>
          <ISelect
            type="capsule"
            size="Regular"
            placeholder="Select an option"
            options={options.slice(0, 5)}
            value={value13}
            onChange={setValue13}
            className={styles.hoverStyle}
            style={{
              minWidth: '182px',
            }}
          />
        </div>

        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>胶囊样式禁用</h3>
          <ISelect
            type="capsule"
            size="Regular"
            placeholder="Disabled select"
            options={options}
            value={value14}
            onChange={setValue14}
            disabled
          />
        </div>
        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>胶囊样式 Small</h3>
          <ISelect
            type="capsule"
            size="Small"
            placeholder="small capsule"
            options={options.slice(0, 5)}
            value={value15}
            onChange={setValue15}
          />
        </div>
        <div style={{ width: '320px' }}>
          <h3 style={{ marginBottom: '16px' }}>胶囊样式 Large</h3>
          <ISelect
            type="capsule"
            size="Large"
            placeholder="Large capsule"
            options={options.slice(0, 5)}
            value={value16}
            onChange={setValue16}
            style={{
              minWidth: '182px',
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Examples;
