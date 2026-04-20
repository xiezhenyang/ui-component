import React, { useState } from 'react';
import { Button, Space } from 'antd';
import ITable from './index';
import type { StrictColumnsType } from './index';
import { ITooltip } from '@/components/Feedback';

interface DataType {
  key: string;
  name: string;
  age: number;
  address: string;
  status: string;
  children?: DataType[];
}

/**
 * ITable 组件示例
 */
const Examples: React.FC = () => {
  const [current1, setCurrent1] = useState(1);
  const [pageSize1, setPageSize1] = useState(10);

  const [current2, setCurrent2] = useState(1);
  const [pageSize2, setPageSize2] = useState(10);

  const [loadingDemo, setLoadingDemo] = useState(false);

  const [dynamicCount, setDynamicCount] = useState(2);
  const [showEmpty, setShowEmpty] = useState(false);
  const [currentDemo, setCurrentDemo] = useState(1);
  const [pageSizeDemo, setPageSizeDemo] = useState(10);

  const columns: StrictColumnsType<DataType> = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      width: 300,
    },
    {
      title: 'Age',
      dataIndex: 'age',
      key: 'age',
      width: 300,
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
      width: 180,
      render: (value: string) => {
        const displayValue = value || '-';
        if (displayValue === '-') return displayValue;

        return (
          <ITooltip ellipsis title={value} placement="topLeft">
            <div
              style={{
                maxWidth: '180px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                cursor: 'pointer',
              }}>
              {displayValue}
            </div>
          </ITooltip>
        );
      },
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 300,
    },
    {
      title: 'Action',
      key: 'action',
      width: 200,
      fixed: 'right',
      render: () => (
        <Space size="middle">
          <a>Edit</a>
          <a>Delete</a>
        </Space>
      ),
    },
  ];

  const data: DataType[] = [
    {
      key: '1',
      name: 'John Brown',
      age: 32,
      address: 'New York No. 1 Lake Park New York No. 1 Lake Park',
      status: 'Active',
    },
    {
      key: '2',
      name: 'Jim Green',
      age: 42,
      address: 'London No. 1 Lake Park',
      status: 'Inactive',
    },
    {
      key: '3',
      name: 'Joe Black',
      age: 32,
      address: 'Sydney No. 1 Lake Park',
      status: 'Active',
    },
    {
      key: '4',
      name: 'Tom White',
      age: 28,
      address: 'Tokyo No. 1 Lake Park',
      status: 'Active',
    },
    {
      key: '5',
      name: 'Alice Johnson',
      age: 35,
      address: 'Paris No. 1 Lake Park',
      status: 'Inactive',
    },
    {
      key: '6',
      name: 'Bob Wilson',
      age: 29,
      address: 'Berlin No. 1 Lake Park',
      status: 'Active',
    },
    {
      key: '7',
      name: 'Carol Davis',
      age: 31,
      address: 'Rome No. 1 Lake Park',
      status: 'Active',
    },
    {
      key: '8',
      name: 'David Lee',
      age: 45,
      address: 'Seoul No. 1 Lake Park',
      status: 'Inactive',
    },
    {
      key: '9',
      name: 'Eva Martinez',
      age: 27,
      address: 'Madrid No. 1 Lake Park',
      status: 'Active',
    },
    {
      key: '10',
      name: 'Frank Miller',
      age: 38,
      address: 'Amsterdam No. 1 Lake Park',
      status: 'Active',
    },
  ];

  const treeData: DataType[] = [
    {
      key: 'tree-1',
      name: 'Parent 1',
      age: 40,
      address: 'Parent Address 1',
      status: 'Active',
      children: [
        {
          key: 'tree-1-1',
          name: 'Child 1',
          age: 18,
          address: 'Child Address 1',
          status: 'Active',
        },
        {
          key: 'tree-1-2',
          name: 'Child 2',
          age: 19,
          address: 'Child Address 2',
          status: 'Active',
        },
        {
          key: 'tree-1-3',
          name: 'Child 3',
          age: 20,
          address: 'Child Address 3',
          status: 'Active',
        },
        {
          key: 'tree-1-4',
          name: 'Child 4',
          age: 21,
          address: 'Child Address 4',
          status: 'Active',
        },
        {
          key: 'tree-1-5',
          name: 'Child 5',
          age: 22,
          address: 'Child Address 5',
          status: 'Active',
        },
        {
          key: 'tree-1-6',
          name: 'Child 6',
          age: 23,
          address: 'Child Address 6',
          status: 'Active',
        },
        {
          key: 'tree-1-7',
          name: 'Child 7',
          age: 24,
          address: 'Child Address 7',
          status: 'Active',
        },
        {
          key: 'tree-1-8',
          name: 'Child 8',
          age: 25,
          address: 'Child Address 8',
          status: 'Active',
        },
        {
          key: 'tree-1-9',
          name: 'Child 9',
          age: 26,
          address: 'Child Address 9',
          status: 'Active',
        },
        {
          key: 'tree-1-10',
          name: 'Child 10',
          age: 27,
          address: 'Child Address 10',
          status: 'Active',
        },
        {
          key: 'tree-1-11',
          name: 'Child 11',
          age: 28,
          address: 'Child Address 11',
          status: 'Active',
        },
        {
          key: 'tree-1-12',
          name: 'Child 12',
          age: 29,
          address: 'Child Address 12',
          status: 'Active',
        },
      ],
    },
    {
      key: 'tree-2',
      name: 'Parent 2',
      age: 38,
      address: 'Parent Address 2',
      status: 'Inactive',
      children: [
        {
          key: 'tree-2-1',
          name: 'Child A',
          age: 18,
          address: 'Child Address A',
          status: 'Inactive',
        },
        {
          key: 'tree-2-2',
          name: 'Child B',
          age: 19,
          address: 'Child Address B',
          status: 'Inactive',
        },
      ],
    },
  ];

  const handlePaginationChange1 = (page: number, size: number) => {
    console.log('Page:', page, 'Size:', size);
    setCurrent1(page);
    setPageSize1(size);
  };

  const handlePaginationChange2 = (page: number, size: number) => {
    console.log('Page:', page, 'Size:', size);
    setCurrent2(page);
    setPageSize2(size);
  };

  const handleSimulateLoading = () => {
    if (loadingDemo) return;
    setLoadingDemo(true);
    window.setTimeout(() => setLoadingDemo(false), 1500);
  };

  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ marginBottom: 24 }}>动态条数测试（切换 2/10 条/空数据）</h2>
      <div style={{ marginBottom: 16 }}>
        <Space>
          <Button
            type="primary"
            onClick={() => {
              setShowEmpty(false);
              setDynamicCount(dynamicCount === 2 ? 10 : 2);
            }}>
            当前 {dynamicCount} 条，点击切换为 {dynamicCount === 2 ? 10 : 2} 条
          </Button>
          <Button onClick={() => setShowEmpty(!showEmpty)}>
            {showEmpty ? '显示数据' : '切换空数据'}
          </Button>
        </Space>
      </div>
      <div
        style={{
          marginBottom: 40,
          height: 500,
          border: '1px solid skyblue',
        }}>
        <ITable
          fixedHeader
          columns={columns}
          dataSource={showEmpty ? [] : data.slice(0, dynamicCount)}
          showPagination={!showEmpty}
          pagination={{
            current: currentDemo,
            pageSize: pageSizeDemo,
            total: dynamicCount,
            onChange: (page, size) => {
              setCurrentDemo(page);
              setPageSizeDemo(size);
            },
          }}
        />
      </div>

      <h2 style={{ marginBottom: 24 }}>基础表格</h2>
      <div style={{ marginBottom: 40 }}>
        <ITable<DataType>
          columns={columns}
          dataSource={data}
          tableLayout="fixed"
          scroll={{ x: '100%' }}
        />
      </div>

      <h2 style={{ marginBottom: 24 }}>树形展开表格（固定表头）</h2>
      <div
        style={{
          marginBottom: 40,
          height: 500,
          border: '1px solid skyblue',
        }}>
        <ITable<DataType>
          fixedHeader
          columns={columns}
          dataSource={treeData}
          expandable={{ defaultExpandedRowKeys: [] }}
        />
      </div>

      <h2 style={{ marginBottom: 24 }}>行展开表格（expandable）</h2>
      <div style={{ marginBottom: 40 }}>
        <ITable<DataType>
          columns={columns}
          dataSource={data}
          tableLayout="fixed"
          scroll={{ x: '100%' }}
          expandable={{
            expandedRowRender: record => (
              <p style={{ margin: 0 }}>展开内容：{record.address}</p>
            ),
          }}
        />
      </div>

      <h2 style={{ marginBottom: 24 }}>加载状态（loading）</h2>
      <div style={{ marginBottom: 40 }}>
        <Space style={{ marginBottom: 16 }}>
          <Button type="primary" onClick={handleSimulateLoading}>
            模拟加载 1.5s
          </Button>
          <Button onClick={() => setLoadingDemo(v => !v)}>
            {loadingDemo ? '停止加载' : '手动开启'}
          </Button>
        </Space>
        <div style={{ height: 300 }}>
          <ITable
            fixedHeader
            loading={loadingDemo}
            columns={columns}
            dataSource={data}
          />
        </div>
      </div>

      <h2 style={{ marginBottom: 24 }}>固定表头 - 动态高度（有数据）</h2>
      <div
        style={{
          marginBottom: 40,
          height: 'calc(100vh - 500px)',
          minHeight: 200,
        }}>
        <ITable
          fixedHeader
          columns={columns}
          dataSource={data}
          showPagination
          pagination={{
            current: current1,
            pageSize: pageSize1,
            total: 50,
            onChange: handlePaginationChange1,
          }}
        />
      </div>

      <h2 style={{ marginBottom: 24 }}>固定表头 - 动态高度（空状态）</h2>
      <div
        style={{
          marginBottom: 40,
          height: 'calc(100vh - 500px)',
          minHeight: 200,
        }}>
        <ITable
          columns={columns}
          dataSource={[]}
          fixedHeader
          emptyConfig={{ title: '暂无数据' }}
        />
      </div>

      <h2 style={{ marginBottom: 24 }}>固定表头 - 固定高度（有数据）</h2>
      <div
        style={{
          marginBottom: 40,
          height: 300,
        }}>
        <ITable fixedHeader columns={columns} dataSource={data} />
      </div>

      <h2 style={{ marginBottom: 24 }}>固定表头 - 固定高度（空状态）</h2>
      <div
        style={{
          marginBottom: 40,
          height: 300,
        }}>
        <ITable columns={columns} dataSource={[]} fixedHeader />
      </div>

      <h2 style={{ marginBottom: 24 }}>支持行选择的表格</h2>
      <div style={{ marginBottom: 40 }}>
        <ITable
          columns={columns}
          dataSource={data}
          tableLayout="fixed"
          scroll={{ x: '100%' }}
          rowSelection={{
            type: 'checkbox',
            onChange: (selectedRowKeys, selectedRows) => {
              console.log('selectedRowKeys:', selectedRowKeys);
              console.log('selectedRows:', selectedRows);
            },
          }}
        />
      </div>

      <h2 style={{ marginBottom: 24 }}>单选表格</h2>
      <div style={{ marginBottom: 40 }}>
        <ITable
          columns={columns}
          dataSource={data}
          rowSelection={{
            type: 'radio',
            onChange: (selectedRowKeys, selectedRows) => {
              console.log('selectedRowKeys:', selectedRowKeys);
              console.log('selectedRows:', selectedRows);
            },
          }}
        />
      </div>

      <h2 style={{ marginBottom: 24 }}>带分页的单选表格</h2>
      <div style={{ marginBottom: 40 }}>
        <ITable
          columns={columns}
          dataSource={data}
          rowSelection={{
            type: 'radio',
          }}
          tableLayout="fixed"
          showPagination
          pagination={{
            current: current2,
            pageSize: pageSize2,
            total: 50,
            onChange: handlePaginationChange2,
          }}
        />
      </div>

      <h2 style={{ marginBottom: 24 }}>自定义选择项（selections）</h2>
      <div style={{ marginBottom: 40 }}>
        <ITable
          columns={columns}
          dataSource={data}
          rowSelection={{
            type: 'checkbox',
            selections: [
              {
                key: 'all',
                text: '全选所有',
                onSelect: changableRowKeys => {
                  console.log('Select All:', changableRowKeys);
                },
              },
              {
                key: 'invert',
                text: '反选当页',
                onSelect: changableRowKeys => {
                  console.log('Invert:', changableRowKeys);
                },
              },
              {
                key: 'odd',
                text: '选择奇数行',
                onSelect: changableRowKeys => {
                  const oddKeys = changableRowKeys.filter(
                    (_, index) => index % 2 === 0,
                  );
                  console.log('Odd rows:', oddKeys);
                },
              },
              {
                key: 'even',
                text: '选择偶数行',
                onSelect: changableRowKeys => {
                  const evenKeys = changableRowKeys.filter(
                    (_, index) => index % 2 !== 0,
                  );
                  console.log('Even rows:', evenKeys);
                },
              },
            ],
            onChange: (selectedRowKeys, selectedRows) => {
              console.log('selectedRowKeys:', selectedRowKeys);
              console.log('selectedRows:', selectedRows);
            },
          }}
          tableLayout="fixed"
        />
      </div>
    </div>
  );
};

export default Examples;
