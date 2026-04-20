import React from 'react';

import IIcon from '@/components/General/i-icon';

import styles from './index.module.less';

export interface IFilterTriggerProps {
  className?: string;
  style?: React.CSSProperties;
  labelName: string;
  keyName?: string;
  /** 仅用于展示的已选文案列表（最多展示 3 个，超出显示 +N） */
  value?: string[];
  onChange?: (params: { keyName?: string; value: string[] }) => void; // 选择变化回调
  onClickTrigger?: (e: React.MouseEvent<HTMLDivElement>) => void; // 点击触发器回调
  /** 是否占满父容器宽度，默认 true；为 false 时自适应内容宽度 */
  fullWidth?: boolean;
  isShowCloseIcon?: boolean;
}

const MAX_DISPLAY_COUNT = 3;

const IFilterTrigger: React.FC<IFilterTriggerProps> = props => {
  const {
    className,
    style,
    labelName,
    keyName,
    value,
    onChange,
    onClickTrigger,
    fullWidth = false,
    isShowCloseIcon = true,
  } = props;

  const selectedValues = value ?? [];

  const handleClear = (e: React.MouseEvent<HTMLSpanElement>) => {
    e.stopPropagation();
    if (selectedValues.length === 0) return;
    // 清除所有筛选条件
    onChange?.({ keyName, value: [] });
  };

  return (
    <>
      <div
        className={[
          styles.selectSearchWrapper,
          !fullWidth && styles.selectSearchWrapperAuto,
        ]
          .filter(Boolean)
          .join(' ')}
        style={style}>
        <div
          className={[styles.selectTrigger, className]
            .filter(Boolean)
            .join(' ')}
          onClick={e => {
            onClickTrigger?.(e);
          }}>
          <span
            className={`${styles.labelName} ${
              selectedValues.length > 0 ? styles.labelNameWithValue : ''
            }`}>
            {labelName}
          </span>

          {selectedValues.length > 0 && (
            <div className={styles.selectedValuesBox}>
              <div
                className={styles.selectedValues}
                style={{ margin: '0 2px 0 1px' }}>
                :
              </div>
              <div className={styles.selectedValues}>
                {selectedValues.length <= MAX_DISPLAY_COUNT
                  ? selectedValues.join(',')
                  : selectedValues.slice(0, MAX_DISPLAY_COUNT).join(',') +
                    `,+${selectedValues.length - MAX_DISPLAY_COUNT}`}
              </div>
              {isShowCloseIcon && (
                <IIcon
                  name="close"
                  className={styles.closeIcon}
                  onClick={handleClear}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default IFilterTrigger;
