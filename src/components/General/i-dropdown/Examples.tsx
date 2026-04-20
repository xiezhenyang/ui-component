import React from 'react';
import { Button, Space, type MenuProps } from 'antd';
import IDropdown from './index';
import IIcon from '@/components/General/i-icon';
import { IButton } from '@/components/Navigation';

const items: MenuProps['items'] = [
  { key: '1', label: 'Menu item' },
  { key: '2', label: 'Menu item' },
  { key: '3', label: 'Menu item', disabled: true },
  { key: '4', label: 'Menu item' },
  { key: '5', label: 'Menu item' },
  { key: '6', label: 'Menu item' },
  { key: '7', label: 'Menu item' },
  { key: '8', label: 'Menu item' },
  { key: '9', label: 'Menu item' },
  { key: '10', label: 'Menu item' },
  { key: '11', label: 'Menu item' },
  { key: '12', label: 'Menu item' },
  { key: '13', label: 'Menu item' },
  { key: '14', label: 'Menu item' },
  { key: '15', label: 'Menu item' },
  { key: '16', label: 'Menu item' },
];

const itemsWithIcon: MenuProps['items'] = [
  {
    key: '1',
    label: 'Edit',
    icon: <IIcon name="edit" style={{ fontSize: 16 }} />,
  },
  {
    key: '2',
    label: 'Delete',
    icon: <IIcon name="delete" style={{ fontSize: 16 }} />,
  },
  { type: 'divider' },
  {
    key: '3',
    label: 'Copy',
    icon: <IIcon name="copy" style={{ fontSize: 16 }} />,
  },
  {
    key: '4',
    label: 'Settings',
    icon: <IIcon name="settings" style={{ fontSize: 16 }} />,
    disabled: true,
  },
];

const shortItems: MenuProps['items'] = [
  { key: '1', label: 'Option 1' },
  { key: '2', label: 'Option 2' },
  { key: '3', label: 'Option 3' },
];

const IDropdownExamples: React.FC = () => {
  const handleMenuClick: MenuProps['onClick'] = e => {
    console.log('click', e);
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>IDropdown Examples</h2>

      <Space size={48} wrap>
        <div>
          <h3>Click 触发</h3>
          <IDropdown
            menu={{ items, onClick: handleMenuClick }}
            trigger={['click']}>
            <IButton>Click me</IButton>
          </IDropdown>
        </div>

        <div>
          <h3>Hover 触发</h3>
          <IDropdown menu={{ items: shortItems }} trigger={['hover']}>
            <IButton>Hover me</IButton>
          </IDropdown>
        </div>

        <div>
          <h3>带图标菜单</h3>
          <IDropdown
            menu={{ items: itemsWithIcon, onClick: handleMenuClick }}
            trigger={['click']}>
            <IButton>
              <Space>
                Actions
                <IIcon name="caret-down-regular" style={{ fontSize: 14 }} />
              </Space>
            </IButton>
          </IDropdown>
        </div>

        <div>
          <h3>右键菜单</h3>
          <IDropdown menu={{ items: shortItems }} trigger={['contextMenu']}>
            <div
              style={{
                padding: '40px 60px',
                background: '#f5f5f5',
                borderRadius: 8,
                cursor: 'pointer',
              }}>
              Right Click Here
            </div>
          </IDropdown>
        </div>

        <div>
          <h3>禁用状态</h3>
          <IDropdown menu={{ items: shortItems }} disabled>
            <Button disabled>Disabled</Button>
          </IDropdown>
        </div>

        <div>
          <h3>不同位置</h3>
          <Space>
            <IDropdown
              menu={{ items: shortItems }}
              placement="bottomLeft"
              trigger={['click']}>
              <Button>bottomLeft</Button>
            </IDropdown>
            <IDropdown
              menu={{ items: shortItems }}
              placement="bottom"
              trigger={['click']}>
              <Button>bottom</Button>
            </IDropdown>
            <IDropdown
              menu={{ items: shortItems }}
              placement="bottomRight"
              trigger={['click']}>
              <Button>bottomRight</Button>
            </IDropdown>
          </Space>
        </div>
      </Space>
    </div>
  );
};

export default IDropdownExamples;
