import { Timeline, type TimelineProps } from 'antd';

export interface ITimelineProps extends TimelineProps {}

const ITimeline: React.FC<ITimelineProps> = props => {
  return <Timeline {...props} />;
};

export default ITimeline;
