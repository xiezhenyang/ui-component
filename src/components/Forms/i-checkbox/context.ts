import React from 'react';

export interface CheckboxGroupContextProps {
  onChange?: (checkedValue: any[]) => void;
  value?: any[];
  disabled?: boolean;
  name?: string;
  size?: 'regular' | 'small';
}

const CheckboxGroupContext =
  React.createContext<CheckboxGroupContextProps | null>(null);

export const CheckboxGroupContextProvider = CheckboxGroupContext.Provider;

export default CheckboxGroupContext;
