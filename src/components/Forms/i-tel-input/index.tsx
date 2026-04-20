import { Input as AntInput, InputProps } from 'antd';
import styles from './index.module.less';
import { useMemo, useCallback, ChangeEvent, useEffect, useRef } from 'react';
import IFloatingLabel, { useFloatingLabel } from '@/components/Forms/i-floating-label';

// 格式化函数：十位数字时 4-3-3，不足十位时从后往前 3位一组
export const formatNumber = (value: string): string => {
  if (!value) return '';
  const digits = value.replace(/[^\d]/g, '');
  const len = digits.length;
  if (len === 0) return '';

  // 强制 4-3-3 格式（仅适用于 10 位数字）
  if (len === 10) {
    return digits.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3');
  }

  // 对于不足 10 位的数字，从后往前每3位一组
  let formatted = '';
  for (let i = 0; i < len; i++) {
    const char = digits[len - 1 - i];
    formatted = char + formatted;

    if (i < len - 1 && (i + 1) % 3 === 0) {
      formatted = ' ' + formatted;
    }
  }
  return formatted;
};

export interface ITelInputProps
  extends Omit<InputProps, 'value' | 'onChange' | 'title' | 'className' | 'style' | 'onFocus' | 'onBlur' | 'size'> {
  title?: string;
  required?: boolean;
  height?: number;
  /** 值为纯数字串（不含空格） */
  value?: string;
  /** onChange 返回的是去除空格后的纯数字串 */
  onChange?: (val: string) => void;
  className?: string;
  style?: React.CSSProperties;
  onFocus?: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  placeholder?: string;
  /** 是否一直展示label（固定浮动） */
  fixed?: boolean;
  /** 尺寸 */
  size?: 'Regular' | 'Large';
}

/** 电话号码输入框 格式：10位时 4-3-3，不足10位时从后往前3位分组 */
export default function ITelInput({
  title,
  required = false,
  value,
  onChange,
  style = {},
  className,
  height,
  onFocus: onFocusProp,
  onBlur: onBlurProp,
  maxLength = 10,
  disabled,
  placeholder,
  fixed = false,
  size = 'Regular',
  ...rest
}: ITelInputProps) {
  // 使用 useFloatingLabel hook 管理浮动标签状态
  const { isActive, handleFocus, handleBlur, focused } = useFloatingLabel({
    value,
    onFocus: onFocusProp,
    onBlur: onBlurProp,
  });

  // 使用 useRef 存储 DOM 引用和上一次的纯数字值
  const inputRef = useRef<any>(null);
  const stateRef = useRef({
    lastRawValue: (value || '').toString().replace(/[^\d]/g, ''),
    cursorOffset: 0,
  });

  const currentRawValue = useMemo(() => {
    return (value || '').toString().replace(/[^\d]/g, '');
  }, [value]);

  // 渲染时展示格式化后的值
  const formattedDisplayValue = formatNumber(currentRawValue);

  // 格式化输入逻辑
  const handleInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const input = e.target;
      const prevFormattedCursor = input.selectionStart || 0;

      let newRawValue = input.value.replace(/[^\d]/g, '');

      if (newRawValue.length > maxLength) {
        newRawValue = newRawValue.substring(0, maxLength);
      }

      const prevFormattedSubstring = input.value.substring(0, prevFormattedCursor);
      const prevRawCursor = prevFormattedSubstring.replace(/[^\d]/g, '').length;

      stateRef.current.lastRawValue = newRawValue;
      stateRef.current.cursorOffset = prevRawCursor;

      onChange?.(newRawValue);
    },
    [onChange, maxLength],
  );

  // 强制设置光标位置
  useEffect(() => {
    const inputElement = inputRef.current?.input;
    if (inputElement && focused) {
      const rawCursor = stateRef.current.cursorOffset;
      const currentRaw = stateRef.current.lastRawValue;
      const rawSubstring = currentRaw.substring(0, rawCursor);
      const formattedSubstring = formatNumber(rawSubstring);
      const targetPosition = formattedSubstring.length;
      inputElement.setSelectionRange(targetPosition, targetPosition);
    }
  }, [formattedDisplayValue, focused]);

  // 最大长度（包括空格）：10位数字 + 2个空格 = 12
  const maxFormattedLength = 12;

  return (
    <IFloatingLabel
      label={title}
      required={required}
      isActive={isActive}
      fixed={fixed}
      className={`${styles.inputWrapper}${className ? ` ${className}` : ''}`}
      size={size}
    >
      <AntInput
        {...rest}
        className={[styles.ITelInput, styles[`size${size}`], className].join(' ')}
        value={formattedDisplayValue}
        style={{ height, ...style }}
        ref={inputRef}
        disabled={disabled}
        maxLength={maxFormattedLength}
        placeholder={placeholder ?? (isActive ? undefined : title)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChange={handleInputChange}
        type="tel"
      />
    </IFloatingLabel>
  );
}
