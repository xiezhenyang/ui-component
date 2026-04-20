import React, { useEffect, useState } from 'react';
import { Upload, UploadProps } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import styles from './index.module.less';
import IIcon from '@/components/General/i-icon';
import { ISnackbar } from '@/components/Feedback';

// 兼容 Form.Item
type AvatarUploaderCustomProps = {
  value?: string; // 期望是上传后的 URL 或文件 ID
  onChange?: (value: string) => void;
  /** 通过 ID 获取文件 URL 的方法 */
  getFileUrl?: (params: { id: string }) => Promise<string>;
  /** 上传文件的方法 */
  uploadFile?: (
    file: File,
    options?: {
      onProgress?: (event: { loaded: number; total?: number }) => void;
    },
  ) => Promise<{ id: string }>;
};

type AvatarUploaderProps = AvatarUploaderCustomProps & UploadProps;

// 检查图片是否符合要求
const beforeUploadCheck = (file: File) => {
  const isImg =
    file.type === 'image/jpeg' ||
    file.type === 'image/png' ||
    file.type === 'image/jpg';
  if (!isImg) {
    ISnackbar.error('Please upload JPG/PNG file');
  }
  const isLt10M = file.size / 1024 / 1024 < 10;
  if (!isLt10M) {
    ISnackbar.error('Image must smaller than 10MB');
  }
  return isImg && isLt10M;
};

export default function AvatarUploader({
  value,
  onChange,
  getFileUrl,
  uploadFile,
  ...restProps
}: AvatarUploaderProps) {
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>('');

  const getAvatarUrl = async (id: string) => {
    if (!getFileUrl) {
      console.warn(
        'AvatarUploader: getFileUrl is required when using value prop',
      );
      return;
    }
    try {
      const url = await getFileUrl({ id });
      console.log('Fetched avatar URL:', url);
      setImageUrl(url);
    } catch (error) {
      console.log('Failed to get avatar URL:', error);
    }
  };

  useEffect(() => {
    console.log('AvatarUploader received value:', value);
    if (value) {
      getAvatarUrl(value);
    }
  }, [value]);

  const customUploadRequest = async ({
    file,
    onSuccess,
    onError,
    onProgress,
  }: any) => {
    if (!uploadFile) {
      const errorMsg = 'uploadFile method is required';
      onError(new Error(errorMsg));
      ISnackbar.error(errorMsg);
      return;
    }

    const axiosOnProgress = (event: { loaded: number; total?: number }) => {
      // Antd Upload 的 onProgress 需要一个 percent 值和 file 对象
      if (event.total) {
        onProgress({ percent: (event.loaded / event.total) * 100 }, file);
      }
    };

    setLoading(true);

    try {
      const data = await uploadFile(file, {
        onProgress: axiosOnProgress,
      });
      if (data && data?.id) {
        // 成功，将 data 传递给 onSuccess (Antd Upload 组件的内置成功回调)
        onSuccess(data, file);
        ISnackbar.success('Upload successful');
      } else {
        // 失败
        const errorMsg = 'Upload failed';
        onError(new Error(errorMsg), data);
        ISnackbar.error(errorMsg);
      }
    } catch (error: any) {
      const httpErrorMsg = error?.msg || 'Network error';
      onError(error);
      !error?.msg && ISnackbar.error(httpErrorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadChange = (info: any) => {
    if (info.file.status === 'uploading') {
      imageUrl && setImageUrl('');
      return;
    }
    // 上传完成后的回调
    if (info.file.status === 'done') {
      // 获取 API 返回的 url
      const fileId = info.file.response.id;
      // 更新 Form.Item 的值
      onChange && onChange(fileId);
    }
  };

  const uploadButton = (
    <button
      style={{
        border: 0,
        background: 'none',
        cursor: restProps.disabled ? 'not-allowed' : 'pointer',
      }}
      type="button">
      {loading ? (
        <LoadingOutlined />
      ) : (
        <IIcon name="camera" className={styles.uploadIcon} />
      )}
      <div className={styles.uploadText}>Upload</div>
    </button>
  );

  return (
    <Upload
      name="avatar"
      listType="picture-circle"
      showUploadList={false} // 不显示上传列表
      beforeUpload={beforeUploadCheck} // 添加预检查
      customRequest={customUploadRequest} // 使用自定义上传
      onChange={handleUploadChange}
      className={styles.avatarUploader}
      {...restProps}>
      {imageUrl ? (
        <img
          draggable={false}
          src={imageUrl}
          alt="avatar"
          style={{ width: '100%' }}
        />
      ) : (
        uploadButton
      )}
    </Upload>
  );
}
