import React, { useState } from 'react';
import { Button, Space, Card, Switch } from 'antd';
import ISpin from './index';

const Examples: React.FC = () => {
  const [loading, setLoading] = useState(true);

  return (
    <div
      style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
      }}>
      {/* 基础用法 */}
      <section>
        <h3 style={{ marginBottom: '16px' }}>基础用法 (Antd Sizes)</h3>
        <Space size={32} align="center">
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}>
            <ISpin size="small" />
            <span>small</span>
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}>
            <ISpin size="default" />
            <span>default</span>
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}>
            <ISpin size="large" />
            <span>large</span>
          </div>
        </Space>
      </section>

      {/* 自定义大小 */}
      {/* <section>
        <h3 style={{ marginBottom: '16px' }}>自定义大小 (iconSize)</h3>
        <Space size={32} align="center">
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}>
            <ISpin iconSize={16} />
            <span>16px</span>
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}>
            <ISpin iconSize={24} />
            <span>24px (Default)</span>
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}>
            <ISpin iconSize={32} />
            <span>32px</span>
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}>
            <ISpin iconSize={48} />
            <span>48px</span>
          </div>
        </Space>
      </section> */}

      {/* 容器加载状态 */}
      <section>
        <h3 style={{ marginBottom: '16px' }}>
          容器加载状态 (Wrapping Content)
        </h3>
        <div style={{ marginBottom: '16px' }}>
          Loading State: <Switch checked={loading} onChange={setLoading} />
        </div>

        <div
          style={{
            border: '1px solid #eee',
            padding: '24px',
            borderRadius: '8px',
            width: '400px',
          }}>
          <ISpin size="default" spinning={loading} tip="正在加载数据...">
            <div
              style={{
                padding: '16px',
                background: '#f9f9f9',
                borderRadius: '4px',
              }}>
              <h4>Card Title</h4>
              <p>
                This is the content inside the spinner container. When spinning
                is true, this content will be covered by the loading overlay.
              </p>
              <p>You can toggle the loading state using the switch above.</p>
            </div>
          </ISpin>
        </div>
      </section>

      {/* 结合卡片使用 */}
      <section>
        <h3 style={{ marginBottom: '16px' }}>结合 Card 组件使用</h3>
        <Card
          title="Card With Loading"
          style={{ width: 400 }}
          extra={<Button onClick={() => setLoading(!loading)}>Toggle</Button>}>
          <ISpin spinning={loading}>
            <p>Some card content...</p>
            <p>More details about the card...</p>
            <p>Last line of content.</p>
          </ISpin>
        </Card>
      </section>
    </div>
  );
};

export default Examples;
