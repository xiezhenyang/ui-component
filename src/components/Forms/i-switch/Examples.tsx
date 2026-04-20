import { useState } from 'react';
import ISwitch from './index';

const ISwitchExamples = () => {
  const [controlledChecked, setControlledChecked] = useState(false);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        width: '100%',
      }}>
      <div>不同尺寸的开关：</div>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <ISwitch defaultChecked enableRipple={false} switchSize="small" />
        <ISwitch
          defaultChecked
          switchSize="middle"
          enableRipple={false}
          checkedChildren="Yes"
          unCheckedChildren="No"
          onBackground="#041eb3"
        />
        <ISwitch defaultChecked enableRipple={false} switchSize="large" />
      </div>
      <div>开启水波纹效果：</div>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <ISwitch defaultChecked switchSize="middle" />
        <ISwitch
          defaultChecked
          switchSize="middle"
          checkedChildren="Yes"
          unCheckedChildren="No"
        />
      </div>

      <div>默认效果：</div>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <ISwitch />
        <ISwitch checkedChildren="Yes" unCheckedChildren="No" defaultChecked />
      </div>
      <div>禁用效果：</div>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <ISwitch disabled />
        <ISwitch disabled checkedChildren="Yes" unCheckedChildren="No" />
      </div>

      <div>受控模式：</div>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <ISwitch
          checked={controlledChecked}
          onChange={setControlledChecked}
          switchSize="middle"
          checkedChildren="Yes"
          unCheckedChildren="No"
        />
        <span>当前状态：{controlledChecked ? '打开' : '关闭'}</span>
      </div>
    </div>
  );
};

export default ISwitchExamples;
