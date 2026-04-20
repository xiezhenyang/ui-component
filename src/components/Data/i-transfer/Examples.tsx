import { useMemo, useState } from 'react';
import ITransfer from './index';

type MockItem = {
  key: string;
  title: string;
  description: string;
  disabled?: boolean;
  tag?: string;
};

const pageStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 24,
  padding: 24,
};

const sectionStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
};

const hintStyle: React.CSSProperties = {
  color: 'var(--schemes-neutral-neutral-4)',
};

function buildMockData(): MockItem[] {
  return Array.from({ length: 20 }).map((_, idx) => {
    const key = String(idx + 1);
    const disabled = idx % 7 === 0;
    return {
      key,
      title: `Option ${key}`,
      description: disabled ? 'Disabled item' : `Description for option ${key}`,
      disabled,
      tag: idx % 2 === 0 ? 'A' : 'B',
    };
  });
}

const Examples = () => {
  const dataSource = useMemo(() => buildMockData(), []);

  const [basicTargetKeys, setBasicTargetKeys] = useState<string[]>([
    '1',
    '5',
    '8',
  ]);

  const [targetKeys, setTargetKeys] = useState<string[]>(['2', '4', '6']);
  const [sourceSelectedKeys, setSourceSelectedKeys] = useState<string[]>([]);
  const [targetSelectedKeys, setTargetSelectedKeys] = useState<string[]>([]);

  const [searchTargetKeys, setSearchTargetKeys] = useState<string[]>([
    '3',
    '9',
  ]);

  return (
    <div style={pageStyle}>
      <div style={sectionStyle}>
        <div>基础用法（默认目标项 + 自定义渲染）</div>
        <ITransfer<MockItem>
          dataSource={dataSource}
          titles={['Source', 'Target']}
          render={item => `${item.title} - ${item.tag}`}
          targetKeys={basicTargetKeys}
          onChange={nextKeys => setBasicTargetKeys(nextKeys as string[])}
          listStyle={{ width: 280, height: 320 }}
        />
        <div style={hintStyle}>
          提示：每 7 个元素会有一个 disabled，用于展示禁用态。
        </div>
      </div>

      <div style={sectionStyle}>
        <div>受控模式（targetKeys / selectedKeys）</div>
        <ITransfer<MockItem>
          dataSource={dataSource}
          titles={['Available', 'Chosen']}
          operations={['Add', 'Remove']}
          targetKeys={targetKeys}
          selectedKeys={[...sourceSelectedKeys, ...targetSelectedKeys]}
          onChange={nextKeys => setTargetKeys(nextKeys as string[])}
          onSelectChange={(sourceKeys, targetKeys) => {
            setSourceSelectedKeys(sourceKeys as string[]);
            setTargetSelectedKeys(targetKeys as string[]);
          }}
          render={item => item.title}
          listStyle={{ width: 280, height: 320 }}
        />
        <div style={hintStyle}>
          当前 targetKeys：{JSON.stringify(targetKeys)}；sourceSelectedKeys：
          {JSON.stringify(sourceSelectedKeys)}；targetSelectedKeys：
          {JSON.stringify(targetSelectedKeys)}
        </div>
      </div>

      <div style={sectionStyle}>
        <div>带搜索（showSearch + filterOption）</div>
        <ITransfer<MockItem>
          dataSource={dataSource}
          showSearch
          targetKeys={searchTargetKeys}
          onChange={nextKeys => setSearchTargetKeys(nextKeys as string[])}
          filterOption={(input, item) => {
            const q = input.trim().toLowerCase();
            if (!q) return true;
            return (
              String(item.title ?? '')
                .toLowerCase()
                .includes(q) ||
              String(item.description ?? '')
                .toLowerCase()
                .includes(q) ||
              String(item.tag ?? '')
                .toLowerCase()
                .includes(q)
            );
          }}
          render={item => item.title}
          listStyle={{ width: 280, height: 320 }}
        />
        <div style={hintStyle}>可用 title/description/tag 进行模糊搜索。</div>
      </div>

      <div style={sectionStyle}>
        <div>单向模式（oneWay + pagination）</div>
        <ITransfer<MockItem>
          dataSource={dataSource}
          titles={['Left', 'Right']}
          oneWay
          pagination
          targetKeys={targetKeys}
          onChange={nextKeys => setTargetKeys(nextKeys as string[])}
          render={item => item.title}
          listStyle={{ width: 280, height: 320 }}
          footer={(props, info) => (
            <div style={{ padding: '0 12px' }}>
              <span style={hintStyle}>
                {info?.direction === 'left' ? 'Left' : 'Right'} list items：
                {props.dataSource.length}（已选 {props.checkedKeys.length}）
              </span>
            </div>
          )}
        />
        <div style={hintStyle}>oneWay 模式下只允许从左侧移入右侧。</div>
      </div>
    </div>
  );
};

export default Examples;
