// src/components/CustomDrawer/index.tsx
import React from 'react';
import './index.less';
import { Button, Drawer, DrawerProps, Spin } from 'antd';
import { CloseOutlined } from '@ant-design/icons';

export interface CustomDrawerProps extends DrawerProps {
  open?: boolean;
  onClose?: () => void;
  title?: React.ReactNode;
  width?: number;
  children?: React.ReactNode;
  extra?: React.ReactNode;
  footer?: React.ReactNode;
  maskClosable?: boolean;
  className?: string;
  style?: React.CSSProperties;
  loading?: boolean;
}

const CustomDrawer: React.FC<CustomDrawerProps> = ({
  open,
  onClose,
  title,
  width = 440,
  children,
  extra,
  footer,
  maskClosable = true,
  className,
  style,
  loading = false,
  placement = 'right',
}) => {
  return (
    <Drawer
      title={null}
      placement={placement}
      open={open}
      onClose={onClose}
      width={width}
      maskClosable={maskClosable}
      closable={false}
      extra={extra}
      className={className}
      style={style}
      styles={{
        body: {
          padding: 0,
        },
      }}>
      <div className="drawer-body">
        {/* 自定义 header + close button */}
        <div className="drawer-header">
          <div className="drawer-title">{title}</div>
          <Button
            type="text"
            icon={<CloseOutlined />}
            onClick={onClose}
            style={{ fontSize: 16 }}
          />
        </div>

        {/* 中间内容区域 */}
        <Spin
          spinning={loading}
          size="default"
          wrapperClassName="drawer-content">
          {children}
        </Spin>

        {/* 底部 footer */}
        {footer && <div className="drawer-footer">{footer}</div>}
      </div>
    </Drawer>
  );
};

export default CustomDrawer;
