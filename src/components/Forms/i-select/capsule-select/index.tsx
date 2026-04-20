import React from 'react';
import { Select, Spin, type SelectProps } from 'antd';
import IIcon from '@/components/General/i-icon';
import SelectDefaultNotData from '../select-default-not-data';
import basicsStyles from '../basics-select/index.module.less';
import styles from './index.module.less';

export interface CapsuleSelectProps extends Omit<SelectProps, 'size'> {
  /** 自定义样式 */
  style?: React.CSSProperties;
  /** 自定义类名 */
  className?: string;
  /** 图标大小 */
  iconSize?: number;
  /** 尺寸大小 */
  size?: 'Small' | 'Regular' | 'Large';
}

const CapsuleSelect: React.FC<CapsuleSelectProps> = ({
  className,
  suffixIcon,
  notFoundContent,
  placeholder,
  loading,
  disabled,
  onChange,
  style,
  iconSize = 18,
  size = 'Small',
  ...props
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const selectRef = React.useRef<any>(null);

  const handleOpenChange = React.useCallback((open: boolean) => {
    setIsOpen(open);
    if (!open) {
      // 点击胶囊关闭时 Select 仍可能保持 focused，主动 blur 以回到默认态
      setTimeout(() => {
        selectRef.current?.blur();
      }, 0);
    }
  }, []);

  const handleChange = React.useCallback(
    (value: any, option?: any) => {
      onChange?.(value, option);
      // 在下一次事件循环让 Select 失去焦点
      setTimeout(() => {
        selectRef.current?.blur();
      }, 0);
    },
    [onChange],
  );

  const sizeClassName =
    size === 'Small'
      ? styles.sizeSmall
      : size === 'Large'
        ? styles.sizeLarge
        : styles.sizeRegular;

  return (
    <div className={`${styles.capsuleSelect} ${sizeClassName}`}>
      <Select
        ref={selectRef}
        {...props}
        disabled={disabled}
        listHeight={396}
        listItemHeight={44}
        virtual={false}
        classNames={{ popup: { root: basicsStyles.dropdown } }}
        placeholder={placeholder}
        onOpenChange={handleOpenChange}
        onChange={handleChange}
        className={className}
        style={style}
        suffixIcon={
          loading ? (
            <Spin size="small" />
          ) : (
            suffixIcon || (
              <IIcon
                name={isOpen ? 'caret-up-regular' : 'caret-down-regular'}
                className={styles.suffixIcon}
                style={{ fontSize: iconSize }}
              />
            )
          )
        }
        notFoundContent={notFoundContent || <SelectDefaultNotData />}
      />
    </div>
  );
};

export default CapsuleSelect;
