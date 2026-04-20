import { Popover } from 'antd';
import { CheckOutlined } from '@ant-design/icons';
import { useEffect, useRef, useState } from 'react';
import styles from './index.module.less';
import IIcon from '@/components/General/i-icon';

export interface FilterSelectOption {
  label: string;
  value: string;
}

export interface FilterSelectProps {
  options: FilterSelectOption[];
  value?: string[];
  onChange?: (value: string[]) => void;
  multiple?: boolean; //true支持多选  false 单选
}

const IFilterSelect: React.FC<FilterSelectProps> = ({
  options,
  value,
  onChange,
  multiple,
}) => {
  const [open, setOpen] = useState(false);
  const [selectedValues, setSelectedValues] = useState<string[]>(value ?? []);
  const prevValuesRef = useRef<string[]>([]);

  const arraysEqual = (a: string[], b: string[]) => {
    if (a.length !== b.length) return false;
    const sortedA = [...a].sort();
    const sortedB = [...b].sort();
    return sortedA.every((val, idx) => val === sortedB[idx]);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) {
      prevValuesRef.current = [...selectedValues];
      return;
    }

    if (!arraysEqual(selectedValues, prevValuesRef.current)) {
      onChange?.(selectedValues);
    }
  };

  const handleItemClick = (itemValue: string) => {
    let newSelectedValues: string[] = [];
    const isSelected = selectedValues.includes(itemValue);

    if (multiple === false) {
      // 单选模式 (multiple === false)
      if (isSelected) {
        // 如果已选中，则取消选中 (结果为 [])
        newSelectedValues = selectedValues.filter(v => v !== itemValue);
      } else {
        // 如果未选中，则将其设为唯一选中项 ([itemValue])
        newSelectedValues = [itemValue];
      }
    } else {
      // 多选模式 (multiple === true)
      newSelectedValues = isSelected
        ? selectedValues.filter(v => v !== itemValue)
        : [...selectedValues, itemValue];
    }

    setSelectedValues(newSelectedValues);
  };

  useEffect(() => {
    if (!value) return;
    setSelectedValues(value);
  }, [value]);

  const hasSelection = selectedValues.length > 0;

  return (
    <Popover
      placement="bottomLeft"
      rootClassName={styles.customerPopover}
      open={open}
      onOpenChange={handleOpenChange}
      trigger="click"
      arrow={false}
      content={
        <div>
          {options.map(item => {
            const isSelected = selectedValues.includes(item.value);
            return (
              <div
                key={item.value}
                className={styles.popoverItem}
                onClick={() => handleItemClick(item.value)}>
                <span>{item.label}</span>
                {isSelected && (
                  <CheckOutlined
                    style={{
                      fontSize: '14px',
                      color: 'var(--schemes-primary-primary)',
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      }>
      <div
        className={[styles.trigger, hasSelection && styles.triggerActive].join(
          ' ',
        )}>
        <IIcon
          name="filter"
          className={styles.filterIcon}
          style={
            hasSelection
              ? { color: 'var(--schemes-primary-primary)', fontSize: 20 }
              : {
                  color: 'var(--schemes-background-on-background)',
                  fontSize: 20,
                }
          }
        />
      </div>
    </Popover>
  );
};

export default IFilterSelect;
