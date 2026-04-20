import { useMemo, forwardRef, useState, useRef, useEffect } from 'react';
import { Table, TableProps, ConfigProvider } from 'antd';
import type {
  ColumnsType,
  ColumnType,
  TablePaginationConfig,
  TableRef,
} from 'antd/es/table';
import styles from './index.module.less';
import { IPaginationProps } from '../i-pagination';
import IPagination from '../i-pagination';
import IEmpty from '../i-empty';
import type { IEmptyProps } from '../i-empty';
import ISpin from '@/components/Feedback/i-spin';
import IIcon from '@/components/General/i-icon';

type ExpandableConfigType<RecordType> = TableProps<RecordType>['expandable'];

type ExpandIconProps<RecordType> =
  NonNullable<
    NonNullable<ExpandableConfigType<RecordType>>['expandIcon']
  > extends (props: infer P) => React.ReactNode
    ? P
    : never;

// 导出 antd 的类型供外部使用
export type { ColumnsType, ColumnType, TablePaginationConfig, TableRef };

// 创建严格类型的 ColumnType，确保 dataIndex 匹配泛型类型的键
export type StrictColumnType<T> = Omit<ColumnType<T>, 'dataIndex'> & {
  dataIndex?: keyof T | (keyof T)[];
};

// 使用该泛型工具检测 columns dataIndex 的合法性
export type StrictColumnsType<T> = StrictColumnType<T>[];

export interface ITableProps<RecordType = Record<string, unknown>> extends Omit<
  TableProps<RecordType>,
  'bordered' | 'size' | 'pagination' | 'loading'
> {
  /** 自定义类名 */
  className?: string;
  /** 自定义样式 */
  style?: React.CSSProperties;
  /** 是否显示分页器 */
  showPagination?: boolean;
  /** 分页配置 */
  pagination?: IPaginationProps;
  /** 是否固定表头（需要外层容器有固定高度） */
  fixedHeader?: boolean;
  /** 是否显示加载状态 */
  loading?: boolean;
  /** 自定义空状态 */
  emptyConfig?: IEmptyProps;
}

interface ITableType {
  <RecordType = Record<string, unknown>>(
    props: ITableProps<RecordType> & React.RefAttributes<TableRef>,
  ): React.JSX.Element;
}

const ITable = forwardRef<TableRef, ITableProps>((props, ref) => {
  const {
    className,
    style,
    showPagination,
    pagination,
    fixedHeader,
    loading,
    emptyConfig,
    expandable,
    ...restProps
  } = props;

  // 容器 ref，用于动态高度计算
  const containerRef = useRef<HTMLDivElement>(null);
  // 是否需要滚动（内容超出容器高度）
  const [needScroll, setNeedScroll] = useState(false);

  // 动态高度计算：比较表格内容高度与父容器可用高度
  useEffect(() => {
    if (!fixedHeader || !containerRef.current) return;

    const container = containerRef.current;
    const parentElement = container.parentElement;
    if (!parentElement) return;

    // 计算表格可用高度与内容总高度
    const getTableHeights = (parentHeight: number) => {
      const paginationHeight =
        container.querySelector(`.${styles.paginationBox}`)?.clientHeight ?? 0;
      const availableHeight = parentHeight - paginationHeight;
      const headerHeight =
        container.querySelector('.ant-table-thead')?.clientHeight ?? 0;
      const contentHeight =
        container.querySelector('.ant-table-tbody')?.scrollHeight ?? 0;
      const totalTableHeight = headerHeight + contentHeight + 2;
      return { availableHeight, totalTableHeight };
    };

    // 根据高度判断是否需要开启纵向滚动
    const checkNeedScroll = () => {
      const parentHeight = parentElement.clientHeight;
      if (parentHeight === 0) return;
      const { availableHeight, totalTableHeight } =
        getTableHeights(parentHeight);
      setNeedScroll(totalTableHeight > availableHeight);
    };

    // 监听 tbody 高度变化，驱动滚动判断
    let tbodyObserver: ResizeObserver | null = null;

    // 绑定 tbody 的尺寸监听，驱动滚动判断更新
    const observeTbody = () => {
      const tbodyEl = container.querySelector('.ant-table-tbody');
      if (!tbodyEl) return;
      if (tbodyObserver) tbodyObserver.disconnect();
      // 绑定到当前 tbody，避免 tbody 被替换后失效
      tbodyObserver = new ResizeObserver(checkNeedScroll);
      tbodyObserver.observe(tbodyEl);
    };

    // 等待表格渲染后再绑定并计算
    const timer = setTimeout(() => {
      observeTbody();
      checkNeedScroll();
    }, 0);

    // 监听父容器高度变化
    const resizeObserver = new ResizeObserver(checkNeedScroll);
    resizeObserver.observe(parentElement);

    // 监听 DOM 结构变化，捕获 tbody 重新挂载场景
    const mutationObserver = new MutationObserver(() => {
      observeTbody();
      checkNeedScroll();
    });
    mutationObserver.observe(container, { childList: true, subtree: true });

    return () => {
      clearTimeout(timer);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      tbodyObserver?.disconnect();
    };
  }, [fixedHeader, restProps.dataSource, showPagination]);

  // 修复固定列阴影在窗口缩放时不自动更新的问题
  // antd 通过监听滚动事件来控制固定列阴影，窗口缩放时需要手动触发滚动事件
  useEffect(() => {
    if (!fixedHeader || !containerRef.current) return;

    const container = containerRef.current;

    // 获取表格横向/纵向滚动容器
    const getScrollContainer = () =>
      container.querySelector('.ant-table-body') ||
      container.querySelector('.ant-table-content');

    // 触发滚动事件，刷新固定列阴影状态
    const triggerScrollCheck = () => {
      const scrollContainer = getScrollContainer();
      if (scrollContainer) scrollContainer.dispatchEvent(new Event('scroll'));
    };

    // 使用 ResizeObserver 监听表格容器尺寸变化
    const resizeObserver = new ResizeObserver(() => {
      // 使用 requestAnimationFrame 确保在布局完成后触发
      requestAnimationFrame(triggerScrollCheck);
    });

    resizeObserver.observe(container);

    // 初始触发一次，确保初始状态正确
    requestAnimationFrame(triggerScrollCheck);

    return () => {
      resizeObserver.disconnect();
    };
  }, [fixedHeader]);

  // 判断是否有数据
  const hasData = useMemo(
    () => (restProps.dataSource?.length ?? 0) > 0,
    [restProps.dataSource],
  );

  // 判断是否显示分页
  const shouldShowPagination = useMemo(() => {
    return Boolean(showPagination && hasData && pagination);
  }, [showPagination, hasData, pagination]);

  // 自定义空状态
  const emptyNode = useMemo(() => {
    return <IEmpty {...emptyConfig} />;
  }, [emptyConfig]);

  // 计算 scroll 配置
  const scrollConfig = useMemo(() => {
    if (fixedHeader) {
      // fixedHeader 模式下：
      // - 需要滚动（有/无数据）：设置 x: 100%, y: 100% 实现固定表头滚动
      // - 不需要滚动：设置 x: 100% 支持横向滚动，不设置 y 让表格自适应高度
      return needScroll
        ? { x: '100%', y: '100%', ...restProps.scroll }
        : { x: '100%', ...restProps.scroll };
    }

    return restProps.scroll;
  }, [fixedHeader, restProps.scroll, needScroll]);

  // 处理 rowSelection，设置默认 columnWidth
  const mergedRowSelection = useMemo(() => {
    if (!restProps.rowSelection) return undefined;
    // 有 selections 下拉菜单时宽度 68，否则 48
    const defaultColumnWidth = restProps.rowSelection.selections ? 68 : 48;
    return {
      columnWidth: defaultColumnWidth,
      ...restProps.rowSelection,
    };
  }, [restProps.rowSelection]);

  // 判断是否为树形数据（顶层存在含 children 的行）
  const hasTreeData = useMemo(() => {
    return (
      (restProps.dataSource as Array<{ children?: unknown[] }>)?.some(
        row => Array.isArray(row?.children) && (row.children?.length ?? 0) > 0,
      ) ?? false
    );
  }, [restProps.dataSource]);

  // 自定义展开/收起图标，默认始终使用自定义样式，外部可通过 expandable.expandIcon 覆盖
  const mergedExpandable = useMemo<
    ExpandableConfigType<Record<string, unknown>>
  >(() => {
    return {
      columnWidth: 44,
      expandIcon: (iconProps: ExpandIconProps<Record<string, unknown>>) => {
        const {
          expanded,
          onExpand,
          record,
          expandable: rowExpandable,
        } = iconProps;

        if (!rowExpandable)
          // 仅树形模式下叶子节点需要占位，与父节点展开图标对齐
          // 普通表格（非树形非展开行）返回 null，避免产生多余缩进
          return hasTreeData ? (
            <span
              style={{
                display: 'inline-block',
                width: 16,
                marginRight: 'var(--spacing-regular)',
                flexShrink: 0,
              }}
            />
          ) : null;

        return (
          <IIcon
            onClick={event => {
              onExpand?.(record, event);
            }}
            name="caret-right-regular"
            style={{
              fontSize: 16,
              color: 'var(--schemes-neutral-neutral-5)',
              cursor: 'pointer',
              marginRight: 'var(--spacing-regular)',
              transition: 'all 0.3s',
              transform: expanded
                ? 'rotate(90deg) translateY(2px)'
                : 'rotate(0deg) translateY(2px)',
            }}
          />
        );
      },
      // 外部配置放在后面，允许覆盖 expandIcon 及其他属性
      ...expandable,
    };
  }, [expandable, hasTreeData]);

  return (
    <div
      ref={containerRef}
      className={[
        styles.tableBox,
        !hasData && styles.emptyTableBox,
        fixedHeader && styles.fixedHeader,
        fixedHeader && !needScroll && styles.autoHeight,
        (!expandable || !expandable.expandIcon) && styles.hasExpandable,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={style}
      data-component="i-table">
      {loading && (
        <div className={styles.loadingBox}>
          <ISpin />
        </div>
      )}
      <ConfigProvider
        getPopupContainer={() => document.body}
        dropdown={{ className: styles.iTableDropdown }}>
        <Table
          ref={ref}
          pagination={false}
          locale={restProps.locale || { emptyText: emptyNode }}
          scroll={scrollConfig}
          {...restProps}
          rowSelection={mergedRowSelection}
          expandable={mergedExpandable}
        />
      </ConfigProvider>
      {shouldShowPagination && (
        <div className={styles.paginationBox}>
          <IPagination {...pagination!} />
        </div>
      )}
    </div>
  );
});

ITable.displayName = 'ITable';

export default ITable as ITableType;
