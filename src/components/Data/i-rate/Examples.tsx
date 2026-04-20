import { useState } from 'react';
import IRate from './index';

const sectionStyle = {
  display: 'flex',
  flexDirection: 'column' as const,
  gap: 12,
};

const rowStyle = {
  display: 'flex',
  alignItems: 'center' as const,
  gap: 16,
  flexWrap: 'wrap' as const,
};

const Examples = () => {
  const [value, setValue] = useState(3);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        padding: 24,
      }}>
      <div style={sectionStyle}>
        <div>基础用法</div>
        <div style={rowStyle}>
          <IRate defaultValue={3} />
          <span>默认 3 星</span>
        </div>
      </div>

      <div style={sectionStyle}>
        <div>支持半星</div>
        <div style={rowStyle}>
          <IRate allowHalf defaultValue={2.5} />
          <span>当前值：2.5</span>
        </div>
      </div>

      <div style={sectionStyle}>
        <div>受控模式</div>
        <div style={rowStyle}>
          <IRate value={value} onChange={setValue} />
          <span>当前评分：{value} 星</span>
        </div>
      </div>

      <div style={sectionStyle}>
        <div>只读展示</div>
        <div style={rowStyle}>
          <IRate disabled defaultValue={4} />
          <IRate disabled allowHalf defaultValue={3.5} count={10} />
        </div>
      </div>

      <div style={sectionStyle}>
        <div>自定义字符和数量</div>
        <div style={rowStyle}>
          <IRate defaultValue={2} character="A" />
          <IRate count={3} defaultValue={2} />
        </div>
      </div>
    </div>
  );
};

export default Examples;
