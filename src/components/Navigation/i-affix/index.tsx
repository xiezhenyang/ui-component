import { Affix, type AffixProps } from 'antd';

export interface IAffixProps extends AffixProps {}

const IAffix: React.FC<IAffixProps> = props => {
  return <Affix {...props} />;
};

export default IAffix;
