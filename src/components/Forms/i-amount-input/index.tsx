import { InputNumber } from 'antd';
import { useMemo } from 'react';
import type { InputNumberProps } from 'antd';
import IFloatingLabel, {
  useFloatingLabel,
} from '@/components/Forms/i-floating-label';
import { amountFormatter, amountParser } from './formatters';

import styles from './index.module.less';

export interface IAmountInputProps extends Omit<
  InputNumberProps<number>,
  'value' | 'className' | 'style' | 'title' | 'size' | 'formatter' | 'parser'
> {
  title?: string;
  /** 额外的标题内容,支持 React 节点 */
  titleExtra?: React.ReactNode;
  required?: boolean;
  height?: number;
  value?: number;
  className?: string;
  style?: React.CSSProperties;
  suffix?: React.ReactNode;
  /** 是否一直展示label(固定浮动) */
  fixed?: boolean;
  /** 尺寸 */
  size?: 'Regular' | 'Large';
  formatter?: InputNumberProps<number>['formatter'];
  parser?: InputNumberProps<number>['parser'];
}

/** 金额输入框组件,支持千分位格式化和两位小数显示 */
export default function IAmountInput({
  title,
  titleExtra,
  required = false,
  value,
  onChange,
  style = {},
  className,
  height,
  onFocus: onFocusProp,
  onBlur: onBlurProp,
  disabled = false,
  placeholder,
  suffix,
  fixed = false,
  size = 'Regular',
  ...rest
}: IAmountInputProps) {
  // 使用 useFloatingLabel hook 管理浮动标签状态
  const { isActive, handleFocus, handleBlur } = useFloatingLabel({
    value: value !== undefined && value !== null ? String(value) : undefined,
    onFocus: onFocusProp,
    onBlur: onBlurProp,
  });

  // 构建 label 内容
  const labelContent = useMemo(() => {
    if (!title && !titleExtra) return null;
    return (
      <span className={styles.labelContent}>
        {title}
        {titleExtra}
      </span>
    );
  }, [title, titleExtra]);

  return (
    <IFloatingLabel
      label={labelContent}
      required={required}
      isActive={isActive}
      fixed={fixed}
      size={size}>
      <InputNumber<number>
        {...rest}
        className={[styles.IAmountInput, styles[`size${size}`], className].join(
          ' ',
        )}
        value={value}
        style={{ height, width: '100%', ...style }}
        disabled={disabled}
        placeholder={placeholder ?? (isActive ? undefined : title)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChange={onChange}
        formatter={rest.formatter ? rest.formatter : amountFormatter}
        parser={
          (rest.parser ?? amountParser) as InputNumberProps<number>['parser']
        }
        suffix={suffix}
        controls={false}
      />
    </IFloatingLabel>
  );
}
