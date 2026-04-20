import React from 'react';
import { TimePicker } from 'antd';
import type { TimePickerProps, RangePickerTimeProps } from 'antd/es/time-picker';
import type { Dayjs } from 'dayjs';

import styles from './index.module.less';

import IIcon from '@/components/General/i-icon';

export type ITimePickerProps = TimePickerProps & {
  showFooter?: boolean;
};


export type ITimeRangePickerProps = RangePickerTimeProps<Dayjs>;

const { RangePicker: AntRangePicker } = TimePicker;

const ITimePicker: React.FC<ITimePickerProps> & {
  RangePicker: React.FC<ITimeRangePickerProps>;
} = ({
  className,
  showFooter = false,
  popupClassName,
  onSelect,
  onChange,
  value,
  defaultValue,
  // format = 'h:mm:ss A',
  // format = 'h:mm:ss',
  format = 'h:mm',
  popupStyle,
  ...props
}) => {
  const [displayValue, setDisplayValue] = React.useState<Dayjs | null>(
    value || defaultValue || null,
  );

  React.useEffect(() => {
    if (value !== undefined) {
      setDisplayValue(value);
    }
  }, [value]);

  const handleSelect = (val: Dayjs) => {
    setDisplayValue(val);
    onSelect?.(val);
  };

  const handleChange = (val: Dayjs | null, dateString: string | string[]) => {
    if (value === undefined) {
      setDisplayValue(val);
    }
    onChange?.(val as any, dateString as any);
  };

  const timeFormat = typeof format === 'string' ? format : 'h:mm:ss A';
  const displayString = displayValue
    ? displayValue.format(timeFormat)
    : '';

  const extendedPopupStyle = {
    ...popupStyle,
    ['--time-picker-current-value' as any]: `"${displayString}"`,
  };

  return (
    <TimePicker
      className={[styles.ITimePicker, className || ''].join(' ')}
      popupClassName={[styles.ITimePickerPopup, popupClassName || ''].join(' ')}
      onSelect={handleSelect}
      onChange={handleChange}
      value={value}
      defaultValue={defaultValue}
      format={format}
      popupStyle={extendedPopupStyle}
     suffixIcon={<IIcon className={styles.icon} name="calendar-default" />}
      styles={{
        popup: {
          root: {
            ...extendedPopupStyle,
          },
        },
      }}
      {...props}
    />
  );
};

const IRangePicker: React.FC<ITimeRangePickerProps> = ({ className, popupClassName, ...props }) => {
  return (
    <AntRangePicker
      className={[styles.ITimeRangePicker, className || ''].join(' ')}
      popupClassName={[styles.ITimeRangePickerPopup, popupClassName || ''].join(' ')}
      {...props}
      suffixIcon={<IIcon className={styles.icon} name="calendar-default" />}
    />
  );
};

ITimePicker.RangePicker = IRangePicker;

export default ITimePicker;
