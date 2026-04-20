import { Rate, type RateProps } from 'antd';

export interface IRateProps extends RateProps {}

const IRate: React.FC<IRateProps> = props => {
  return <Rate {...props} />;
};

export default IRate;
