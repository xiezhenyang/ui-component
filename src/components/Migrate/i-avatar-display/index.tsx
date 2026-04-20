import { useState, useEffect, useMemo } from 'react';
import { Avatar } from 'antd';
import styles from './index.module.less';

type AvatarDisplayProps = {
  /** 头像图片 ID */
  id?: string | number;
  /** 头像图片 URL（当 url 存在时，不发起获取头像地址的请求） */
  url?: string;
  /** 头像 alt 文本 */
  alt?: string;
  /** 自定义样式类名 */
  className?: string;
  /** 头像样式 */
  style?: React.CSSProperties;
  /** 头像加载失败时的占位符 */
  fallback?: React.ReactNode;
  /** 占位符显示的文本（用于显示首字母） */
  placeholderText?: string;
  /** Avatar 形状，默认为 square */
  shape?: 'circle' | 'square';
  /** Avatar 尺寸 */
  size?: number | 'large' | 'small' | 'default';
  /** 通过 ID 获取文件 URL 的方法 */
  getFileUrl?: (params: { id: string | number }) => Promise<string>;
};

/**
 * 头像展示组件
 * 通过头像图片 ID 调用 API 获取图片 URL 并使用 Avatar 组件展示
 * 当 url 存在时，直接使用 url，不发起 API 请求
 */
const AvatarDisplay = ({
  id,
  url,
  alt = 'avatar',
  className,
  style,
  fallback,
  placeholderText,
  shape = 'square',
  size,
  getFileUrl,
}: AvatarDisplayProps) => {
  const [imageUrl, setImageUrl] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [imageLoaded, setImageLoaded] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  // 计算 Avatar 尺寸和样式
  const { borderRadius, avatarStyle, avatarSizeProp } = useMemo(() => {
    const calculatedSize =
      size ||
      (typeof style?.width === 'number'
        ? style.width
        : typeof style?.width === 'string'
          ? parseInt(style.width)
          : 64);

    const calculatedBorderRadius =
      style?.borderRadius || (shape === 'square' ? '12px' : '50%');

    // 确定最终的宽高：优先使用 style 中的，否则使用 calculatedSize
    const finalWidth =
      style?.width ||
      (typeof calculatedSize === 'number' ? calculatedSize : undefined);
    const finalHeight =
      style?.height ||
      (typeof calculatedSize === 'number' ? calculatedSize : undefined);

    // 基础样式配置（用于占位符和 loading 状态）
    const baseStyle: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: finalWidth,
      height: finalHeight,
      borderRadius: calculatedBorderRadius,
      color: 'var(--schemes-background-on-background)',
      background: 'var(--schemes-outlines-outline-variant)',
    };

    // 合并样式：先合并用户传入的 style，再应用基础样式（确保宽高不被覆盖）
    const mergedStyle: React.CSSProperties = {
      ...style,
      ...baseStyle,
    };

    return {
      borderRadius: calculatedBorderRadius,
      avatarStyle: mergedStyle,
      // 当 calculatedSize 是数字时，使用 style 设置宽高，size prop 设为 undefined
      // 当 calculatedSize 是字符串时，使用 size prop
      avatarSizeProp:
        typeof calculatedSize === 'number' ? undefined : calculatedSize,
    };
  }, [size, style, shape]);

  // 获取占位符显示的文本
  const placeholderTextDisplay = useMemo(() => {
    if (!placeholderText) return '?';
    return placeholderText === '?'
      ? '?'
      : placeholderText.charAt(0).toUpperCase();
  }, [placeholderText]);

  // 默认占位符：显示首字母或问号
  const defaultPlaceholder = useMemo(
    () => (
      <Avatar shape={shape} size={avatarSizeProp} style={avatarStyle}>
        {placeholderTextDisplay}
      </Avatar>
    ),
    [shape, avatarSizeProp, avatarStyle, placeholderTextDisplay],
  );

  useEffect(() => {
    const fetchImageUrl = async () => {
      // 如果 url 存在，直接使用 url，不发起 API 请求
      if (url) {
        setImageUrl(url);
        setError(false);
        setLoading(false);
        return;
      }

      // 如果 url 不存在且 id 也不存在，重置状态
      if (!id) {
        setImageUrl('');
        setImageLoaded(false);
        setError(false);
        setLoading(false);
        return;
      }

      // 如果没有传入 getFileUrl 方法，无法获取图片
      if (!getFileUrl) {
        console.warn(
          'AvatarDisplay: getFileUrl is required when using id prop',
        );
        setError(true);
        setLoading(false);
        return;
      }

      // 当 url 不存在但 id 存在时，才调用 API 获取 URL
      try {
        setLoading(true);
        setError(false);
        setImageLoaded(false);
        const fetchedUrl = await getFileUrl({ id });
        if (fetchedUrl) {
          setImageUrl(fetchedUrl);
          // 不在这里设置 loading 为 false，等待图片实际加载完成
        } else {
          setError(true);
          setLoading(false);
        }
      } catch (err) {
        console.log('Failed to get avatar URL:', err);
        setError(true);
        setLoading(false);
      }
    };

    fetchImageUrl();
  }, [id, url, getFileUrl]);

  // 预加载图片，等待图片实际加载完成
  useEffect(() => {
    if (!imageUrl) {
      return;
    }

    const img = new Image();
    img.onload = () => {
      setImageLoaded(true);
      setLoading(false);
    };
    img.onerror = () => {
      setError(true);
      setLoading(false);
    };
    img.src = imageUrl;

    // 如果组件卸载或 imageUrl 变化，取消加载
    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [imageUrl]);

  // 如果既没有 id 也没有 url，显示占位符
  if (!id && !url) {
    return fallback || defaultPlaceholder;
  }

  if (loading || (imageUrl && !imageLoaded && !error)) {
    return (
      <Avatar
        shape={shape}
        size={avatarSizeProp}
        style={avatarStyle}
        className={className}>
        <div className={styles.loading} />
      </Avatar>
    );
  }

  if (error || !imageUrl) {
    return <>{fallback || defaultPlaceholder}</>;
  }

  return (
    <Avatar
      shape={shape}
      size={avatarSizeProp}
      src={imageUrl}
      alt={alt}
      className={className}
      style={{
        borderRadius,
        width: avatarStyle.width,
        height: avatarStyle.height,
        ...style,
      }}
      onError={() => {
        setError(true);
        setLoading(false);
        return false;
      }}>
      {placeholderTextDisplay}
    </Avatar>
  );
};

export default AvatarDisplay;
