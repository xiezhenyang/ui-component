import ITree from './index';
import type { TreeDataNode, TreeProps } from 'antd';

const ITreeExamples = () => {
  const treeDataBase: TreeDataNode[] = [
    {
      title: 'parent 1',
      key: '0-0',
      children: [
        {
          title: 'parent 1-0',
          key: '0-0-0',
          children: [
            {
              title: 'leaf',
              key: '0-0-0-0',
            },
            {
              title: 'leaf',
              key: '0-0-0-1',
            },
            {
              title: 'leaf',
              key: '0-0-0-2',
            },
            {
              title: 'leaf',
              key: '0-0-0-3',
            },
          ],
        },
        {
          title: 'parent 1-1',
          key: '0-0-1',
          children: [
            {
              title: <span style={{ color: '#1677ff' }}>sss</span>,
              key: '0-0-1-0',
            },
          ],
        },
      ],
    },
  ];

  const treeDataSingleDisabled: TreeDataNode[] = [
    {
      title: 'parent 1',
      key: '0-0',
      children: [
        {
          title: 'parent 1-0',
          key: '0-0-0',
          children: [
            {
              title: 'leaf (disabled)',
              key: '0-0-0-0',
              disabled: true,
            },
            {
              title: 'leaf',
              key: '0-0-0-1',
            },
            {
              title: 'leaf (disableCheckbox)',
              key: '0-0-0-2',
              disableCheckbox: true,
            },
            {
              title: 'leaf',
              key: '0-0-0-3',
            },
          ],
        },
        {
          title: 'parent 1-1',
          key: '0-0-1',
          children: [
            {
              title: <span style={{ color: '#1677ff' }}>sss</span>,
              key: '0-0-1-0',
            },
          ],
        },
      ],
    },
  ];

  const treeDataGroupDisabled: TreeDataNode[] = [
    {
      title: 'parent 1',
      key: '0-0',
      children: [
        {
          title: 'parent 1-0 (disabled group)',
          key: '0-0-0',
          disabled: true,
          children: [
            {
              title: 'leaf',
              key: '0-0-0-0',
            },
            {
              title: 'leaf',
              key: '0-0-0-1',
            },
            {
              title: 'leaf',
              key: '0-0-0-2',
            },
            {
              title: 'leaf',
              key: '0-0-0-3',
            },
          ],
        },
        {
          title: 'parent 1-1',
          key: '0-0-1',
          children: [
            {
              title: <span style={{ color: '#1677ff' }}>sss</span>,
              key: '0-0-1-0',
            },
          ],
        },
      ],
    },
  ];
  const onSelect: TreeProps['onSelect'] = (selectedKeys, info) => {
    console.log('selected', selectedKeys, info);
  };

  const onCheck: TreeProps['onCheck'] = (checkedKeys, info) => {
    console.log('onCheck', checkedKeys, info);
  };

  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>ITree 组件示例</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div>
          <div style={{ marginBottom: 12 }}>基础用法</div>
          <ITree
            checkable
            defaultExpandedKeys={['0-0-0', '0-0-1']}
            defaultSelectedKeys={['0-0-1']}
            defaultCheckedKeys={['0-0-0', '0-0-1', '0-0-2', '0-0-3']}
            onSelect={onSelect}
            onCheck={onCheck}
            treeData={treeDataBase}
          />
        </div>

        <div>
          <div style={{ marginBottom: 12 }}>单个节点禁用（disabled / disableCheckbox）</div>
          <ITree
            checkable
            defaultExpandedKeys={['0-0-0', '0-0-1']}
            onSelect={onSelect}
            onCheck={onCheck}
            treeData={treeDataSingleDisabled}
          />
        </div>

        <div>
          <div style={{ marginBottom: 12 }}>一组节点禁用（父节点 disabled）</div>
          <ITree
            checkable
            defaultExpandedKeys={['0-0-0', '0-0-1']}
            onSelect={onSelect}
            onCheck={onCheck}
            treeData={treeDataGroupDisabled}
          />
        </div>
      </div>
    </div>
  );
};

export default ITreeExamples;
