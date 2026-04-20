import { useState } from 'react';
import IProgress from './index';
import styles from './example.module.less';

const clampPercent = (val: number) => Math.min(100, Math.max(0, val));

const Examples = () => {
  const [percent, setPercent] = useState(35);

  return (
    <div className={styles.page}>
      <div className={styles.section}>
        <div>基础用法（线形）</div>
        <div className={styles.row}>
          <IProgress percent={30} />
          <IProgress percent={50} status="active" />
          <IProgress percent={70} status="exception" />
          <IProgress percent={100} />
        </div>
      </div>

      <div className={styles.section}>
        <div>自定义文案（format）+ 隐藏文案</div>
        <div className={styles.row}>
          <IProgress percent={60} format={p => `${p}% done`} />
          <IProgress percent={60} showInfo={false} />
        </div>
      </div>

      <div className={styles.section}>
        <div>线形尺寸与颜色（size / strokeColor）</div>
        <div className={styles.row}>
          <IProgress percent={45} size="small" />
          <IProgress percent={45} size={['100%', 12]} />
          <IProgress
            percent={45}
            strokeColor="var(--schemes-primary-primary)"
          />
          <IProgress
            percent={45}
            strokeColor={{
              '0%': 'var(--schemes-blue-blue)',
              '100%': 'var(--schemes-primary-primary)',
            }}
          />
        </div>
        <div className={styles.hint}>
          渐变色使用 antd 的对象写法：{`{ '0%': color, '100%': color }`}。
        </div>
      </div>

      <div className={styles.section}>
        <div>分段（steps）</div>
        <div className={styles.row}>
          <IProgress steps={5} percent={60} />
          <IProgress steps={8} percent={35} size="small" />
          <IProgress
            steps={10}
            percent={70}
            strokeColor="var(--schemes-success-success)"
          />
        </div>
      </div>

      <div className={styles.section}>
        <div>圆形（circle）与仪表盘（dashboard）</div>
        <div className={styles.row}>
          <IProgress type="circle" percent={75} />
          <IProgress
            type="circle"
            percent={75}
            strokeColor="var(--schemes-primary-primary)"
          />
          <IProgress type="dashboard" percent={60} gapDegree={75} />
          <IProgress type="dashboard" percent={30} gapDegree={120} />
        </div>
      </div>

      <div className={styles.section}>
        <div>半圆仪表盘（semi-dashboard）</div>
        <div className={styles.row}>
          <IProgress
            type="semi-dashboard"
            percent={80}
            strokeLinecap="round"
            label="Matching Score"
          />
        </div>
      </div>

      <div className={styles.section}>
        <div>多段进度（success）</div>
        <div className={styles.row}>
          <IProgress
            percent={80}
            success={{
              percent: 40,
              strokeColor: 'var(--schemes-success-success)',
            }}
          />
          <IProgress
            type="circle"
            percent={70}
            success={{
              percent: 25,
              strokeColor: 'var(--schemes-success-success)',
            }}
          />
        </div>
      </div>

      <div className={styles.section}>
        <div>受控示例（按钮增减）</div>
        <div className={styles.row}>
          <button
            type="button"
            onClick={() => setPercent(p => clampPercent(p - 10))}>
            -10
          </button>
          <button
            type="button"
            onClick={() => setPercent(p => clampPercent(p + 10))}>
            +10
          </button>
          <span className={styles.hint}>当前：{percent}%</span>
        </div>
        <div className={`${styles.row} ${styles.rowTop}`}>
          <div className={styles.controlledLineWrap}>
            <IProgress
              percent={percent}
              status={percent === 100 ? 'success' : 'active'}
            />
          </div>
          <IProgress
            type="circle"
            percent={percent}
            status={percent === 100 ? 'success' : undefined}
          />
        </div>
      </div>
    </div>
  );
};

export default Examples;
