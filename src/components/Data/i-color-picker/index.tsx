import { ColorPicker, type ColorPickerProps } from 'antd';

export interface IColorPickerProps extends ColorPickerProps {}

const IColorPicker: React.FC<IColorPickerProps> = props => {
  return <ColorPicker {...props} />;
};

export default IColorPicker;
