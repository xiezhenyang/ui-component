import styles from './index.module.less';
import noDataIcon from './no-data-icon.png';

export interface IEmptyProps {
  title?: string;
  src?: string;
  style?: React.CSSProperties;
  className?: string;
}

const IEmpty: React.FC<IEmptyProps> = ({
  title = 'No Data',
  src = noDataIcon,
  style,
  className,
}) => {
  return (
    <div
      className={[styles.emptyBox, className].filter(Boolean).join(' ')}
      style={style}>
      <img src={src} className={styles.emptyImg} />
      <span className={styles.emptyText}>{title}</span>
    </div>
  );
};

export default IEmpty;
