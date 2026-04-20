import IInput, { IInputProps } from '@/components/Forms/i-input';
import IIcon from '@/components/General/i-icon';
import { debounce } from 'lodash';
import React, { useEffect, useMemo, useRef, useState } from 'react';

import styles from './index.module.less';

export interface ISearchInputProps extends IInputProps {
  /** 防抖时间，单位毫秒，默认 300ms。设置为 0 则不防抖 */
  debounceTime?: number;
}

/** 搜索输入框，基于 IInput，前置搜索图标 */
export default function ISearchInput(props: ISearchInputProps) {
  const { value, onChange, debounceTime = 500, ...rest } = props;

  // 内部维护 value 状态，以支持防抖时的即时显示
  // 初始化时优先使用 value，其次 defaultValue，最后默认为 ''
  const [innerValue, setInnerValue] = useState<string>(() => {
    if (value !== undefined) return value;
    if (rest.defaultValue !== undefined) return String(rest.defaultValue);
    return '';
  });

  // 当外部 value 变化时，同步到内部
  // 注意：这里需要防止外部传入的旧 value 覆盖了用户正在输入的新 innerValue
  // 但在防抖场景下，通常外部 value 的更新是滞后的，且是由内部触发的，所以同步是必要的。
  // 只有当外部 value 真正发生变化（与当前 innerValue 不一致）时才同步，可以减少不必要的更新，
  // 但 useEffect 本身就是依赖 [value] 的，所以只有 value 变了才执行。
  useEffect(() => {
    if (value !== undefined) {
      setInnerValue(value);
    }
  }, [value]);

  // 使用 ref 保存最新的 onChange 回调，避免闭包问题
  const onChangeRef = useRef(onChange);
  // 每次渲染都更新 ref
  onChangeRef.current = onChange;

  // 创建防抖的 onChange
  const debouncedOnChange = useMemo(() => {
    if (debounceTime <= 0) {
      return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        onChangeRef.current?.(e as any);
      };
    }

    // 创建防抖函数
    const func = debounce(
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        onChangeRef.current?.(e as any);
      },
      debounceTime,
    );

    return func;
  }, [debounceTime]);

  // 清理防抖函数
  useEffect(() => {
    return () => {
      if ((debouncedOnChange as any).cancel) {
        (debouncedOnChange as any).cancel();
      }
    };
  }, [debouncedOnChange]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    // 关键：在 React 异步操作中保留事件对象
    // 虽然 React 17+ 已经不再复用事件对象，但在异步回调（如 debounce）中访问 e.target 仍需谨慎。
    // 为了保险起见，我们调用 e.persist()
    e.persist();

    // 立即更新 UI，保证输入流畅
    setInnerValue(e.target.value);

    // 触发防抖回调
    debouncedOnChange(e);
  };

  return (
    <IInput
      {...rest}
      value={innerValue}
      onChange={handleChange}
      className={[styles.ISearchInput, props.className].join(' ')}
      prefix={
        <IIcon
          name="search"
          style={{
            fontSize: '16px',
            color: 'var(--schemes-neutral-neutral-5)',
            marginRight: '4px',
          }}
        />
      }
    />
  );
}
