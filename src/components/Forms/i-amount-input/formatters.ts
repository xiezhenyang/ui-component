/**
 * 金额格式化器 - 用于 InputNumber 组件
 * 输入时添加千分位逗号,失焦时强制显示两位小数
 * @param value 输入的值
 * @param info 格式化信息
 * @returns 格式化后的字符串
 * @example
 * amountFormatter(1234567.89, { userTyping: true }) // "1,234,567.89"
 * amountFormatter(1234567.89, { userTyping: false }) // "1,234,567.89"
 * amountFormatter(100, { userTyping: false }) // "100.00"
 */
export const amountFormatter = (
  value: number | string | undefined,
  info?: { userTyping?: boolean },
): string => {
  if (value === undefined || value === null || value === '') return '';

  // During typing, only add commas, do not force decimals
  if (info?.userTyping) {
    const [start, end] = `${value}`.split('.');
    const v = start.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return end !== undefined ? `${v}.${end}` : v;
  }

  // On blur / initial render, force 2 decimals
  const val = parseFloat(`${value}`);
  if (isNaN(val)) return '';
  const [start, end] = val.toFixed(2).split('.');
  const v = start.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${v}.${end}`;
};

/**
 * 金额解析器 - 用于 InputNumber 组件
 * 移除千分位逗号和货币符号,返回纯数字
 * @param value 格式化的金额字符串
 * @returns 解析后的数字
 * @example
 * amountParser('1,234,567.89') // 1234567.89
 * amountParser('$1,234.56') // 1234.56
 */
export const amountParser = (value: string | undefined): number | undefined => {
  if (!value) return undefined;
  const parsed = value.replace(/\$\s?|(,*)/g, '');
  return parsed === '' ? undefined : (parsed as unknown as number);
};
