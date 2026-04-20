import { useState, useMemo, useCallback } from 'react';

/**
 * 为了兼容各种组件的事件类型（如 Select, DatePicker 可能传递不同的参数），
 * 这里使用 any[] 来接收参数。
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyObject = any;

export interface UseFloatingLabelProps {
  /**
   * 组件当前的值。
   * 用于判断输入框是否非空。
   */
  value: unknown;

  /**
   * 聚焦时的回调函数。
   * 即使组件内部处理了聚焦状态，也应将事件向外传递。
   */
  onFocus?: (...args: AnyObject[]) => void;

  /**
   * 失焦时的回调函数。
   */
  onBlur?: (...args: AnyObject[]) => void;

  /**
   * 自定义判断“是否有值”的逻辑。
   * 默认情况下，会检查 !!value 或数组长度。
   * 对于像 RangePicker 这样的复杂组件，可以传入自定义逻辑。
   */
  checkHasValue?: (value: unknown) => boolean;
}

/**
 * useFloatingLabel Hook
 *
 * 用于管理浮动标签（Floating Label）的交互逻辑。
 * 它主要负责：
 * 1. 维护组件的聚焦状态 (focused)。
 * 2. 判断组件是否有值 (hasValue)。
 * 3. 综合聚焦和有值状态，计算是否处于“激活”状态 (isActive)。
 *    激活状态下，标签会浮动到左上角。
 */
export function useFloatingLabel({ value, onFocus, onBlur, checkHasValue }: UseFloatingLabelProps) {
  const [focused, setFocused] = useState(false);

  // 计算是否有值
  const hasValue = useMemo(() => {
    // 1. 如果提供了自定义检查逻辑，优先使用
    if (checkHasValue) {
      return checkHasValue(value);
    }
    
    // 2. 如果是数组（例如 Select 多选、RangePicker），检查内容是否有值
    if (Array.isArray(value)) {
        // 简单判断数组是否有长度，并且其中至少有一个真值
        // (适配 Select 多选的 string[] 和 RangePicker 的 [start, end])
        return value.length > 0 && value.some((v: unknown) => !!v);
    }

    // 3. 默认检查真值
    return !!value;
  }, [value, checkHasValue]);

  // 只要 聚焦 或 有值，就视为激活状态
  const isActive = useMemo(() => focused || hasValue, [focused, hasValue]);

  /**
   * 处理聚焦事件
   * 设置内部 focused 状态为 true，并透传事件
   */
  const handleFocus = useCallback((...args: AnyObject[]) => {
    setFocused(true);
    onFocus?.(...args);
  }, [onFocus]);

  /**
   * 处理失焦事件
   * 设置内部 focused 状态为 false，并透传事件
   */
  const handleBlur = useCallback((...args: AnyObject[]) => {
    setFocused(false);
    onBlur?.(...args);
  }, [onBlur]);

  return {
    focused,
    hasValue,
    isActive,
    handleFocus,
    handleBlur,
  };
}
