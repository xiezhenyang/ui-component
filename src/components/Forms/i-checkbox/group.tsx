import React, { useState, useEffect } from 'react';
import { Checkbox } from 'antd';
import { CheckboxGroupProps } from 'antd/es/checkbox/Group';
import ICheckbox from './index';
import { CheckboxGroupContextProvider } from './context';
import styles from './index.module.less';

interface ICheckboxGroupProps extends CheckboxGroupProps {
  className?: string;
  style?: React.CSSProperties;
  value?: any[];
  defaultValue?: any[];
  onChange?: (checkedValue: any[]) => void;
  disabled?: boolean;
  name?: string;
  /** checkbox规格 regular默认16px small默认12px  */
  size?: 'regular' | 'small';
  options?: Array<
    string | number | { label: React.ReactNode; value: any; disabled?: boolean }
  >;
  children?: React.ReactNode;
}

const ICheckboxGroup = React.forwardRef<HTMLDivElement, ICheckboxGroupProps>(
  (props, ref) => {
    const {
      className,
      style,
      value,
      defaultValue,
      onChange,
      disabled,
      name,
      size = 'regular',
      options,
      children,
      ...rest
    } = props;

    const [innerValue, setInnerValue] = useState<any[]>(
      value !== undefined ? value : defaultValue || [],
    );

    useEffect(() => {
      if (value !== undefined) {
        setInnerValue(value);
      }
    }, [value]);

    const onCheckboxChange = (checkedValue: any[]) => {
      // Controlled component
      if (value === undefined) {
        setInnerValue(checkedValue);
      }

      if (onChange) {
        onChange(checkedValue);
      }
    };

    const groupContext = {
      onChange: onCheckboxChange,
      value: innerValue,
      disabled: props.disabled,
      name: props.name,
      size: props.size,
    };

    const cls = [styles.group, className].filter(Boolean).join(' ');

    let childrenToRender = children;

    // If options are provided, render checkboxes based on options
    if (options && options.length > 0) {
      childrenToRender = options.map(option => {
        if (typeof option === 'string' || typeof option === 'number') {
          return (
            <ICheckbox
              key={option.toString()}
              value={option}
              disabled={disabled}
              size={size}>
              {option}
            </ICheckbox>
          );
        }
        return (
          <ICheckbox
            key={`checkbox-group-value-options-${option.value}`}
            value={option.value}
            disabled={option.disabled || disabled}
            size={size}>
            {option.label}
          </ICheckbox>
        );
      });
    }

    return (
      <CheckboxGroupContextProvider value={groupContext}>
        <Checkbox.Group
          ref={ref}
          value={innerValue}
          onChange={onCheckboxChange}
          disabled={disabled}
          name={name}
          className={cls}
          style={style}
          {...rest}>
          {childrenToRender}
        </Checkbox.Group>
      </CheckboxGroupContextProvider>
    );
  },
);

ICheckboxGroup.displayName = 'ICheckboxGroup';

export default ICheckboxGroup;
