import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Popover } from 'antd';
import { CloseOutlined } from '@ant-design/icons';

import IIcon from '@/components/General/i-icon';
import styles from './index.module.less';

export interface IRoundSelectProps {
  options: {
    label: string;
    value: string | boolean;
  }[];
  labelName: string;
  keyName: string;
  onChange?: ({ keyName, value }: { keyName: string; value: string[] }) => void;
  value?: string[];
  mode?: 'multiple' | 'single';
}

const MAX_DISPLAY_COUNT = 3;

const IRoundSelect: React.FC<IRoundSelectProps> = ({
  options,
  labelName,
  keyName,
  value,
  onChange,
  mode = 'multiple',
}) => {
  const [open, setOpen] = useState(false);
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  // 保存上一次打开 popover 时的值,用于比较是否真正变化
  const prevValuesRef = useRef<string[]>([]);

  const optionsMap = useMemo(() => {
    return new Map(options.map(opt => [String(opt.value), opt.label]));
  }, [options]);

  // 比较两个数组是否相等（忽略顺序）
  const arraysEqual = (a: string[], b: string[]): boolean => {
    if (a.length !== b.length) return false;
    const sortedA = [...a].sort();
    const sortedB = [...b].sort();
    return sortedA.every((val, index) => val === sortedB[index]);
  };

  const onOpenChange = (open: boolean) => {
    setOpen(open);
    if (open) {
      // 打开时，记录当前值作为基准
      prevValuesRef.current = [...selectedValues];
    } else {
      // 关闭时，只有值真正变化了才触发 change
      if (!arraysEqual(selectedValues, prevValuesRef.current)) {
        onChange?.({
          keyName,
          value: selectedValues,
        });
      }
    }
  };

  // 点击选项
  const handleItemClick = (itemValue: string) => {
    // 单选时直接替换并关闭弹层，多选时切换选中
    const newSelectedValues =
      mode === 'single'
        ? [itemValue]
        : selectedValues.includes(itemValue)
          ? selectedValues.filter(v => v !== itemValue) // 取消选中
          : [...selectedValues, itemValue]; // 添加选中

    setSelectedValues(newSelectedValues);

    if (mode === 'single') {
      onChange?.({
        keyName,
        value: newSelectedValues,
      });
      setOpen(false);
    }
  };

  // 清空值
  const handleCloseClick = (e: React.MouseEvent<HTMLSpanElement>) => {
    e.stopPropagation();
    setSelectedValues([]);
    onChange?.({
      keyName,
      value: [],
    });
  };

  // 同步外部 value 到内部状态
  useEffect(() => {
    if (value !== undefined) {
      setSelectedValues(value);
    }
  }, [value]);

  return (
    <Popover
      placement="bottomLeft"
      rootClassName={styles.customerPopover}
      onOpenChange={onOpenChange}
      content={
        <>
          <div className={styles.popoverPlaceholder}></div>
          <div className={styles.popoverContent}>
            {options.map(item => {
              const itemValue = String(item.value);
              const isSelected = selectedValues.includes(itemValue);
              return (
                <div
                  key={itemValue}
                  className={styles.popoverItem}
                  onClick={() => handleItemClick(itemValue)}>
                  <span
                    className={
                      isSelected ? styles.popoverItemTextSelected : ''
                    }>
                    {item.label}
                  </span>
                  {isSelected && (
                    <IIcon
                      name="check-regular"
                      style={{
                        fontSize: '20px',
                        color: 'var(--schemes-primary-primary,#338cff)',
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
          <div className={styles.popoverPlaceholder}></div>
        </>
      }
      trigger="click"
      arrow={false}>
      <div
        className={[
          styles.IRoundSelectBox,
          open && styles.IRoundSelectBoxActive,
        ].join(' ')}>
        <span
          className={`${styles.labelName} ${selectedValues.length > 0 ? styles.labelNameWithValue : ''}`}>
          {labelName}
        </span>
        {/* 已选值 */}
        {selectedValues.length > 0 && (
          <div className={styles.selectedValuesBox}>
            <div
              className={styles.selectedValues}
              style={{ margin: '0 2px 0 1px' }}>
              :
            </div>
            <div className={styles.selectedValues}>
              {selectedValues.length <= MAX_DISPLAY_COUNT
                ? selectedValues.map(v => optionsMap.get(v) || v).join(',')
                : selectedValues
                    .slice(0, MAX_DISPLAY_COUNT)
                    .map(v => optionsMap.get(v) || v)
                    .join(',') +
                  `,+${selectedValues.length - MAX_DISPLAY_COUNT}`}
            </div>
            <IIcon
              name="close"
              className={styles.closeIcon}
              onClick={handleCloseClick}
            />
          </div>
        )}
        {/* 无值时显示的箭头 */}
        {selectedValues.length === 0 && (
          <IIcon name="arrow-down" className={styles.arrowIcon} />
        )}
      </div>
    </Popover>
  );
};

export default IRoundSelect;
