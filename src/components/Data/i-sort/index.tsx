import React, { useState, CSSProperties } from 'react';
import IIcon from '../../General/i-icon';

export type SortValue = 'asc' | 'desc' | 'default';
export type SortDirection = 'asc' | 'desc';

export interface ISortProps {
  /** 受控值 */
  value?: SortValue;
  /** 非受控默认值 */
  defaultValue?: SortValue;
  /** 点击方向：先升序还是先降序（默认 asc） */
  direction?: SortDirection;
  /** 状态变化回调 */
  onChange?: (value: SortValue) => void;
  /** 自定义样式 */
  style?: CSSProperties;
  /** 自定义类名 */
  className?: string;
}

const ISort: React.FC<ISortProps> = ({
  value,
  defaultValue = 'default',
  direction = 'asc',
  onChange,
  style,
  className,
}) => {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<SortValue>(defaultValue);
  const currentValue = isControlled ? value : internalValue;

  const handleClick = () => {
    let nextValue: SortValue;
    if (currentValue === 'default') {
      nextValue = direction;
    } else if (currentValue === direction) {
      nextValue = direction === 'asc' ? 'desc' : 'asc';
    } else {
      nextValue = 'default';
    }

    if (!isControlled) {
      setInternalValue(nextValue);
    }
    onChange?.(nextValue);
  };

  const getIconName = () => {
    switch (currentValue) {
      case 'asc':
        return 'sort-icon-ascending';
      case 'desc':
        return 'sort-icon-descending';
      default:
        return 'sort-icon-default';
    }
  };

  return (
    <IIcon
      name={getIconName()}
      onClick={handleClick}
      className={className}
      style={{
        fontSize: 16,
        cursor: 'pointer',
        ...style,
      }}
    />
  );
};

export default ISort;
