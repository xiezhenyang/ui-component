import React from 'react';
import { type SelectProps } from 'antd';
import BasicsSelect, { type BasicsSelectProps } from '../basics-select';

export interface FilterSelectProps extends BasicsSelectProps {
  filterOption?: SelectProps['filterOption'];
  onSearch?: (value: string) => void;
  loading?: boolean;
}

const FilterSelect: React.FC<FilterSelectProps> = ({
  filterOption,
  onSearch,
  loading,
  ...props
}) => {
  // 默认的本地过滤逻辑
  // 如果提供了 onSearch，通常意味着是远程搜索，此时默认关闭本地过滤
  const defaultFilterOption = onSearch
    ? false
    : (input: string, option?: any) =>
        (option?.label as string)?.toLowerCase().includes(input.toLowerCase());

  return (
    <BasicsSelect
      {...props}
      showSearch
      onSearch={onSearch}
      loading={loading}
      filterOption={
        filterOption !== undefined ? filterOption : defaultFilterOption
      }
    />
  );
};

export default FilterSelect;
