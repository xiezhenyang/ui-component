import IUpload from './index';
import { useState } from 'react';
import type { FileItem, IUploadMessagePayload } from './index';
import ISnackbar from '@/components/Feedback/i-snackbar';

const mockToken =
  'Bearer eyJraWQiOiJvRDhrSUR6KzloMFVFU0hJWWoxTkE5Y1g1TVI5ejZ1Uit1NGxSaEVPVHRnPSIsImFsZyI6IlJTMjU2In0.eyJzdWIiOiIyOTZlZjQ1OC0yMDQxLTcwMGYtNmZkNy0zOTU2ODM3ZWU1MTAiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiaXNzIjoiaHR0cHM6XC9cL2NvZ25pdG8taWRwLmFwLXNvdXRoZWFzdC0yLmFtYXpvbmF3cy5jb21cL2FwLXNvdXRoZWFzdC0yX3oyQUwxOHJYRiIsImNvZ25pdG86dXNlcm5hbWUiOiIyOTZlZjQ1OC0yMDQxLTcwMGYtNmZkNy0zOTU2ODM3ZWU1MTAiLCJvcmlnaW5fanRpIjoiM2FkNmMzMmItMmQ1Yi00MGY0LWE5Y2EtODBiODc5MDBhNzIyIiwiYXVkIjoiMThjMTU4aWhkcDFyOTduaWZiMzNkYTRwamsiLCJldmVudF9pZCI6Ijg2MDE4YjYzLTEyMWEtNDMwNC1iYjI0LWZhZjA1MzNjZGY1ZCIsInRva2VuX3VzZSI6ImlkIiwiYXV0aF90aW1lIjoxNzY5MzkzOTgxLCJuYW1lIjoiTXIubGkgeWFvIiwiZXhwIjoxNzY5NDgwMzgxLCJpYXQiOjE3NjkzOTM5ODEsImp0aSI6IjViOTE2Y2Q1LWM1MzMtNDk5MS1iMjBmLWZmZTZmNGMwNmQ3MyIsImVtYWlsIjoieWFvbGkwMkBkZG1hcmtldGluZ2h1Yi5jb20ifQ.VDs4KC2TsNHcDSVEZSdcjWRDa4E_LTdba86oukJetqVvUHRWaFKsJxPAODjego36J7S3nMx0EO6kCx2_xVQHJmL7dWdLNa9UgdiJqt55VEzwyeLBAN6E_71qTmHPDOlQ1mJE3z__wdjwbk4T1jRgOmp033Y3S-zXhgrjYPc3VeC7GUhXJ0uZriIhVqoOcFLni-FwLpWr--dg6Wq3ARgqtYTQerjxZV3xZ4JuXK3i1QaSMKNwp-8athpM7MROLemOHjAjX1cPswpdBnHyFD-8-v8FqSEUL3MXS3NqVVaDqVgUBvR0AWyPFRhxeCaw6bbW51ZHP6ANxjJX4VvK0LwPHQ';

const Examples: React.FC = () => {
  const [fileList1, setFileList1] = useState<FileItem[]>([]);
  const [fileList2, setFileList2] = useState<FileItem[]>([]);
  const [fileList3, setFileList3] = useState<FileItem[]>([]);
  const [fileList4, setFileList4] = useState<FileItem[]>([]);
  const [fileList7, setFileList7] = useState<FileItem[]>([]);
  const [fileList8, setFileList8] = useState<FileItem[]>([]);
  const [fileList9, setFileList9] = useState<FileItem[]>([]);

  // 上传接口：返回接口原始响应
  const uploadFile = async (formData: FormData) => {
    const response = await fetch(
      'https://d3jkbdyrk5y7sc.cloudfront.net/apis/web/system/file/upload',
      {
        method: 'POST',
        headers: {
          Authorization: mockToken,
        },
        body: formData,
      },
    );
    const data = await response.json();
    console.log('[Upload Response]', data);
    return data;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
      {/* 基础按钮上传 */}
      <div>
        <h3 style={{ marginBottom: '8px' }}>基础按钮上传</h3>
        <p style={{ marginBottom: '16px', color: '#666' }}>
          默认单文件上传，最大支持 1MB
        </p>
        <IUpload
          requestApi={uploadFile}
          fileList={fileList1}
          onChange={files => {
            console.log('[Example 1] onChange:', files);
            setFileList1(files);
          }}
          maxCount={1}
          maxFileSize={1}
          onPreview={file => console.log('[Example 1] onPreview:', file)}
          onRemove={file => console.log('[Example 1] onRemove:', file)}
        />
      </div>

      {/* 多文件上传 */}
      <div>
        <h3 style={{ marginBottom: '8px' }}>多文件上传</h3>
        <p style={{ marginBottom: '16px', color: '#666' }}>
          支持多选，最多 5 个文件，限制 .jpg/.png/.pdf 格式
        </p>
        <IUpload
          requestApi={uploadFile}
          mode="button"
          multiple
          fileList={fileList2}
          onChange={files => {
            console.log('[Example 2] onChange:', files);
            setFileList2(files);
          }}
          maxCount={5}
          maxFileSize={10}
          buttonText="上传多个文件"
          accept=".jpg,.png,.pdf"
          onPreview={file => console.log('[Example 2] onPreview:', file)}
          onRemove={file => console.log('[Example 2] onRemove:', file)}
        />
      </div>

      {/* 拖拽上传 */}
      <div>
        <h3 style={{ marginBottom: '8px' }}>拖拽上传</h3>
        <p style={{ marginBottom: '16px', color: '#666' }}>
          支持拖拽文件到区域或点击选择，最多 3 个图片文件
        </p>
        <IUpload
          requestApi={uploadFile}
          mode="drag"
          multiple
          fileList={fileList3}
          onChange={files => {
            console.log('[Example 3] onChange:', files);
            setFileList3(files);
          }}
          maxCount={3}
          maxFileSize={20}
          accept="image/*"
          dragText="最多上传 3 个图片文件，每个文件最大 20MB"
          onPreview={file => console.log('[Example 3] onPreview:', file)}
          onRemove={file => console.log('[Example 3] onRemove:', file)}
        />
      </div>

      {/* 禁用状态 */}
      <div>
        <h3 style={{ marginBottom: '8px' }}>禁用状态</h3>
        <p style={{ marginBottom: '16px', color: '#666' }}>
          上传按钮被禁用，删除按钮隐藏
        </p>
        <IUpload
          requestApi={uploadFile}
          disabled
          fileList={[
            {
              fileName: 'readonly-file.pdf',
              url: 'https://example.com/readonly.pdf',
              id: '1',
            },
          ]}
          onChange={files => {
            console.log('[Example 4] onChange:', files);
            setFileList4(files);
          }}
          onPreview={file => console.log('[Example 4] onPreview:', file)}
        />
      </div>

      {/* 隐藏上传区域 */}
      <div>
        <h3 style={{ marginBottom: '8px' }}>隐藏上传区域</h3>
        <p style={{ marginBottom: '16px', color: '#666' }}>
          仅展示文件列表，不显示上传按钮
        </p>
        <IUpload
          requestApi={uploadFile}
          hiddenUploadArea
          fileList={[
            {
              fileName: 'document.pdf',
              url: 'https://example.com/document.pdf',
              id: '1',
            },
            {
              fileName: 'image.png',
              url: 'https://example.com/image.png',
              id: '2',
            },
          ]}
          onChange={files => console.log('[Example 5] onChange:', files)}
          onPreview={file => console.log('[Example 5] onPreview:', file)}
          onRemove={file => console.log('[Example 5] onRemove:', file)}
        />
      </div>

      {/* 自定义字段名 */}
      <div>
        <h3 style={{ marginBottom: '8px' }}>自定义字段名</h3>
        <p style={{ marginBottom: '16px', color: '#666' }}>
          上传时使用自定义的 FormData 字段名
        </p>
        <IUpload
          requestApi={uploadFile}
          fileFieldName="uploadFile"
          buttonText="自定义字段上传"
          onChange={files => console.log('[Example 6] onChange:', files)}
          onPreview={file => console.log('[Example 6] onPreview:', file)}
          onRemove={file => console.log('[Example 6] onRemove:', file)}
        />
      </div>

      {/* 自定义提示（customMessage） */}
      <div>
        <h3 style={{ marginBottom: '8px' }}>自定义提示（customMessage）</h3>
        <p style={{ marginBottom: '16px', color: '#666' }}>
          传入 customMessage 后不再自动 ISnackbar，由业务根据
          IUploadMessagePayload 自行提示（示例为中文）
        </p>
        <IUpload
          requestApi={uploadFile}
          mode="button"
          fileList={fileList9}
          onChange={files => {
            console.log('[Example 9] onChange:', files);
            setFileList9(files);
          }}
          maxCount={2}
          maxFileSize={1}
          accept=".pdf"
          customMessage={(msg: IUploadMessagePayload) => {
            switch (msg.type) {
              case 'uploadFailed':
                ISnackbar.error(`上传失败：${msg.fileName}`);
                break;
              case 'invalidAccept':
                ISnackbar.warning(`仅允许类型：${msg.accept}`);
                break;
              case 'maxCountReached':
                ISnackbar.warning(`最多 ${msg.maxCount} 个文件`);
                break;
              case 'maxCountPartial':
                ISnackbar.warning(
                  `超出数量限制，本次还可上传 ${msg.remainingSlots} 个（最多 ${msg.maxCount} 个）`,
                );
                break;
              case 'fileSizeExceeded':
                ISnackbar.error(
                  `${msg.fileName} 超过 ${msg.maxFileSize}MB 限制`,
                );
                break;
            }
          }}
          onPreview={file => console.log('[Example 9] onPreview:', file)}
          onRemove={file => console.log('[Example 9] onRemove:', file)}
        />
      </div>

      {/* 仅获取文件（不上传） */}
      <div>
        <h3 style={{ marginBottom: '8px' }}>仅获取文件（不上传）</h3>
        <p style={{ marginBottom: '16px', color: '#666' }}>
          不传 requestApi，组件仅作为文件选择器，不会触发上传接口
        </p>
        <IUpload
          fileList={fileList7}
          onChange={files => {
            console.log('[Example 7] onChange:', files);
            setFileList7(files);
          }}
          onRemove={file => console.log('[Example 7] onRemove:', file)}
        />
        {fileList7.length > 0 && (
          <div style={{ marginTop: '8px', fontSize: '12px', color: '#666' }}>
            已选择文件数: {fileList7.length}
          </div>
        )}
      </div>

      {/* 自定义文件列表 */}
      <div>
        <h3 style={{ marginBottom: '8px' }}>自定义文件列表</h3>
        <p style={{ marginBottom: '16px', color: '#666' }}>
          隐藏默认列表，使用自定义渲染
        </p>
        <IUpload
          requestApi={uploadFile}
          showUploadList={false}
          fileList={fileList8}
          onChange={files => {
            console.log('[Example 8] onChange:', files);
            setFileList8(files);
          }}
        />
        <div
          style={{
            marginTop: '16px',
            border: '1px solid #eee',
            padding: '16px',
            borderRadius: '4px',
          }}>
          <h4 style={{ marginBottom: '12px' }}>Custom File List Render</h4>
          {fileList8.map((file, index) => (
            <div
              key={file.id || index}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '8px 0',
                borderBottom: '1px solid #f5f5f5',
              }}>
              <span>{file.fileName || file.name}</span>
              <span
                style={{
                  color: file.loading ? '#1890ff' : '#52c41a',
                }}>
                {file.loading ? 'Uploading...' : 'Done'}
              </span>
            </div>
          ))}
          {fileList8.length === 0 && (
            <div style={{ color: '#999' }}>No files uploaded</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Examples;
