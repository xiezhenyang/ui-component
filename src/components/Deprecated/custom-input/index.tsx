import React, { useMemo } from 'react';
import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { InputProps, SearchProps } from 'antd/es/input'; // 导入 Antd 的 props 类型
import _ from 'lodash';
import './index.less';

const { Search } = Input;

// 定义基础的 props 接口，继承 InputProps
interface CustomInputBoxBaseProps extends InputProps {
  /**
   * 是否在输入框前面添加默认搜索图标。
   */
  showDefaultPrefix?: boolean;

  /**
   * 是否在输入框后面添加一个可点击的搜索按钮。
   */
  showSearchButton?: boolean;

  /**
   * 搜索时触发的回调函数。
   * @param value 输入框中的值
   */
  onSearch?: (value: string) => void;

  /**
   * 防抖时间（毫秒），默认为 500ms。
   */
  debounceTime?: number;
}

type CustomInputBoxProps = CustomInputBoxBaseProps & SearchProps;

const CustomInput = (props: CustomInputBoxProps) => {
  const {
    placeholder = 'Please input',
    onSearch,
    onChange,
    prefix,
    showSearchButton = false,
    showDefaultPrefix = true,
    debounceTime = 500,
    style, // 从 props 中解构 style
    ...restProps
  } = props;

  // 使用 useMemo 创建一个通用的防抖函数，确保其在组件生命周期内引用不变
  const debouncedSearch = useMemo(() => {
    // 只有当 onSearch 存在时才创建防抖函数
    if (showSearchButton && onSearch) {
      // 这里的 debouncedSearch 会被缓存，不会在每次渲染时重新创建
      return _.debounce(onSearch, debounceTime);
    }
    return () => {};
  }, [onSearch, debounceTime]);

  // 使用 useMemo 创建一个通用的防抖函数，确保其在组件生命周期内引用不变
  const debouncedChange = useMemo(() => {
    // 只有当 onChange 存在时才创建防抖函数
    if (onChange) {
      // 这里的 debouncedChange 会被缓存，不会在每次渲染时重新创建
      return _.debounce(onChange, debounceTime);
    }
    return () => {};
  }, [onChange, debounceTime]);

  // 如果需要显示搜索按钮，直接使用 Input.Search
  if (showSearchButton) {
    return (
      <Search
        placeholder={placeholder}
        onSearch={debouncedSearch}
        className={'input-container'} // 应用默认样式类
        style={{ width: 300, ...style }} // 合并默认宽度和父组件传入的 style
        {...restProps}
        enterButton
      />
    );
  } else {
    return (
      <Input
        placeholder={placeholder}
        onChange={e => {
          debouncedChange(e);
        }}
        prefix={
          showDefaultPrefix ? (
            <SearchOutlined className="search-icon" />
          ) : prefix ? (
            prefix
          ) : null
        }
        className="input-container"
        style={{ width: 300, ...style }} // 合并默认宽度和父组件传入的 style
        {...restProps}
      />
    );
  }
};

export default CustomInput;
