import React, { useState } from 'react';
import AvatarUploader from './index';

const Examples: React.FC = () => {
  const [avatarId1, setAvatarId1] = useState<string>('');
  const [avatarId2, setAvatarId2] = useState<string>('');

  // 模拟 getFileUrl 方法
  const mockGetFileUrl = async ({ id }: { id: string }) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${id}`;
  };

  // 模拟 uploadFile 方法
  const mockUploadFile = async (
    file: File,
    options?: {
      onProgress?: (event: { loaded: number; total?: number }) => void;
    },
  ) => {
    // 模拟上传进度
    const total = file.size;
    let loaded = 0;

    return new Promise<{ id: string }>(resolve => {
      const interval = setInterval(() => {
        loaded += total / 10;
        if (loaded >= total) {
          loaded = total;
          clearInterval(interval);

          // 模拟返回文件 ID
          const fileId = `uploaded_${Date.now()}`;
          resolve({ id: fileId });
        }
        options?.onProgress?.({ loaded, total });
      }, 100);
    });
  };

  return (
    <div style={{ padding: '24px' }}>
      <h2>AvatarUploader 组件示例</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div>
          <h3 style={{ marginBottom: '12px' }}>基础上传</h3>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <AvatarUploader
              value={avatarId1}
              onChange={value => {
                if (typeof value === 'string') {
                  setAvatarId1(value);
                }
              }}
              getFileUrl={mockGetFileUrl}
              uploadFile={mockUploadFile}
            />
            <div>
              <p>当前值: {avatarId1 || '未上传'}</p>
            </div>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '12px' }}>配合 Form 使用</h3>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <AvatarUploader
              value={avatarId2}
              onChange={value => {
                if (typeof value === 'string') {
                  setAvatarId2(value);
                }
              }}
              getFileUrl={mockGetFileUrl}
              uploadFile={mockUploadFile}
            />
            <div>
              <p>表单值: {avatarId2 || '未上传'}</p>
              <button
                onClick={() => setAvatarId2('')}
                style={{
                  padding: '4px 12px',
                  marginTop: '8px',
                  cursor: 'pointer',
                }}>
                清除
              </button>
            </div>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '12px' }}>禁用状态</h3>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <AvatarUploader
              disabled
              getFileUrl={mockGetFileUrl}
              uploadFile={mockUploadFile}
            />
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '12px' }}>预设值</h3>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <AvatarUploader
              value="preset_avatar_123"
              getFileUrl={mockGetFileUrl}
              uploadFile={mockUploadFile}
            />
            <div>
              <p>预设 ID: preset_avatar_123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Examples;
