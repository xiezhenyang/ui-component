import { Checkbox, CheckboxProps, ConfigProvider } from 'antd';
import type { CheckboxRef } from 'antd/es/checkbox';
import React from 'react';
import styles from './index.module.less';
import ICheckboxGroup from './group';

interface ICheckboxProps extends CheckboxProps {
  /** checkbox规格 regular默认16px small默认12px  */
  size?: 'regular' | 'small';
  /** 子元素 */
  children?: React.ReactNode;
  /** 是否全选状态 */
  indeterminate?: boolean;
  /** error 状态 */
  error?: boolean;
}

const ICheckboxInternal = React.forwardRef<CheckboxRef, ICheckboxProps>(
  (
    {
      size = 'regular',
      children,
      indeterminate = false,
      error,
      className,
      ...props
    },
    ref,
  ) => {
    // 从 props 中排除 error 和 size，避免传递给 DOM

    const cls = [
      size === 'regular' ? styles.iCheckboxRegular : styles.iCheckboxSmall,
      error && styles.iCheckboxError,
      indeterminate && styles.iCheckboxIndeterminate,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <ConfigProvider
        theme={{
          components: {
            Checkbox: {
              colorBorder: 'var(--schemes-outlines-outline)', // 未选中边框
              colorPrimary: 'var(--schemes-primary-primary)', // 选中时的主色（√ + 边框）
              colorPrimaryHover: 'var(--schemes-primary-primary)', // hover 时
            },
          },
        }}>
        <Checkbox {...props} ref={ref} className={cls}>
          {children}
        </Checkbox>
      </ConfigProvider>
    );
  },
);

ICheckboxInternal.displayName = 'ICheckbox';

/** 导出 ICheckboxGroup */
type CompoundedComponent = React.ForwardRefExoticComponent<
  ICheckboxProps & React.RefAttributes<CheckboxRef>
> & {
  Group: typeof ICheckboxGroup;
};

const ICheckbox = ICheckboxInternal as CompoundedComponent;

ICheckbox.Group = ICheckboxGroup;

export default ICheckbox;
