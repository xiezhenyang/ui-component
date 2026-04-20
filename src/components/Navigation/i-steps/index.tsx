import { Steps, type StepsProps } from 'antd';

export interface IStepsProps extends StepsProps {}

const ISteps: React.FC<IStepsProps> = props => {
  return <Steps {...props} />;
};

export default ISteps;
