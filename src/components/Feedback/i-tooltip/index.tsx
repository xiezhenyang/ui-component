import React, { useRef, useState, useEffect } from 'react';
import { Tooltip } from 'antd';
import type { TooltipProps } from 'antd';

import TooltipArrow from './TooltipArrow';
import styles from './index.module.less';

export type ITooltipProps = TooltipProps & {
  /**
   * Tooltip 类型
   * @default 'default'
   */
  type?: 'default' | 'warning' | 'error';

  /**
   * 是否显示箭头 - 目前只支持 type === 'error' 时显示
   * @default false
   */
  arrow?: boolean;

  /**
   * 是否只在内容溢出时显示 Tooltip
   * true: 只在内容出现省略号时显示 Tooltip
   * false: 始终显示 Tooltip
   * @default false
   */
  ellipsis?: boolean;

  /**
   * 配置溢出多少行后显示省略号
   * 只在 ellipsis 为 true 时生效
   * @default 1
   */
  ellipsisLine?: number;
};

const ITooltip: React.FC<ITooltipProps> = ({
  children,
  type = 'default',
  title,
  overlayClassName,
  rootClassName,
  placement = 'top',
  classNames,
  ellipsis = false,
  ellipsisLine = 1,
  ...restProps
}) => {
  const childRef = useRef<HTMLDivElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  // 检测内容是否溢出
  useEffect(() => {
    if (!ellipsis || !childRef.current) return;

    const element = childRef.current;
    const checkOverflow = () => {
      const isOverflow =
        element.scrollWidth > element.clientWidth ||
        element.scrollHeight > element.clientHeight;
      setIsOverflowing(isOverflow);
    };

    checkOverflow();

    // 监听窗口大小变化
    const resizeObserver = new ResizeObserver(checkOverflow);
    resizeObserver.observe(element);

    return () => {
      resizeObserver.disconnect();
    };
  }, [ellipsis, children]);

  // Wrap title with custom arrow
  const renderTitle = () => {
    if (!title) return null;

    // Handle RenderFunction type - if title is a function, call it to get the ReactNode
    const titleContent = typeof title === 'function' ? title() : title;

    return (
      <div className={styles.tooltipContentWrapper}>
        <TooltipArrow
          arrow={restProps.arrow}
          type={type}
          placement={placement}
        />
        {titleContent}
      </div>
    );
  };

  // 根据 ellipsis 模式决定是否显示 Tooltip
  const shouldShowTooltip = ellipsis ? isOverflowing : true;

  const wrappedChildren = ellipsis
    ? ellipsisLine === 1
      ? // 单行省略:直接在元素上应用样式
        React.cloneElement(children as React.ReactElement, {
          ref: childRef,
          className:
            `${(children as React.ReactElement).props.className || ''} ${styles.ellipsisWrapper}`.trim(),
          style: {
            ...(children as React.ReactElement).props.style,
          },
        })
      : // 多行省略:创建内层包装元素,保留原容器的 padding 等样式
        React.cloneElement(children as React.ReactElement, {
          children: (
            <div
              ref={childRef}
              className={styles.ellipsisMultiLine}
              style={{
                WebkitLineClamp: ellipsisLine,
              }}>
              {(children as React.ReactElement).props.children}
            </div>
          ),
        })
    : children;

  return (
    <Tooltip
      title={shouldShowTooltip ? renderTitle() : null}
      placement={placement}
      arrow={false} // Disable default arrow
      classNames={{
        ...classNames,
        root: [
          styles.tooltipOverlay,
          styles[type],
          overlayClassName,
          rootClassName,
          classNames?.root,
        ]
          .filter(Boolean)
          .join(' '),
      }}
      {...restProps}>
      {wrappedChildren}
    </Tooltip>
  );
};

export default ITooltip;
