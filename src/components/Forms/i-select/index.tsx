import React from 'react';
import BasicsSelect from './basics-select';
import FilterSelect from './filter-select';
import CapsuleSelect from './capsule-select';

export type { BasicsSelectProps } from './basics-select';
export type { FilterSelectProps } from './filter-select';
export type { CapsuleSelectProps } from './capsule-select';

import type { BasicsSelectProps as BasicsSelectPropsImport } from './basics-select';
import type { FilterSelectProps as FilterSelectPropsImport } from './filter-select';
import type { CapsuleSelectProps as CapsuleSelectPropsImport } from './capsule-select';

export type SelectType = 'basics' | 'filter' | 'capsule';

export type ISelectProps =
  | ({ type?: 'basics' } & BasicsSelectPropsImport)
  | ({ type: 'filter' } & FilterSelectPropsImport)
  | ({ type: 'capsule' } & CapsuleSelectPropsImport);

function ISelect(
  props: { type?: 'basics' } & BasicsSelectPropsImport,
): React.ReactElement;

function ISelect(
  props: { type: 'filter' } & FilterSelectPropsImport,
): React.ReactElement;

function ISelect(
  props: { type: 'capsule' } & CapsuleSelectPropsImport,
): React.ReactElement;

function ISelect(props: ISelectProps) {
  const { type = 'basics', ...restProps } = props;

  switch (type) {
    case 'basics': {
      return <BasicsSelect {...(restProps as BasicsSelectPropsImport)} />;
    }
    case 'filter': {
      return <FilterSelect {...(restProps as FilterSelectPropsImport)} />;
    }
    case 'capsule': {
      return <CapsuleSelect {...(restProps as CapsuleSelectPropsImport)} />;
    }
    default:
      return null;
  }
}

export { BasicsSelect, FilterSelect, CapsuleSelect };

export default ISelect;
