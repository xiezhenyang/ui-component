import React from 'react';
import { DatePicker } from 'antd';
import type { DatePickerProps, RangePickerProps } from 'antd/es/date-picker';

import IIcon from '@/components/General/i-icon';
import FloatingLabel from '@/components/Forms/i-floating-label';
import { useFloatingLabel } from '@/components/Forms/i-floating-label/useFloatingLabel';

import styles from './index.module.less';

export type IDatePickerProps = DatePickerProps & {
  showFooter?: boolean;
  title?: string;
  required?: boolean;
};

// IRangePickerProps extends RangePickerProps, we also add title/required
export type IRangePickerProps = RangePickerProps & {
  title?: string;
  required?: boolean;
};

const { RangePicker: AntRangePicker } = DatePicker;

// ...
const IDatePicker: React.FC<IDatePickerProps> & {
  RangePicker: React.FC<IRangePickerProps>;
} = ({
  className,
  showFooter = false,
  title,
  required,
  placeholder,
  onFocus,
  onBlur,
  value,
  ...props
}) => {
  const { isActive, handleFocus, handleBlur } = useFloatingLabel({
    value,
    onFocus,
    onBlur,
  });

  const displayLabel = title || placeholder;

  // Use empty string to hide placeholder when active (prevents default "Select date" from showing)
  // Check if placeholder is array to avoid errors, though for single picker it should be string
  const actualPlaceholder = isActive ? '' : placeholder || title;

  return (
    <FloatingLabel
      label={displayLabel}
      required={required}
      isActive={isActive}
      className={className}>
      <DatePicker
        classNames={{ popup: { root: styles.IDatePickerPopup } }}
        className={[styles.datePickerInput].join(' ')}
        placeholder={actualPlaceholder}
        value={value}
        onFocus={handleFocus}
        onBlur={handleBlur}
        suffixIcon={<IIcon className={styles.icon} name="calendar-default" />}
        {...props}
      />
    </FloatingLabel>
  );
};

const IRangePicker: React.FC<IRangePickerProps> = ({
  className,
  title,
  required,
  placeholder,
  onFocus,
  onBlur,
  value,
  ...props
}) => {
  const { isActive, handleFocus, handleBlur } = useFloatingLabel({
    value,
    onFocus,
    onBlur,
    checkHasValue: val => Array.isArray(val) && (!!val[0] || !!val[1]),
  });

  const displayLabel = title;
  const actualPlaceholder = isActive
    ? (['', ''] as [string, string])
    : placeholder || (title ? [title, title] : undefined);

  return (
    <FloatingLabel
      label={displayLabel}
      required={required}
      isActive={isActive}
      className={className}>
      <AntRangePicker
        classNames={{ popup: { root: styles.IRangePickerPopup } }}
        className={styles.rangePickerInput}
        value={value}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder={actualPlaceholder}
        separator={<div className={styles.calendarSeparator}>-</div>}
        suffixIcon={<IIcon className={styles.icon} name="calendar-default" />}
        {...props}
      />
    </FloatingLabel>
  );
};

IDatePicker.RangePicker = IRangePicker;

export default IDatePicker;
