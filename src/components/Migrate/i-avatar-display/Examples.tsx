import React from 'react';
import AvatarDisplay from './index';

const Example: React.FC = () => {
  // 模拟 getFileUrl 方法
  const mockGetFileUrl = async ({ id }: { id: string | number }) => {
    // 模拟 API 延迟
    await new Promise(resolve => setTimeout(resolve, 1000));
    // 返回模拟的图片 URL
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${id}`;
  };

  return (
    <div style={{ padding: '24px' }}>
      <h2>AvatarDisplay 组件示例</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div>
          <h3 style={{ marginBottom: '12px' }}>
            通过 ID 获取头像（需要 getFileUrl）
          </h3>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <AvatarDisplay
              id="user123"
              getFileUrl={mockGetFileUrl}
              placeholderText="U"
            />
            <AvatarDisplay
              id="user456"
              getFileUrl={mockGetFileUrl}
              placeholderText="John"
              size={80}
            />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '12px' }}>
            直接使用 URL（不需要 getFileUrl）
          </h3>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <AvatarDisplay
              url="https://api.dicebear.com/7.x/avataaars/svg?seed=direct1"
              alt="Direct Avatar"
            />
            <AvatarDisplay
              url="https://api.dicebear.com/7.x/avataaars/svg?seed=direct2"
              alt="Direct Avatar 2"
              size={80}
            />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '12px' }}>方形头像</h3>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <AvatarDisplay
              url="https://api.dicebear.com/7.x/avataaars/svg?seed=square"
              shape="square"
            />
            <AvatarDisplay
              url="https://api.dicebear.com/7.x/avataaars/svg?seed=square2"
              shape="square"
              size={80}
            />
            <AvatarDisplay
              url="https://api.dicebear.com/7.x/avataaars/svg?seed=square3"
              shape="square"
              size={100}
            />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '12px' }}>圆形头像</h3>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <AvatarDisplay
              url="https://api.dicebear.com/7.x/initials/svg?seed=circle"
              shape="circle"
            />
            <AvatarDisplay
              url="https://api.dicebear.com/7.x/initials/svg?seed=circle2"
              shape="circle"
              size={80}
            />
            <AvatarDisplay
              url="https://api.dicebear.com/7.x/initials/svg?seed=circle3"
              shape="circle"
              size={100}
            />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '12px' }}>不同尺寸</h3>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <AvatarDisplay
              url="https://api.dicebear.com/7.x/avataaars/svg?seed=small"
              size="small"
            />
            <AvatarDisplay
              url="https://api.dicebear.com/7.x/avataaars/svg?seed=default"
              size="default"
            />
            <AvatarDisplay
              url="https://api.dicebear.com/7.x/avataaars/svg?seed=large"
              size="large"
            />
            <AvatarDisplay
              url="https://api.dicebear.com/7.x/avataaars/svg?seed=custom"
              size={100}
            />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '12px' }}>占位符（无 ID 和 URL）</h3>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <AvatarDisplay placeholderText="A" shape="circle" />
            <AvatarDisplay placeholderText="John" />
            <AvatarDisplay placeholderText="?" />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '12px' }}>自定义占位符</h3>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <AvatarDisplay
              fallback={
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: '12px',
                    background: '#1890ff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: '24px',
                  }}>
                  😊
                </div>
              }
            />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '12px' }}>加载失败（错误的 URL）</h3>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <AvatarDisplay
              url="https://invalid-url.com/image.jpg"
              placeholderText="E"
            />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '12px' }}>自定义样式</h3>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <AvatarDisplay
              url="https://api.dicebear.com/7.x/avataaars/svg?seed=custom1"
              style={{
                width: 120,
                height: 120,
                borderRadius: '20px',
                border: '3px solid #1890ff',
              }}
            />
            <AvatarDisplay
              url="https://api.dicebear.com/7.x/avataaars/svg?seed=custom2"
              className="custom-avatar-class"
              style={{
                width: 80,
                height: 80,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Example;
