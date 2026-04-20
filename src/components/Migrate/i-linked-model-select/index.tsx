import { useEffect, useMemo, useRef, useState } from 'react';
import { Popover } from 'antd';
import IIcon from '@/components/General/i-icon';
import styles from './index.module.less';

export interface ILinkedModelOption {
  label: string;
  value: string;
  description?: string;
}

export interface ILinkedModelGroup {
  label: string;
  value: string;
  options: ILinkedModelOption[];
}

export type ILinkedModelValue = Partial<Record<string, string[]>>;

export interface ILinkedModelSelectProps {
  /** 展示在触发器上的标签 */
  labelName: string;
  /** 唯一 key，便于回调时识别 */
  keyName: string;
  /** 分组选项，例如不同币种 */
  groups: ILinkedModelGroup[];
  /** 已选的模型，key 为分组 value，value 为模型 value */
  value?: ILinkedModelValue;
  /** 选择变化回调，仅在弹窗关闭或主动清空时触发 */
  onChange?: ({
    keyName,
    value,
  }: {
    keyName: string;
    value: ILinkedModelValue;
  }) => void;
}

const arraysEqual = (a: string[] = [], b: string[] = []) => {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((value, index) => value === sortedB[index]);
};

const mapsEqual = (a: ILinkedModelValue = {}, b: ILinkedModelValue = {}) => {
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every(key => arraysEqual(a[key], b[key]));
};

const MAX_DISPLAY_COUNT = 3;

const ILinkedModelSelect: React.FC<ILinkedModelSelectProps> = ({
  labelName,
  keyName,
  groups,
  value,
  onChange,
}) => {
  const [open, setOpen] = useState(false);
  const [selectedMap, setSelectedMap] = useState<ILinkedModelValue>(
    () => value || {},
  );
  const [activeGroup, setActiveGroup] = useState<string>(
    () => groups[0]?.value || '',
  );
  const prevValuesRef = useRef<ILinkedModelValue>({});

  useEffect(() => {
    if (value) {
      setSelectedMap(value);
    } else {
      setSelectedMap({});
    }
  }, [value]);

  useEffect(() => {
    if (!groups.find(group => group.value === activeGroup)) {
      setActiveGroup(groups[0]?.value || '');
    }
  }, [activeGroup, groups]);

  const selectedLabels = useMemo(() => {
    return groups.flatMap(group => {
      const selectedValues = selectedMap[group.value];
      if (!selectedValues || selectedValues.length === 0) return [];
      return selectedValues
        .map(
          selectedValue =>
            group.options.find(option => option.value === selectedValue)?.label,
        )
        .filter((label): label is string => Boolean(label));
    });
  }, [groups, selectedMap]);

  const hasSelection = selectedLabels.length > 0;

  const summaryText =
    selectedLabels.length <= MAX_DISPLAY_COUNT
      ? selectedLabels.join(', ')
      : `${selectedLabels.slice(0, MAX_DISPLAY_COUNT).join(', ')}, +${selectedLabels.length - MAX_DISPLAY_COUNT}`;

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) {
      prevValuesRef.current = { ...selectedMap };
      return;
    }

    if (!mapsEqual(selectedMap, prevValuesRef.current)) {
      onChange?.({
        keyName,
        value: selectedMap,
      });
    }
  };

  const handleSelectOption = (groupValue: string, optionValue: string) => {
    setSelectedMap(prev => {
      const next = { ...prev };
      const currentValues = next[groupValue] ?? [];
      const isSelected = currentValues.includes(optionValue);
      const updatedValues = isSelected
        ? currentValues.filter(value => value !== optionValue)
        : [...currentValues, optionValue];
      if (updatedValues.length > 0) {
        next[groupValue] = updatedValues;
      } else {
        delete next[groupValue];
      }
      return next;
    });
  };

  const handleClear = (event: React.MouseEvent<HTMLSpanElement>) => {
    event.stopPropagation();
    setSelectedMap({});
    onChange?.({
      keyName,
      value: {},
    });
  };

  const currentGroup = groups.find(group => group.value === activeGroup);
  const currentOptions = currentGroup?.options ?? [];
  const currentSelectedValues = selectedMap[activeGroup] ?? [];

  const content = (
    <div className={styles.dropdownContent}>
      <div className={styles.groupList}>
        <div className={styles.groupListScroll}>
          {groups.map(group => {
            const isActive = group.value === activeGroup;
            return (
              <div
                key={group.value}
                className={
                  styles.groupItem +
                  (isActive ? ' ' + styles.groupItemActive : '')
                }
                onClick={() => setActiveGroup(group.value)}>
                <span className={styles.groupLabel}>{group.label}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className={styles.optionList}>
        {currentOptions.map(option => {
          const isSelected = currentSelectedValues.includes(option.value);
          return (
            <div
              key={option.value}
              className={styles.optionItem}
              onClick={() => handleSelectOption(activeGroup, option.value)}>
              <div className={styles.optionText}>
                <span
                  className={[
                    styles.optionLabel,
                    isSelected ? styles.optionLabelSelected : '',
                  ].join(' ')}>
                  {option.label}
                </span>
                {option.description ? (
                  <span className={styles.optionDescription}>
                    {option.description}
                  </span>
                ) : null}
              </div>
              {isSelected && (
                <IIcon
                  name="check-regular"
                  className={styles.optionCheckIcon}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <Popover
      trigger="click"
      placement="bottomLeft"
      arrow={false}
      open={open}
      onOpenChange={handleOpenChange}
      rootClassName={styles.customerPopover}
      content={content}>
      <div
        className={[
          styles.ILinkedModelSelect,
          open ? styles.ILinkedModelSelectWithValue : '',
        ].join(' ')}>
        <span
          className={`${styles.labelName} ${hasSelection ? styles.labelNameWithValue : ''}`}>
          {labelName}
        </span>
        {hasSelection ? (
          <>
            <span className={styles.selectedValuesBox}>
              <span className={styles.summarySeparator}>:</span>
              <span className={styles.selectedValues}>{summaryText}</span>
            </span>
            <IIcon
              name="close"
              className={styles.closeIcon}
              onClick={handleClear}
            />
          </>
        ) : (
          <IIcon name="arrow-down" className={styles.arrowIcon} />
        )}
      </div>
    </Popover>
  );
};

export default ILinkedModelSelect;
