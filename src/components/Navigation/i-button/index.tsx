import React, { ButtonHTMLAttributes, useState } from 'react';

import IIcon from '@/components/General/i-icon';
import { type IconName } from '@/components/General/i-icon/icons.generated';

import styles from './index.module.less';

/**
 * 按钮变体类型
 * - `solid`: 实心按钮（默认）
 * - `outline`: 轮廓按钮
 * - `text-secondary`: 文本次要按钮
 * - `underline`: 下划线按钮
 * - `text-primary`: 文本主要按钮
 * - `underline-compact`: 紧凑下划线按钮
 * - `outline-error`: 错误轮廓按钮
 * - `warning`: 警告按钮
 */
export type ButtonVariant =
  | 'solid'
  | 'outline'
  | 'text-secondary'
  | 'underline'
  | 'text-primary'
  | 'underline-compact'
  | 'outline-error'
  | 'warning';

/**
 * 按钮尺寸
 * - `small`: 小号 (34px)
 * - `medium`: 中号 (44px，默认)
 * - `large`: 大号 (56px)
 */
export type ButtonSize = 'small' | 'medium' | 'large';

/**
 * 紧凑下划线按钮的颜色变体
 * 仅在 `variant='underline-compact'` 时生效
 */
export type UnderlineCompactColor = 'primary' | 'secondary' | 'error';

/**
 * IButton 组件属性
 */
export interface IButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'type' | 'size'
> {
  /** 按钮类型 @default 'button' */
  htmlType?: 'submit' | 'button' | 'reset';
  /** 按钮内容 */
  children?: React.ReactNode;
  /** 图标名称（来自 IIcon 组件） */
  icon?: IconName | (string & {});
  /** 图标自定义样式 */
  iconStyle?: React.CSSProperties;
  /** 图标位置 @default 'start' */
  iconPosition?: 'start' | 'end';
  /** 按钮变体 @default 'solid' */
  variant?: ButtonVariant;
  /** 按钮尺寸 @default 'medium' */
  size?: ButtonSize;
  /** 仅显示图标（无文本） */
  iconOnly?: boolean;
  /** 紧凑下划线按钮的颜色变体 @default 'primary' */
  underlineColor?: UnderlineCompactColor;
  /** 固定宽度 (140px) */
  fixedWidth?: boolean;
  /** 将按钮宽度调整为其父宽度的选项 */
  block?: boolean;
  /** 加载状态 */
  loading?: boolean;
  /** 是否开启点击波纹效果（默认仅 exclude text/underline variants） */
  wave?: boolean;
}

/**
 * IButton - 通用按钮组件
 *
 * 不依赖 Ant Design，使用原生 button 元素实现的轻量级组件。
 *
 * @example
 * ```tsx
 * // 基础用法
 * <IButton>默认按钮</IButton>
 * <IButton variant="solid">实心按钮</IButton>
 * <IButton variant="outline">轮廓按钮</IButton>
 *
 * // 不同尺寸
 * <IButton size="small">小号</IButton>
 * <IButton size="medium">中号</IButton>
 * <IButton size="large">大号</IButton>
 *
 * // 带图标
 * <IButton icon="search">搜索</IButton>
 *
 * // 加载状态
 * <IButton loading>提交中</IButton>
 * ```
 */
const IButton = React.forwardRef<HTMLButtonElement, IButtonProps>(
  (
    {
      children,
      icon,
      iconPosition = 'start',
      variant = 'solid',
      size = 'medium',
      htmlType = 'button',
      iconOnly = false,
      iconStyle,
      className,
      disabled = false,
      underlineColor = 'primary',
      fixedWidth = false,
      loading = false,
      block = false,
      onClick,
      wave = false,
      ...rest
    },
    ref,
  ) => {
    const [wavePhase, setWavePhase] = useState<'idle' | 'active' | 'out'>(
      'idle',
    );
    // 如果只有图标且没有 children，自动设置为 iconOnly
    const isIconOnly = iconOnly || (icon && !children);

    // 为 underline-compact 变体添加颜色类
    const underlineColorClass =
      variant === 'underline-compact' && underlineColor
        ? styles[`button-underline-compact-${underlineColor}`]
        : null;

    // 实际是否禁用（原生 disabled 或 loading 状态）
    const isDisabled = disabled || loading;

    const classes = [
      styles.button,
      styles[`button-${variant}`],
      styles[`button-${size}`],
      isIconOnly && styles['button-iconOnly'],
      isDisabled && styles['button-disabled'],
      loading && styles['button-loading'],
      fixedWidth && styles['button-fixedWidth'],
      block && styles['button-block'],
      underlineColorClass,
      wavePhase === 'active' && styles['button-wave-active'],
      wavePhase === 'out' && styles['button-wave-out'],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled || loading) return;

      // Only trigger ripple for specific variants
      // If wave prop is provided, it takes precedence. Otherwise use default variant logic.
      const shouldRipple =
        wave ??
        ['solid', 'outline', 'outline-error', 'warning'].includes(variant);

      if (shouldRipple) {
        // 立即设置为 active，然后在下一帧切换到 out 以触发 transition
        setWavePhase('idle');
        requestAnimationFrame(() => {
          setWavePhase('active');
          requestAnimationFrame(() => {
            setWavePhase('out');
          });
        });
      }

      onClick?.(e);
    };

    const handleTransitionEnd = (e: React.TransitionEvent) => {
      // 当 opacity transition 结束时重置
      if (e.propertyName === 'opacity' && wavePhase === 'out') {
        setWavePhase('idle');
      }
    };

    return (
      <button
        type={htmlType}
        className={classes}
        disabled={isDisabled}
        ref={ref}
        onClick={handleClick}
        onTransitionEnd={handleTransitionEnd}
        {...rest}>
        {loading && (
          <IIcon
            name="loading"
            className={`${styles.icon} ${styles.iconLoading}`}
            style={iconStyle}
          />
        )}
        {!loading && iconPosition === 'start' && icon && (
          <IIcon name={icon} className={styles.icon} style={iconStyle} />
        )}
        {children && !isIconOnly && (
          <span className={styles.text}>{children}</span>
        )}
        {!loading && iconPosition === 'end' && icon && (
          <IIcon name={icon} className={styles.icon} style={iconStyle} />
        )}
      </button>
    );
  },
);

IButton.displayName = 'IButton';

export default React.memo(IButton);
