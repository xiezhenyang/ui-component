import React from 'react';
import { Dropdown, type DropdownProps } from 'antd';
import styles from './index.module.less';

export interface IDropdownProps extends DropdownProps {
  /** 自定义下拉菜单类名 */
  dropdownClassName?: string;
}

const IDropdown: React.FC<IDropdownProps> = ({
  dropdownClassName,
  popupRender,
  overlayClassName,
  children,
  ...props
}) => {
  return (
    <Dropdown
      {...props}
      overlayClassName={`${styles.dropdown} ${overlayClassName || ''} ${dropdownClassName || ''}`}
      popupRender={popupRender}>
      {children}
    </Dropdown>
  );
};

export default IDropdown;
