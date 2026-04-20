import React from 'react';
import { RadioVariant } from './index';

export type RadioGroupButtonStyle = 'outline' | 'solid';
export type RadioGroupOptionType = 'default' | 'button';

export interface RadioGroupContextProps {
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value?: any;
  disabled?: boolean;
  name?: string;
  variant?: RadioVariant;
  optionType?: RadioGroupOptionType;
  buttonStyle?: RadioGroupButtonStyle;
}

const RadioGroupContext = React.createContext<RadioGroupContextProps | null>(null);

export const RadioGroupContextProvider = RadioGroupContext.Provider;

export default RadioGroupContext;
