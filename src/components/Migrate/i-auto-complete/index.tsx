import React from 'react';
import { AutoComplete } from 'antd';
import type { AutoCompleteProps } from 'antd';
import type { RefSelectProps } from 'antd/es/select';

import styles from './index.module.less';

export interface IAutoCompleteProps extends AutoCompleteProps<string> {
  children?: React.ReactNode;
}
const IAutoComplete = React.forwardRef<RefSelectProps, IAutoCompleteProps>(
  ({ className, children, ...rest }, ref) => {
    return (
      <AutoComplete ref={ref} className={[styles.IAutoComplete, className].join(' ')} {...rest}>
        {children}
      </AutoComplete>
    );
  },
);

IAutoComplete.displayName = 'IAutoComplete';

export default IAutoComplete;
