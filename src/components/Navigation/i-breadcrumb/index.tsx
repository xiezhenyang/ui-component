import { Breadcrumb, type BreadcrumbProps } from 'antd';

export interface IBreadcrumbProps extends BreadcrumbProps {}

const IBreadcrumb: React.FC<IBreadcrumbProps> = props => {
  return <Breadcrumb {...props} />;
};

export default IBreadcrumb;
