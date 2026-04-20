import React, { forwardRef, useEffect, useMemo, useRef, useState } from 'react';
import { ConfigProvider, Switch, SwitchProps } from 'antd';
import './index.module.less';

interface ISwitchProps extends SwitchProps {
  /** 是否启用水波纹效果 */
  enableRipple?: boolean;
  /** 禁用态时的背景色（开启/关闭统一使用此色） */
  disabledBackground?: string;
  /** 开启态背景色（默认：var(--schemes-success-success, #0A9706)） */
  onBackground?: string;
  /** 关闭态背景色（默认：var(--schemes-neutral-neutral-4, #B4B9BF)） */
  offBackground?: string;
  /** 预设尺寸：small(36x20)、middle(48x20)、large(44x24)*/
  switchSize?: 'small' | 'middle' | 'large';
}

/**
 * 自定义水波纹，只做外发光效果，不加蒙层。
 */
const ISwitch = forwardRef<any, ISwitchProps>(
  (
    {
      enableRipple = true,
      onClick,
      onChange,
      className,
      disabledBackground = 'var(--schemes-neutral-neutral-4, #B4B9BF)',
      onBackground,
      offBackground = 'var(--schemes-neutral-neutral-4, #B4B9BF)',
      style,
      switchSize,
      checked: checkedProp,
      defaultChecked,
      ...rest
    },
    ref,
  ) => {
    const defaultOnBg = 'var(--schemes-success-success, #0A9706)';
    const defaultOffBg = 'var(--schemes-neutral-neutral-4, #B4B9BF)';

    const rippleAnimationRef = useRef<Animation | null>(null);
    const rippleGradientAnimationRef = useRef<Animation | null>(null);
    const rippleGradientElementRef = useRef<HTMLSpanElement | null>(null);
    const [innerChecked, setInnerChecked] = useState<boolean>(!!defaultChecked);

    useEffect(
      () => () => {
        rippleAnimationRef.current?.cancel();
        rippleGradientAnimationRef.current?.cancel();
        rippleGradientElementRef.current?.remove();
      },
      [],
    );

    const mergedChecked = useMemo(() => {
      if (typeof checkedProp === 'boolean') return checkedProp;
      return innerChecked;
    }, [checkedProp, innerChecked]);

    const handleClick: SwitchProps['onClick'] = (checked, e) => {
      if (enableRipple) {
        const switchElement = e.currentTarget as HTMLElement;
        rippleAnimationRef.current?.cancel();
        rippleGradientAnimationRef.current?.cancel();
        rippleGradientElementRef.current?.remove();
        rippleGradientElementRef.current = null;

        // antd Switch onClick 的 `checked` 表示“点击后的状态”
        const rippleBaseColor = checked
          ? (onBackground ?? defaultOnBg)
          : (offBackground ?? defaultOffBg);

        const wrapperElement = switchElement.closest(
          '.iswitch-ripple-wrapper',
        ) as HTMLElement | null;
        const wrapperRect = wrapperElement?.getBoundingClientRect();

        if (typeof switchElement.animate === 'function') {
          // NOTE: 使用 color-mix 将传入颜色自动应用透明度（支持 hex / var(...) 等）
          rippleAnimationRef.current = switchElement.animate(
            [
              {
                boxShadow: `0 0 0 0 color-mix(in srgb, ${rippleBaseColor} 100%, transparent 0%)`,
              },
              {
                boxShadow: `0 0 0 6px color-mix(in srgb, ${rippleBaseColor} 10%, transparent 90%)`,
              },
            ],
            {
              duration: 400,
              easing: 'ease-out',
              fill: 'none',
            },
          );
        }

        // 叠加：从内向外的径向渐变涟漪（更接近“渐变扩散”观感）
        const clientX = (e as any).clientX as number | undefined;
        const clientY = (e as any).clientY as number | undefined;
        if (
          wrapperElement &&
          wrapperRect &&
          typeof clientX === 'number' &&
          typeof clientY === 'number'
        ) {
          const diameter = Math.max(
            switchElement.clientWidth,
            switchElement.clientHeight,
          );
          const size = diameter + 12; // 给外圈留一点“扩散余量”

          const rippleEl = document.createElement('span');
          rippleGradientElementRef.current = rippleEl;

          rippleEl.style.position = 'absolute';
          rippleEl.style.left = `${clientX - wrapperRect.left}px`;
          rippleEl.style.top = `${clientY - wrapperRect.top}px`;
          rippleEl.style.width = `${size}px`;
          rippleEl.style.height = `${size}px`;
          rippleEl.style.borderRadius = '50%';
          rippleEl.style.pointerEvents = 'none';
          rippleEl.style.background = `radial-gradient(circle,
            color-mix(in srgb, ${rippleBaseColor} 45%, transparent 55%) 0%,
            color-mix(in srgb, ${rippleBaseColor} 25%, transparent 75%) 35%,
            transparent 70%
          )`;
          rippleEl.style.transform = 'translate(-50%, -50%) scale(0.2)';
          rippleEl.style.opacity = '0.7';
          rippleEl.style.zIndex = '0';

          // 插入到 Switch 之前：保证涟漪在下层，不遮住手柄
          wrapperElement.insertBefore(rippleEl, switchElement);

          rippleGradientAnimationRef.current = rippleEl.animate(
            [
              {
                transform: 'translate(-50%, -50%) scale(0.2)',
                opacity: 0.7,
              },
              {
                transform: 'translate(-50%, -50%) scale(1)',
                opacity: 0,
              },
            ],
            {
              duration: 400,
              easing: 'ease-out',
              fill: 'none',
            },
          );

          rippleGradientAnimationRef.current.onfinish = () => {
            rippleEl.remove();
            if (rippleGradientElementRef.current === rippleEl) {
              rippleGradientElementRef.current = null;
            }
          };
          rippleGradientAnimationRef.current.oncancel = () => {
            rippleEl.remove();
          };
        }
      }

      onClick?.(checked, e);
    };

    const handleChange: SwitchProps['onChange'] = (checked, e) => {
      if (typeof checkedProp !== 'boolean') {
        setInnerChecked(checked);
      }
      onChange?.(checked, e);
    };

    return (
      <ConfigProvider
        wave={{
          disabled: true,
        }}
        theme={{
          token: {
            colorPrimary: 'var(--schemes-success-success, #0A9706)',
          },
        }}>
        <span className="iswitch-ripple-wrapper">
          <Switch
            ref={ref}
            {...rest}
            checked={mergedChecked}
            onChange={handleChange}
            style={{
              ...style,
              ...(onBackground
                ? ({
                    ['--iswitch-on-bg' as any]: onBackground,
                  } as React.CSSProperties)
                : {}),
              ...(offBackground
                ? ({
                    ['--iswitch-off-bg' as any]: offBackground,
                  } as React.CSSProperties)
                : {}),
              ...(rest.disabled && disabledBackground
                ? { background: disabledBackground }
                : {}),
              ...(!rest.disabled
                ? ({
                    backgroundColor: mergedChecked
                      ? (onBackground ??
                        'var(--schemes-success-success, #0A9706)')
                      : (offBackground ??
                        'var(--schemes-neutral-neutral-4, #B4B9BF)'),
                  } as React.CSSProperties)
                : {}),
            }}
            className={`iswitch-core${
              switchSize ? ` iswitch-size-${switchSize}` : ''
            }${className ? ` ${className}` : ''}`}
            onClick={handleClick}
          />
        </span>
      </ConfigProvider>
    );
  },
);

export default ISwitch;
