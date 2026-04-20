import React, { useState, useEffect } from 'react';
import IRadio, { RadioVariant } from './index';
import { RadioGroupContextProvider, RadioGroupOptionType, RadioGroupButtonStyle } from './context';
import styles from './index.module.less';

export interface RadioGroupProps {
  className?: string;
  style?: React.CSSProperties;
  value?: any;
  defaultValue?: any;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  name?: string;
  variant?: RadioVariant;
  options?: Array<string | number | { label: React.ReactNode; value: any; disabled?: boolean }>;
  optionType?: RadioGroupOptionType;
  buttonStyle?: RadioGroupButtonStyle;
  children?: React.ReactNode;
}

const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>((props, ref) => {
  const {
    className,
    style,
    value,
    defaultValue,
    onChange,
    disabled,
    name,
    variant,
    options,
    optionType = 'default',
    buttonStyle = 'outline',
    children,
    ...rest
  } = props;

  const [innerValue, setInnerValue] = useState(
    value !== undefined ? value : defaultValue
  );

  useEffect(() => {
    if (value !== undefined) {
      setInnerValue(value);
    }
  }, [value]);

  const onRadioChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const lastValue = innerValue;
    const val = ev.target.value;
    
    // Controlled component
    if (value === undefined) {
      setInnerValue(val);
    }

    const isSame =
      lastValue === undefined ? false : String(val) === String(lastValue);
    if (onChange && !isSame) {
      onChange(ev);
    }
  };

  const groupContext = {
    onChange: onRadioChange,
    value: innerValue,
    disabled: props.disabled,
    name: props.name,
    variant: props.variant,
    optionType: props.optionType,
    buttonStyle: props.buttonStyle,
  };

  const cls = [styles.group, className].filter(Boolean).join(' ');

  let childrenToRender = children;
  
  // If options are provided, render radios based on options
  if (options && options.length > 0) {
    childrenToRender = options.map((option) => {
      if (typeof option === 'string' || typeof option === 'number') {
        return (
          <IRadio
            key={option.toString()}
            value={option}
            disabled={disabled}
            variant={variant}
          >
            {option}
          </IRadio>
        );
      }
      return (
        <IRadio
          key={`radio-group-value-options-${option.value}`}
          value={option.value}
          disabled={option.disabled || disabled}
          variant={variant}
          style={style}
        >
          {option.label}
        </IRadio>
      );
    });
  }

  return (
    <RadioGroupContextProvider value={groupContext}>
      <div className={cls} style={style} ref={ref} {...rest}>
        {childrenToRender}
      </div>
    </RadioGroupContextProvider>
  );
});

RadioGroup.displayName = 'RadioGroup';

export default RadioGroup;

