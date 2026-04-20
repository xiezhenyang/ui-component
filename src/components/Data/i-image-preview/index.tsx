import React, { useMemo, useState } from 'react';
import { Image } from 'antd';
import type { ImageProps } from 'antd';

import IButton, { type IButtonProps } from '@/components/Navigation/i-button';

import styles from './index.module.less';

export type IImagePreviewVariant = 'name' | 'image';

export type IImagePreviewProps = Omit<
  ImageProps,
  'src' | 'preview' | 'className' | 'style'
> & {
  src: string;
  /**
   * 文件名展示文案（variant='name' 时必填；variant='image' 时可不传）
   */
  name?: string;
  /**
   * - name: 仅展示文件名，点击文件名预览
   * - image: 直接展示图片，点击图片预览
   */
  variant?: IImagePreviewVariant;
  className?: string;
  style?: React.CSSProperties;
  /**
   * variant='name' 时，文件名按钮透传属性（用于外部自定义样式等）
   * 注意：组件内部会接管 onClick 与 children
   */
  buttonProps?: Omit<IButtonProps, 'onClick' | 'children'>;
};

const IImagePreview: React.FC<IImagePreviewProps> = ({
  src,
  name,
  variant = 'name',
  className,
  style,
  buttonProps,
  ...restImageProps
}) => {
  const [open, setOpen] = useState(false);

  const preview = useMemo<ImageProps['preview']>(
    () => ({
      visible: open,
      onVisibleChange: v => setOpen(v),
    }),
    [open],
  );

  if (variant === 'image') {
    return (
      <Image
        src={src}
        className={[styles.image, className].filter(Boolean).join(' ')}
        style={style}
        preview={preview}
        {...restImageProps}
      />
    );
  }

  const displayName = name || 'Unnamed image';

  return (
    <div className={[styles.nameRoot, className].filter(Boolean).join(' ')}>
      <IButton
        variant="underline-compact"
        {...buttonProps}
        className={[styles.nameButton, buttonProps?.className]
          .filter(Boolean)
          .join(' ')}
        onClick={() => setOpen(true)}>
        {displayName}
      </IButton>

      {/* Hidden image host for preview overlay */}
      <span className={styles.previewHost} style={style}>
        <Image src={src} preview={preview} {...restImageProps} />
      </span>
    </div>
  );
};

export default IImagePreview;
