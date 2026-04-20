import { Input as AntInput, InputProps } from 'antd';
import { useMemo, useCallback, ChangeEvent, useEffect, useRef } from 'react';
import IFloatingLabel, { useFloatingLabel } from '@/components/Forms/i-floating-label';
import styles from './index.module.less';

// === 格式化函数：对 数字 和 字母-数字字符 进行分组 ===
// 10位（数字+字母）时 4-3-3，不足十位时从后往前 3位一组
export const formatAlphanumeric = (value: string): string => {
  if (!value) return '';
  // 1. 只保留数字和字母 (作为有效字符进行分组)
  const cleanChars = value.replace(/[^a-zA-Z0-9]/g, '');
  const len = cleanChars.length;
  if (len === 0) return '';

  // 强制 4-3-3 格式（仅适用于 10 位有效字符）
  if (len === 10) {
    return cleanChars.replace(/^([a-zA-Z0-9]{4})([a-zA-Z0-9]{3})([a-zA-Z0-9]{3})$/, '$1 $2 $3');
  }

  // 2. 对于不足 10 位的有效字符，沿用从后往前每3位一组的逻辑
  let formatted = '';
  for (let i = 0; i < len; i++) {
    const char = cleanChars[len - 1 - i];
    formatted = char + formatted;

    if (i < len - 1 && (i + 1) % 3 === 0) {
      formatted = ' ' + formatted;
    }
  }
  return formatted;
};

export interface IMixedInputProps
  extends Omit<
    InputProps,
    'value' | 'onChange' | 'title' | 'className' | 'style' | 'onFocus' | 'onBlur' | 'maxLength' | 'size'
  > {
  title?: string;
  required?: boolean;
  height?: number;
  /** 值为纯字母数字串（不含空格） */
  value?: string;
  /** onChange 返回的是去除空格和特殊字符后的纯净字母数字串 */
  onChange?: (val: string) => void;
  className?: string;
  style?: React.CSSProperties;
  onFocus?: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  /** 最大有效字符长度，默认 10 */
  maxLength?: number;
  /** 是否一直展示label（固定浮动） */
  fixed?: boolean;
  /** 尺寸 */
  size?: 'Regular' | 'Large';
  /** 是否显示左上角标题，默认为 true */
  showTitle?: boolean;
}

/** 字母数字混合输入框 格式：10位时 4-3-3，不足10位时从后往前3位分组 */
export default function IMixedInput({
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
  fixed = false,
  size = 'Regular',
  showTitle = true,
  ...rest
}: IMixedInputProps) {
  // 使用 useFloatingLabel hook 管理浮动标签状态
  const { isActive, handleFocus, handleBlur, focused } = useFloatingLabel({
    value,
    onFocus: onFocusProp,
    onBlur: onBlurProp,
  });

  // 引用和状态存储
  const inputRef = useRef<any>(null);
  const stateRef = useRef({
    lastCleanValue: (value || '').toString().replace(/[^a-zA-Z0-9]/g, ''),
    cursorOffset: 0,
  });

  // 计算当前纯净值（只保留数字和字母）
  const currentCleanValue = useMemo(() => {
    let raw = (value || '').toString().replace(/[^a-zA-Z0-9]/g, '');
    return maxLength ? raw.substring(0, maxLength) : raw;
  }, [value, maxLength]);

  // 计算展示值 (应用格式化)
  const formattedDisplayValue = useMemo(() => {
    return formatAlphanumeric(currentCleanValue);
  }, [currentCleanValue]);

  // 格式化输入逻辑
  const handleInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const input = e.target;
      const prevFormattedCursor = input.selectionStart || 0;
      let newRawValue = input.value;

      // 清理输入值
      newRawValue = newRawValue.replace(/[^a-zA-Z0-9]/g, '');

      // 限制长度
      if (maxLength && newRawValue.length > maxLength) {
        newRawValue = newRawValue.substring(0, maxLength);
      }

      // 计算光标位置
      const prevFormattedSubstring = input.value.substring(0, prevFormattedCursor);
      const prevCleanCursor = prevFormattedSubstring.replace(/[^a-zA-Z0-9]/g, '').length;

      stateRef.current.lastCleanValue = newRawValue;
      stateRef.current.cursorOffset = prevCleanCursor;

      onChange?.(newRawValue);
    },
    [onChange, maxLength],
  );

  // 强制设置光标位置
  useEffect(() => {
    const inputElement = inputRef.current?.input;
    if (inputElement && focused) {
      const cleanCursor = stateRef.current.cursorOffset;
      const currentClean = stateRef.current.lastCleanValue;
      const cleanSubstring = currentClean.substring(0, cleanCursor);
      const formattedSubstring = formatAlphanumeric(cleanSubstring);
      const targetPosition = formattedSubstring.length;
      inputElement.setSelectionRange(targetPosition, targetPosition);
    }
  }, [formattedDisplayValue, focused]);

  // 计算 Antd Input 的 maxLength 属性
  const antDMaxLength = useMemo(() => {
    if (maxLength === 10) {
      return 12;
    }
    return maxLength + Math.floor((maxLength - 1) / 3);
  }, [maxLength]);

  return (
    <IFloatingLabel
      label={showTitle ? title : undefined}
      required={required}
      isActive={isActive}
      fixed={fixed}
      size={size}
      className={`${styles.inputWrapper}${className ? ` ${className}` : ''}`}
    >
      <AntInput
        {...rest}
        className={[styles.IMixedInput, styles[`size${size}`], className].join(' ')}
        value={formattedDisplayValue}
        style={{ height, ...style }}
        ref={inputRef}
        disabled={disabled}
        maxLength={antDMaxLength}
        placeholder={isActive ? undefined : title}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChange={handleInputChange}
        type="text"
      />
    </IFloatingLabel>
  );
}
