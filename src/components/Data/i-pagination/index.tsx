import { Pagination, Popover } from 'antd';
import { useState } from 'react';

import styles from './index.module.less';
import IButton from '@/components/Navigation/i-button';
import IIcon from '@/components/General/i-icon';

export interface IPaginationProps {
  current: number;
  pageSize?: number;
  pageSizeOptions?: number[];
  total?: number;
  mode?: 'default' | 'simple' | 'cursor' | 'cursor-simple';
  onChange?: (current: number, pageSize: number) => void;
  className?: string;
  style?: React.CSSProperties;
  showLessItems?: boolean;
  /** 游标分页专用：当前页实际返回的数据条数，大于 pageSize 时允许翻下一页 */
  currentNumber?: number;
}

const IPagination: React.FC<IPaginationProps> = props => {
  const {
    current,
    pageSize: propPageSize,
    pageSizeOptions = [5, 10, 20, 30, 50],
    total,
    mode = 'default',
    onChange,
    className,
    style,
    showLessItems,
    currentNumber,
  } = props;

  const [internalPageSize, setInternalPageSize] = useState(20);
  const [popoverOpen, setPopoverOpen] = useState(false);

  const pageSize = propPageSize ?? internalPageSize;

  const isCursorMode = mode === 'cursor' || mode === 'cursor-simple';
  const isCursorPrevDisabled = current === 1;
  const isCursorNextDisabled =
    currentNumber === undefined || currentNumber <= pageSize;

  const handleCursorPrev = () => {
    onChange?.(current - 1, pageSize);
  };

  const handleCursorNext = () => {
    onChange?.(current + 1, pageSize);
  };

  const handlePageSizeChange = (size: number) => {
    setPopoverOpen(false);
    if (propPageSize === undefined) {
      setInternalPageSize(size);
    }
    onChange?.(1, size);
  };

  return (
    <div className={`${styles.paginationBox} ${className || ''}`} style={style}>
      {mode === 'default' && (
        <div className={styles.paginationLeft}>
          <span>Showing</span>
          <Popover
            overlayClassName={styles.pageSizePopover}
            arrow={false}
            placement="bottomLeft"
            open={popoverOpen}
            onOpenChange={setPopoverOpen}
            content={
              <div>
                {pageSizeOptions.map(size => (
                  <div
                    key={size}
                    className={styles.pageSizeItem}
                    onClick={() => handlePageSizeChange(size)}>
                    {size} / page
                  </div>
                ))}
              </div>
            }>
            <div className={styles.switchPageSizeButton}>
              <span className={styles.switchPageSizeButtonText}>
                {pageSize}
              </span>
              <IIcon
                name="caret-down-regular"
                className={styles.switchPageSizeButtonIcon}></IIcon>
            </div>
          </Popover>
          <span className={styles.paginationTotalText}>of {total} items</span>
        </div>
      )}
      {mode === 'simple' && (
        <div className={styles.paginationLeftSimple}>
          <span>Total {total} items</span>
        </div>
      )}
      {isCursorMode && (
        <div className={styles.cursorLeft}>
          <span>Page {current}</span>
          {mode === 'cursor' && (
            <>
              <span className={styles.cursorDot}>·</span>
              <span>Showing {pageSize} items</span>
            </>
          )}
        </div>
      )}
      {!isCursorMode && (
        <Pagination
          current={current}
          pageSize={pageSize}
          total={total}
          showSizeChanger={false}
          showLessItems={showLessItems}
          className={styles.pagination}
          onChange={onChange}
        />
      )}
      {isCursorMode && (
        <div className={styles.cursorButtons}>
          <IButton
            variant="text-secondary"
            size="small"
            icon="caret-left-regular"
            iconPosition="start"
            style={{ width: '71px', height: '34px' }}
            disabled={isCursorPrevDisabled}
            onClick={handleCursorPrev}>
            Prev
          </IButton>
          <IButton
            variant="text-secondary"
            size="small"
            icon="caret-right-regular"
            iconPosition="end"
            style={{ width: '71px', height: '34px' }}
            disabled={isCursorNextDisabled}
            onClick={handleCursorNext}>
            Next
          </IButton>
        </div>
      )}
    </div>
  );
};

export default IPagination;
