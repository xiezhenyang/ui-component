import React, { useMemo } from 'react';
import { icons, type IconName } from './icons.generated';

export interface IIconProps {
  /** 图标名称（驼峰命名，如 arrowDown、checkCircle） */
  name: IconName | (string & {});
  /** 可选样式 */
  style?: React.CSSProperties;
  /** 可选类名 */
  className?: string;
  /**
   * 强制将多色图标的 SVG 内部颜色替换为 currentColor，使其可通过 CSS `color` 控制。
   * 仅对多色图标生效（单色图标传 `className` 或 `style.color` 即可自动控色）。
   * 默认 `false`，多色图标保留资源内建的多色效果（如国旗、品牌图形）。
   * ```tsx
   * <IIcon name="someMultiColorIcon" className={isActive ? styles.active : ''} forceCurrentColor />
   * ```
   */
  forceCurrentColor?: boolean;
  /** 点击事件 */
  onClick?: (e: React.MouseEvent<HTMLSpanElement>) => void;
  /** 无障碍标签 */
  'aria-label'?: string;
  /** 是否对辅助技术隐藏（默认 true） */
  'aria-hidden'?: boolean;
}

// 简单的 UUID 生成器
const generateId = () => Math.random().toString(36).substr(2, 9);

const IGNORE_FILL_VALUES = new Set(['none', 'transparent', 'currentcolor']);

/**
 * 检测 SVG 是否为多色图标（含有 2 个及以上不同的非透明 fill/stroke 颜色值）
 */
const isMultiColorSvg = (svg: string): boolean => {
  const colorRegex = /(?:fill|stroke)="([^"]+)"/g;
  const colors = new Set<string>();
  let match;
  while ((match = colorRegex.exec(svg)) !== null) {
    const color = match[1].toLowerCase();
    if (!IGNORE_FILL_VALUES.has(color)) {
      colors.add(color);
    }
  }
  return colors.size > 1;
};

/**
 * 处理 SVG 中的 ID 冲突问题
 * 为 SVG 中的 id 添加随机后缀，并更新对应的引用
 */
const replaceIds = (svg: string): string => {
  // 匹配 id="xxx"
  const idRegex = /id="([^"]+)"/g;
  const matches = svg.matchAll(idRegex);
  const idMap = new Map<string, string>();
  const suffix = generateId();

  // 收集所有 ID 并生成新 ID
  for (const match of matches) {
    const oldId = match[1];
    if (!idMap.has(oldId)) {
      idMap.set(oldId, `${oldId}_${suffix}`);
    }
  }

  if (idMap.size === 0) return svg;

  let newSvg = svg;

  // 替换 ID 定义和引用
  idMap.forEach((newId, oldId) => {
    // 替换定义 id="oldId" -> id="newId"
    // 使用正则确保精确匹配，避免部分匹配（虽然 generated IDs 通常较长且独特）
    newSvg = newSvg.replace(new RegExp(`id="${oldId}"`, 'g'), `id="${newId}"`);

    // 替换 url(#oldId) -> url(#newId)
    newSvg = newSvg.replace(
      new RegExp(`url\\(#${oldId}\\)`, 'g'),
      `url(#${newId})`,
    );

    // 替换 xlink:href="#oldId" -> xlink:href="#newId"
    newSvg = newSvg.replace(
      new RegExp(`xlink:href="#${oldId}"`, 'g'),
      `xlink:href="#${newId}"`,
    );

    // 替换 href="#oldId" -> href="#newId"
    newSvg = newSvg.replace(
      new RegExp(`href="#${oldId}"`, 'g'),
      `href="#${newId}"`,
    );
  });

  return newSvg;
};

/**
 * 处理 SVG 内容：替换 ID 以避免冲突；按需将 fill/stroke 替换为 currentColor
 */
const processSvg = (svg: string, shouldUseCurrentColor: boolean): string => {
  let processed = replaceIds(svg);

  if (shouldUseCurrentColor) {
    processed = processed
      .replace(/fill="(?!none)[^"']*"/g, 'fill="currentColor"')
      .replace(/stroke="(?!none)[^"']*"/g, 'stroke="currentColor"');
  }

  return processed;
};

/**
 * IIcon - 通用 SVG 图标组件
 *
 * @example
 * ```tsx
 * // 基础用法
 * <IIcon name="search" />
 *
 * // 自定义大小和颜色
 * <IIcon name="close" style={{ fontSize: 24, color: '#ff4d4f' }} />
 *
 * // 带点击事件
 * <IIcon name="edit" onClick={() => console.log('clicked')} />
 * ```
 */
const IIcon: React.FC<IIconProps> = ({
  name,
  style,
  className,
  forceCurrentColor,
  onClick,
  'aria-label': ariaLabel,
  'aria-hidden': ariaHidden = !ariaLabel,
}) => {
  const svgContent = useMemo(() => {
    const raw = icons[name as IconName];
    if (!raw) {
      if (process.env.NODE_ENV !== 'production') {
        console.warn(
          `[IIcon] Icon "${name}" not found. Available icons: ${Object.keys(icons).slice(0, 5).join(', ')}...`,
        );
      }
      return '';
    }
    const multiColor = isMultiColorSvg(raw);
    // 单色图标：传了 className 或 style.color 即替换为 currentColor
    // 多色图标：仅在显式传 forceCurrentColor 时才替换
    const shouldUseCurrentColor = multiColor
      ? !!forceCurrentColor
      : !!(className || style?.color);
    const res = processSvg(raw, shouldUseCurrentColor);

    return res;
  }, [name, className, style?.color, forceCurrentColor]);

  if (!svgContent) return null;

  return (
    <span
      role="img"
      aria-label={ariaLabel}
      aria-hidden={ariaHidden}
      onClick={onClick}
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        lineHeight: 0,
        ...style,
      }}
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  );
};

export default IIcon;

// 导出类型和图标列表，方便消费方使用
export type { IconName };
export { icons, iconNames } from './icons.generated';
