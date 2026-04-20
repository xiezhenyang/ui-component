import styles from './index.module.less';
import IButton from '@/components/Navigation/i-button';
import IIcon from '@/components/General/i-icon';
// import { Spin } from 'antd';
import { useRef, useState, useEffect } from 'react';
import ISnackbar from '@/components/Feedback/i-snackbar';
import ISpin from '@/components/Feedback/i-spin';

export interface FileItem {
  fileName?: string; // 文件名
  url?: string; // 文件URL地址
  loading?: boolean; // 上传中状态
  id?: string | number; // 文件唯一标识
  name?: string; // 文件名（可选，与fileName重复）
  path?: string; // 文件路径
  rawFile?: File; // 原始文件对象（上传时使用）
}

/** 组件内置提示对应的结构化类型，供 customMessage 回调使用 */
export type IUploadMessagePayload =
  | {
      /** 上传请求失败 */
      type: 'uploadFailed';
      fileName: string;
      /** 失败项的临时 id（与 FileItem.id 一致） */
      tempId?: string | number;
    }
  | {
      /** 拖拽文件不符合 accept 限制 */
      type: 'invalidAccept';
      accept: string;
    }
  | {
      /** 已达最大数量，无法再添加文件 */
      type: 'maxCountReached';
      maxCount: number;
    }
  | {
      /** 选中文件数超过剩余槽位，已截断上传 */
      type: 'maxCountPartial';
      maxCount: number;
      /** 本次仍可上传的剩余槽位数 */
      remainingSlots: number;
    }
  | {
      /** 单文件超过大小上限 */
      type: 'fileSizeExceeded';
      fileName: string;
      maxFileSize: number;
    };

export interface IUploadProps {
  requestApi?: (formData: FormData) => Promise<FileItem>; // 上传接口，接收FormData，返回接口原始响应，不传则不会立即上传
  mode?: 'button' | 'drag'; // 上传模式：按钮 | 拖拽
  accept?: string; // 限制文件类型，如 ".jpg,.png"
  disabled?: boolean; // 是否禁用上传
  hiddenUploadArea?: boolean; // 是否隐藏上传区域（只显示文件列表）
  fileList?: FileItem[]; // 受控模式下的文件列表
  maxCount?: number; // 最大上传数量
  maxFileSize?: number; // 单个文件最大大小（MB）
  multiple?: boolean; // 是否支持多选
  onChange?: (fileList: FileItem[]) => void; // 文件列表变化回调
  onRemove?: (file: FileItem) => void; // 删除文件回调
  onPreview?: (file: FileItem) => void; // 预览文件回调
  buttonText?: string; // 按钮文本
  dragText?: string; // 拖拽区域提示文本
  className?: string; // 自定义样式类名
  style?: React.CSSProperties; // 自定义样式
  fileFieldName?: string; // FormData中文件字段名，默认'file'
  showUploadList?: boolean; // 是否显示上传列表
  /** 传入则不再自动 ISnackbar，改为回调结构化消息由业务自行提示 */
  customMessage?: (message: IUploadMessagePayload) => void;
}

const IUpload: React.FC<IUploadProps> = props => {
  const {
    requestApi,
    mode = 'button',
    accept,
    disabled,
    hiddenUploadArea,
    fileList: propsFileList,
    maxCount = 10,
    maxFileSize = 5,
    multiple,
    onChange,
    onRemove,
    onPreview,
    buttonText = 'Click to Upload',
    dragText,
    className,
    style,
    fileFieldName = 'file',
    showUploadList = true,
    customMessage,
  } = props;

  // ref：文件input元素引用，用于手动触发文件选择
  const inputRef = useRef<HTMLInputElement>(null);
  // 内部文件列表状态（初始值为外部传入的fileList或空数组）
  const [internalFileList, setInternalFileList] = useState<FileItem[]>(
    propsFileList || [],
  );
  // 拖拽状态
  const [isDragging, setIsDragging] = useState(false);
  // 判断是否为受控模式（外部传入了fileList）
  const isControlled = propsFileList !== undefined;

  // 记录是否正在上传，避免外部 fileList 变化覆盖上传中的状态
  const isUploadingRef = useRef(false);

  /**
   * 同步外部传入的 fileList
   * 仅在非上传过程中同步，避免覆盖正在上传的临时文件
   */
  useEffect(() => {
    if (propsFileList && !isUploadingRef.current) {
      setInternalFileList(propsFileList);
    }
  }, [propsFileList]);

  // 记录是否已初始化，避免初始化时触发 onChange
  const isInitializedRef = useRef(false);
  useEffect(() => {
    isInitializedRef.current = true;
  }, []);

  /**
   * 触发 onChange 回调（避免依赖循环）
   * 使用 ref 保存最新的 onChange 函数，避免因 onChange 变化导致无限循环
   */
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const customMessageRef = useRef(customMessage);
  useEffect(() => {
    customMessageRef.current = customMessage;
  }, [customMessage]);

  /** 有 customMessage 时只回调结构化消息；否则走默认 ISnackbar */
  const notifyUploadMessage = (payload: IUploadMessagePayload) => {
    const cb = customMessageRef.current;
    if (cb) {
      cb(payload);
      return;
    }
    switch (payload.type) {
      case 'uploadFailed':
        ISnackbar.error(`File "${payload.fileName}" upload failed.`);
        break;
      case 'invalidAccept':
        ISnackbar.warning(`Only ${payload.accept} files are allowed.`);
        break;
      case 'maxCountReached':
        ISnackbar.warning(`Maximum ${payload.maxCount} files allowed.`);
        break;
      case 'maxCountPartial':
        ISnackbar.warning(
          `Maximum ${payload.maxCount} files allowed. Only ${payload.remainingSlots} more file(s) can be uploaded.`,
        );
        break;
      case 'fileSizeExceeded':
        ISnackbar.error(
          `File "${payload.fileName}" exceeds the maximum size of ${payload.maxFileSize}MB.`,
        );
        break;
      default: {
        const _exhaustive: never = payload;
        return _exhaustive;
      }
    }
  };

  /**
   * 文件列表变化时触发 onChange
   * 仅在非受控模式下触发，受控模式由外部管理
   * 跳过初始化时的触发
   */
  useEffect(() => {
    if (isControlled) return; // 受控模式下不触发
    if (!isInitializedRef.current) return; // 初始化时不触发
    onChangeRef.current?.(internalFileList);
  }, [internalFileList, isControlled]);

  // 是否禁用上传：外部传入disabled 或 文件数量达到上限
  const isDisabled = disabled || internalFileList.length >= maxCount;

  /**
   * 触发 onChange 回调的统一方法
   * 受控模式下手动触发，非受控模式由 useEffect 自动触发
   */
  const triggerOnChange = (newList: FileItem[]) => {
    if (isControlled) {
      onChangeRef.current?.(newList);
    }
  };

  /**
   * 处理上传失败的统一逻辑
   * 1. 提示错误信息
   * 2. 从文件列表中移除失败的文件
   */
  const handleUploadFail = (
    tempItemId: string | number | undefined,
    fileName: string,
  ) => {
    notifyUploadMessage({
      type: 'uploadFailed',
      fileName,
      tempId: tempItemId,
    });
    setInternalFileList(prev => {
      const newList = prev.filter(item => item?.id !== tempItemId);
      triggerOnChange(newList);
      return newList;
    });
  };

  /**
   * 点击按钮触发文件选择
   */
  const handleButtonClick = () => {
    if (isDisabled) return;
    inputRef.current?.click();
  };

  /**
   * 拖拽经过上传区域
   * 阻止默认行为并设置拖拽状态
   */
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDisabled) {
      setIsDragging(true);
    }
  };

  /**
   * 拖拽离开上传区域
   * 取消拖拽状态
   */
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  /**
   * 放下文件到上传区域
   * 获取文件列表并调用上传逻辑
   */
  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (isDisabled) return;

    const files = e.dataTransfer.files;
    if (!files || files.length === 0) return;

    // 如果未开启多选，只取第一个文件
    let fileArray = multiple ? Array.from(files) : [files[0]];

    // 拖拽上传时校验文件类型（input 的 accept 对拖拽无效）
    if (accept) {
      fileArray = fileArray.filter(file => {
        const acceptTypes = accept.split(',').map(t => t.trim().toLowerCase());
        const fileName = file.name.toLowerCase();
        const fileType = file.type.toLowerCase();
        return acceptTypes.some(type => {
          if (type.startsWith('.')) {
            // 扩展名匹配，如 .jpg
            return fileName.endsWith(type);
          } else if (type.endsWith('/*')) {
            // MIME 通配符匹配，如 image/*
            return fileType.startsWith(type.replace('/*', '/'));
          } else {
            // 完整 MIME 类型匹配
            return fileType === type;
          }
        });
      });
      if (fileArray.length === 0) {
        notifyUploadMessage({ type: 'invalidAccept', accept });
        return;
      }
    }

    // 复用上传逻辑
    await processFiles(fileArray);
  };

  /**
   * 处理文件上传的核心逻辑
   * 1. 校验文件数量和大小
   * 2. 添加临时文件项到列表（loading状态）
   * 3. 并发上传所有文件
   * 4. 上传成功后更新文件信息，失败则移除
   */
  const processFiles = async (fileArray: File[]) => {
    // 计算剩余可上传数量，确保不为负数
    const remainingSlots = Math.max(0, maxCount - internalFileList.length);

    if (remainingSlots === 0) {
      notifyUploadMessage({ type: 'maxCountReached', maxCount });
      return;
    }

    // 检查文件数量限制
    if (fileArray.length > remainingSlots) {
      notifyUploadMessage({
        type: 'maxCountPartial',
        maxCount,
        remainingSlots,
      });
    }

    // 按数量限制过滤文件
    const filesToUpload = fileArray.slice(0, remainingSlots);

    // 按大小过滤文件并提示
    const validFiles: File[] = [];
    for (const file of filesToUpload) {
      const fileSizeMB = file.size / 1024 / 1024;
      if (fileSizeMB > maxFileSize) {
        notifyUploadMessage({
          type: 'fileSizeExceeded',
          fileName: file.name,
          maxFileSize,
        });
      } else {
        validFiles.push(file);
      }
    }

    if (validFiles.length === 0) {
      return;
    }

    // 标记开始上传，防止外部 fileList 变化覆盖状态
    if (requestApi) {
      isUploadingRef.current = true;
    }

    // 添加文件到列表并设置 loading 状态
    // 生成临时ID（时间戳 + 索引 + 随机字符串）确保唯一性
    const tempFileItems: FileItem[] = validFiles.map((file, index) => ({
      fileName: file.name,
      loading: !!requestApi,
      id: `temp_${Date.now()}_${index}_${Math.random().toString(36).slice(2)}`,
      rawFile: file,
    }));

    // 使用函数式更新避免状态竞态问题
    setInternalFileList(prev => {
      const newList = [...prev, ...tempFileItems];
      triggerOnChange(newList);
      return newList;
    });

    if (!requestApi) {
      return;
    }

    // 并发上传所有文件（使用 Promise.all 提升性能）
    try {
      await Promise.all(
        validFiles.map(async (file, i) => {
          const tempItem = tempFileItems[i];

          try {
            // 构造 FormData
            const formData = new FormData();
            formData.append(fileFieldName, file);
            const result: any = await requestApi?.(formData);

            // 上传成功，合并接口返回的字段（保留原文件名）
            setInternalFileList(prev => {
              const newList = prev.map(item =>
                item?.id === tempItem.id
                  ? {
                      ...item,
                      url: result?.url,
                      // 使用 !== undefined 避免 id 为 0 时被误判
                      id: result?.id !== undefined ? result.id : item.id,
                      name: result?.name,
                      path: result?.path,
                      loading: false,
                    }
                  : item,
              );
              triggerOnChange(newList);
              return newList;
            });
          } catch (error) {
            // 捕获上传异常并打印日志
            console.error('Upload error:', error);
            handleUploadFail(tempItem.id, file.name);
          }
        }),
      );
    } finally {
      // 上传完成（无论成功失败），解除上传锁定
      isUploadingRef.current = false;
    }
  };

  /**
   * 文件选择变化回调（点击按钮选择文件）
   * 获取文件列表并调用上传逻辑，上传后重置input
   */
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    await processFiles(Array.from(files));

    // 重置 input，允许重复上传同一文件
    if (inputRef.current) inputRef.current.value = '';
  };

  /**
   * 删除文件
   * 从列表中移除文件并触发 onRemove 回调
   */
  const handleRemove = (
    file: FileItem,
    e: React.MouseEvent<HTMLSpanElement>,
  ) => {
    e.stopPropagation(); // 阻止事件冒泡，避免触发 onPreview
    const newFileList = internalFileList.filter(item => item !== file);
    setInternalFileList(newFileList);
    triggerOnChange(newFileList);
    onRemove?.(file);
  };

  /**
   * 预览文件
   * loading状态下不触发，调用外部传入的 onPreview
   */
  const handlePreview = (file: FileItem) => {
    if (file.loading) return;
    onPreview?.(file);
  };

  return (
    <div className={className} style={style}>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
      {!hiddenUploadArea && (
        <div className={styles.uploadArea}>
          {mode === 'button' && (
            <IButton
              icon="upload"
              variant="outline"
              disabled={isDisabled}
              onClick={handleButtonClick}>
              {buttonText}
            </IButton>
          )}
          {mode === 'drag' && (
            <div
              className={`${styles.dragUploadBox} ${isDragging ? styles.dragging : ''}`}
              onClick={handleButtonClick}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}>
              <IIcon name="upload" className={styles.dragUploadIcon}></IIcon>
              <div className={styles.dragUploadText}>
                <span className={styles.dragUploadFirstText}>
                  Click to upload
                </span>
                <span className={styles.dragUploadSecondText}>
                  {' '}
                  or drag here
                </span>
              </div>
              <div className={styles.dragUploadDescription}>
                {dragText ||
                  `You can upload up to ${maxCount} files at a time (Max ${maxFileSize}MB). Supported
                formats: ${accept ?? ''}`}
              </div>
            </div>
          )}
        </div>
      )}
      {showUploadList && internalFileList.length > 0 && (
        <div className={styles.fileListBox}>
          {internalFileList.map((file, index) => {
            // 空值防护：跳过空文件项
            if (!file) return null;
            return (
              <div
                key={file.id ?? index}
                className={styles.fileItemBox}
                onClick={() => handlePreview(file)}>
                {file.loading && (
                  <div className={styles.fileItemLoading}>
                    <ISpin size="small" />
                  </div>
                )}
                <IIcon
                  forceCurrentColor
                  name="attachment"
                  className={styles.fileIcon}
                />
                <span
                  className={[
                    styles.fileName,
                    'Body-Standard-Regular',
                    'TextOverflow',
                  ].join(' ')}>
                  {file.fileName || file.name || 'Unnamed file'}
                </span>
                {!disabled && (
                  <IIcon
                    name="delete"
                    className={styles.fileDeleteIcon}
                    onClick={e => handleRemove(file, e)}
                  />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default IUpload;
