import React, { useEffect, useState } from 'react';

import IButton from '@/components/Navigation/i-button';
import IDrawer from '@/components/General/i-drawer';
import ICheckbox from '@/components/Forms/i-checkbox';
import IInput from '@/components/Forms/i-input';
import ISelect from '@/components/Forms/i-select';

import IFilterTrigger from './index';

type DrawerSection = 'customerType' | 'advisor' | 'keyword';

const Examples = () => {
  const ALL_CUSTOMERS_VALUE = '1';

  const [customerTypes, setCustomerTypes] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tempCustomerTypes, setTempCustomerTypes] = useState<string[]>([]);

  const [advisor, setAdvisor] = useState<string | undefined>(undefined);
  const [tempAdvisor, setTempAdvisor] = useState<string | undefined>(undefined);

  const [keyword, setKeyword] = useState('');
  const [tempKeyword, setTempKeyword] = useState('');

  const [activeSection, setActiveSection] = useState<DrawerSection | null>(
    null,
  );

  const options = [
    { label: '全部客户', value: ALL_CUSTOMERS_VALUE },
    { label: 'VIP 客户（不可选）', value: '2', disabled: true },
    { label: '普通客户', value: '3' },
    { label: '潜在客户', value: '4' },
    { label: '流失客户', value: '5' },
  ];

  const selectableOptions = options.filter(opt => !opt.disabled);
  const realSelectableValues = selectableOptions
    .filter(opt => String(opt.value) !== ALL_CUSTOMERS_VALUE)
    .map(opt => String(opt.value));
  const optionsMap = new Map(
    options.map(opt => [String(opt.value), opt.label]),
  );

  const isAllRealSelected = (values: string[]) =>
    realSelectableValues.every(v => values.includes(v));

  const openDrawer = (section: DrawerSection) => {
    setDrawerOpen(true);
    setActiveSection(section);
    setTempCustomerTypes(
      customerTypes.filter(v => v !== ALL_CUSTOMERS_VALUE),
    );
    setTempAdvisor(advisor);
    setTempKeyword(keyword);
  };

  const handleDrawerCancel = () => {
    setDrawerOpen(false);
    setActiveSection(null);
    setTempCustomerTypes(customerTypes);
    setTempAdvisor(advisor);
    setTempKeyword(keyword);
  };

  const handleDrawerConfirm = () => {
    setCustomerTypes(tempCustomerTypes.filter(v => v !== ALL_CUSTOMERS_VALUE));
    setAdvisor(tempAdvisor);
    setKeyword(tempKeyword);
    setDrawerOpen(false);
    setActiveSection(null);
  };

  const advisorOptions = [
    { label: 'Alice', value: 'alice' },
    { label: 'Bob', value: 'bob' },
    { label: 'Charlie', value: 'charlie' },
    { label: 'Daisy（不可选）', value: 'daisy', disabled: true },
    { label: 'Ethan', value: 'ethan' },
  ];

  const advisorLabel =
    advisorOptions.find(opt => String(opt.value) === String(advisor))?.label ??
    advisor;

  const displayKeyword = keyword.trim();

  useEffect(() => {
    if (!drawerOpen || !activeSection) return;
    const el = document.getElementById(`ifiltertrigger-${activeSection}`);
    if (!el) return;
    // 等 Drawer 内容渲染完成再滚动
    window.setTimeout(() => {
      el.scrollIntoView({ block: 'start' });
    }, 0);
  }, [drawerOpen, activeSection]);

  return (
    <div style={{ minHeight: '100px' }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>
        IFilterTrigger 示例
      </h2>

      <div style={{ marginBottom: 32 }}>
        <div
          style={{
            display: 'flex',
            gap: 16,
            flexWrap: 'wrap',
            alignItems: 'center',
          }}>
          <IButton variant="outline" onClick={() => openDrawer('customerType')}>
            打开筛选抽屉
          </IButton>
          {customerTypes.length > 0 && (
            <IFilterTrigger
              labelName="客户类型"
              keyName="customerType"
              value={customerTypes
                .filter(v => v !== ALL_CUSTOMERS_VALUE)
                .map(v => optionsMap.get(v) ?? v)}
              onChange={() => {
                setCustomerTypes([]);
                setTempCustomerTypes([]);
              }}
              fullWidth={false}
              onClickTrigger={() => openDrawer('customerType')}
            />
          )}

          {!!advisor && (
            <IFilterTrigger
              labelName="客户经理"
              keyName="advisor"
              value={advisorLabel ? [advisorLabel] : []}
              onChange={() => {
                setAdvisor(undefined);
                setTempAdvisor(undefined);
              }}
              fullWidth={false}
              onClickTrigger={() => openDrawer('advisor')}
            />
          )}

          {!!displayKeyword && (
            <IFilterTrigger
              labelName="关键词"
              keyName="keyword"
              value={[displayKeyword]}
              onChange={() => {
                setKeyword('');
                setTempKeyword('');
              }}
              fullWidth={false}
              onClickTrigger={() => openDrawer('keyword')}
            />
          )}
        </div>
      </div>

      <IDrawer
        open={drawerOpen}
        title="筛选条件（同一个 Drawer）"
        onClose={handleDrawerCancel}
        footer={
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 12,
            }}>
            <IButton
              variant="outline"
              onClick={handleDrawerCancel}
              style={{ width: '50%' }}>
              取消
            </IButton>
            <IButton onClick={handleDrawerConfirm} style={{ width: '50%' }}>
              确定
            </IButton>
          </div>
        }>
        <div style={{ padding: 16 }} onClick={e => e.stopPropagation()}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div id="ifiltertrigger-customerType">
              <div style={{ marginBottom: 12, fontWeight: 600 }}>
                1. 客户类型（ICheckbox）
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {options.map(item => {
                  const itemValue = String(item.value);
                  const isAllCustomers = itemValue === ALL_CUSTOMERS_VALUE;
                  const checked = isAllCustomers
                    ? isAllRealSelected(tempCustomerTypes)
                    : tempCustomerTypes.includes(itemValue);
                  return (
                    <ICheckbox
                      key={itemValue}
                      checked={checked}
                      disabled={item.disabled}
                      onChange={e => {
                        const isChecked = e.target.checked;
                        if (isAllCustomers) {
                          setTempCustomerTypes(
                            isChecked ? [...realSelectableValues] : [],
                          );
                        } else {
                          setTempCustomerTypes(prev =>
                            isChecked
                              ? [...prev, itemValue]
                              : prev.filter(v => v !== itemValue),
                          );
                        }
                      }}>
                      {item.label}
                    </ICheckbox>
                  );
                })}
              </div>
            </div>

            <div id="ifiltertrigger-advisor">
              <div style={{ marginBottom: 12, fontWeight: 600 }}>
                2. 客户经理（ISelect type=&quot;filter&quot;）
              </div>
              <ISelect
                style={{ minWidth: 300 }}
                type="filter"
                title="客户经理"
                placeholder="搜索/选择客户经理"
                options={advisorOptions}
                value={tempAdvisor}
                onChange={v => setTempAdvisor(v as string)}
                allowClear
              />
            </div>

            <div id="ifiltertrigger-keyword">
              <div style={{ marginBottom: 12, fontWeight: 600 }}>
                3. 关键词（IInput）
              </div>
              <IInput
                style={{ minWidth: 300 }}
                title="关键词"
                placeholder="请输入关键词"
                value={tempKeyword}
                onChange={e => setTempKeyword(e.target.value)}
                allowClear
              />
            </div>
          </div>
        </div>
      </IDrawer>
    </div>
  );
};

export default Examples;
