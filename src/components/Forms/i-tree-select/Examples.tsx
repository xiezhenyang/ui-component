import React, { useState } from 'react';
import ITreeSelect from './index';

const ITreeSelectExamples: React.FC = () => {
  // 每个示例独立的 value 与数据源，避免互相影响
  const [disabledSingleValue, setDisabledSingleValue] = useState<
    string | undefined
  >();
  const [disabledChildSingleValue, setDisabledChildSingleValue] = useState<
    string | undefined
  >();
  const [disabledParentSingleValue, setDisabledParentSingleValue] = useState<
    string | undefined
  >();
  const [nonSelectableSingleValue, setNonSelectableSingleValue] = useState<
    string | undefined
  >();
  const [basicSingleValue, setBasicSingleValue] = useState<
    string | undefined
  >();
  const [requiredSingleValue, setRequiredSingleValue] = useState<
    string | undefined
  >();
  const [checkableMultipleValue, setCheckableMultipleValue] = useState<
    string[]
  >([]);
  const [checkableDisabledValue, setCheckableDisabledValue] = useState<
    string[]
  >([]);

  const treeDataDisabled = [
    {
      title: 'Disabled - Parent测试',
      value: 'disabled-parent',
      key: 'disabled-parent',
      children: [
        {
          title: 'Disabled - Child 0',
          value: 'disabled-child-0',
          key: 'disabled-child-0',
          children: [
            {
              title: 'Disabled - Leaf 0',
              value: 'disabled-leaf-0',
              key: 'disabled-leaf-0',
            },
            {
              title: 'Disabled - Leaf 1',
              value: 'disabled-leaf-1',
              key: 'disabled-leaf-1',
            },
            {
              title: 'Disabled - Leaf 2',
              value: 'disabled-leaf-2',
              key: 'disabled-leaf-2',
            },
          ],
        },
        {
          title: 'Disabled - Child 1',
          value: 'disabled-child-1',
          key: 'disabled-child-1',
          children: [
            {
              title: 'Disabled - Leaf 3',
              value: 'disabled-leaf-3',
              key: 'disabled-leaf-3',
            },
          ],
        },
      ],
    },
  ];

  const treeDataBasic = [
    {
      title: 'Basic - Parent 1',
      value: 'basic-parent-1',
      key: 'basic-parent-1',
      children: [
        { title: 'Basic - Leaf 1', value: 'basic-leaf-1', key: 'basic-leaf-1' },
        { title: 'Basic - Leaf 2', value: 'basic-leaf-2', key: 'basic-leaf-2' },
      ],
    },
    {
      title: 'Basic - Parent 2',
      value: 'basic-parent-2',
      key: 'basic-parent-2',
      children: [
        { title: 'Basic - Leaf 3', value: 'basic-leaf-3', key: 'basic-leaf-3' },
      ],
    },
  ];

  const treeDataDisabledChild = [
    {
      title:
        'Disabled Child - ParentParent测试Parent测试Parent测试Parent测试Parent测试',
      value: 'disabled-child-parent',
      key: 'disabled-child-parent',
      children: [
        {
          title: 'Disabled Child - Leaf (disabled)',
          value: 'disabled-child-leaf-disabled',
          key: 'disabled-child-leaf-disabled',
          disabled: true,
        },
        {
          title: 'Disabled Child - Leaf (enabled)',
          value: 'disabled-child-leaf-enabled',
          key: 'disabled-child-leaf-enabled',
        },
      ],
    },
  ];

  const treeDataDisabledParent = [
    {
      title: 'Disabled Parent (disabled)',
      value: 'disabled-parent-disabled',
      key: 'disabled-parent-disabled',
      disabled: true,
      children: [
        {
          title: 'Disabled Parent - Leaf 1',
          value: 'disabled-parent-leaf-1',
          key: 'disabled-parent-leaf-1',
          disabled: true,
        },
        {
          title: 'Disabled Parent - Leaf 2',
          value: 'disabled-parent-leaf-2',
          key: 'disabled-parent-leaf-2',
          disabled: true,
        },
      ],
    },
    {
      title: 'Enabled Parent',
      value: 'disabled-parent-enabled',
      key: 'disabled-parent-enabled',
      children: [
        {
          title: 'Enabled Parent - Leaf 1',
          value: 'enabled-parent-leaf-1',
          key: 'enabled-parent-leaf-1',
        },
      ],
    },
  ];

  const treeDataNonSelectable = [
    {
      title: 'Non-selectable Parent',
      value: 'non-selectable-parent',
      key: 'non-selectable-parent',
      selectable: false,
      children: [
        {
          title: 'Non-selectable - Leaf 1',
          value: 'non-selectable-leaf-1',
          key: 'non-selectable-leaf-1',
        },
        {
          title: 'Non-selectable - Leaf 2',
          value: 'non-selectable-leaf-2',
          key: 'non-selectable-leaf-2',
        },
      ],
    },
  ];

  const treeDataRequired = [
    {
      title: 'Required - Parent',
      value: 'required-parent',
      key: 'required-parent',
      children: [
        {
          title:
            'Required - A very very long leaf title to test spacing with suffix icon',
          value: 'required-long-leaf',
          key: 'required-long-leaf',
        },
        {
          title: 'Required - Leaf 2',
          value: 'required-leaf-2',
          key: 'required-leaf-2',
        },
      ],
    },
  ];

  const treeDataCheckable = [
    {
      title: 'Checkable - Parent 1',
      value: 'checkable-parent-1',
      key: 'checkable-parent-1',
      children: Array.from({ length: 12 }).map((_, idx) => ({
        title: `Checkable - Leaf ${idx + 1}`,
        value: `checkable-leaf-${idx + 1}`,
        key: `checkable-leaf-${idx + 1}`,
      })),
    },
    {
      title: 'Checkable - Parent 2',
      value: 'checkable-parent-2',
      key: 'checkable-parent-2',
      children: Array.from({ length: 6 }).map((_, idx) => ({
        title: `Checkable - Leaf B${idx + 1}`,
        value: `checkable-leaf-b-${idx + 1}`,
        key: `checkable-leaf-b-${idx + 1}`,
      })),
    },
  ];

  const treeDataCheckableDisabled = [
    {
      title: 'Disabled Checkbox - Parent A (disabled)',
      value: 'checkable-disabled-parent-a',
      key: 'checkable-disabled-parent-a',
      disableCheckbox: true,
      children: [
        {
          title: 'Parent A - Leaf 1 (disabled)',
          value: 'checkable-disabled-parent-a-leaf-1',
          key: 'checkable-disabled-parent-a-leaf-1',
          disableCheckbox: true,
        },
        {
          title: 'Parent A - Leaf 2 (disabled)',
          value: 'checkable-disabled-parent-a-leaf-2',
          key: 'checkable-disabled-parent-a-leaf-2',
          disableCheckbox: true,
        },
      ],
    },
    {
      title: 'Disabled Checkbox - Parent B',
      value: 'checkable-disabled-parent-b',
      key: 'checkable-disabled-parent-b',
      children: [
        {
          title: 'Parent B - Leaf 1 (enabled)',
          value: 'checkable-disabled-parent-b-leaf-1',
          key: 'checkable-disabled-parent-b-leaf-1',
        },
        {
          title: 'Parent B - Leaf 2 (disabled)',
          value: 'checkable-disabled-parent-b-leaf-2',
          key: 'checkable-disabled-parent-b-leaf-2',
          disableCheckbox: true,
        },
        {
          title: 'Parent B - Leaf 3 (enabled)',
          value: 'checkable-disabled-parent-b-leaf-3',
          key: 'checkable-disabled-parent-b-leaf-3',
        },
      ],
    },
    {
      title: 'Disabled Checkbox - Parent C77777777777777777',
      value: 'checkable-disabled-parent-c',
      key: 'checkable-disabled-parent-c',
      children: [
        ...Array.from({ length: 6 }).map((_, idx) => ({
          title: `Parent C - Leaf ${idx + 1}${idx === 1 || idx === 4 ? ' (disabled)' : ''}`,
          value: `checkable-disabled-parent-c-leaf-${idx + 1}`,
          key: `checkable-disabled-parent-c-leaf-${idx + 1}`,
          disableCheckbox: idx === 1 || idx === 4,
        })),
      ],
    },
  ];

  const onPopupScroll = (_e: React.UIEvent<HTMLDivElement>) => {};

  return (
    <div style={{ padding: 40, height: '400px', overflow: 'auto' }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>
        ITreeSelect 组件示例
      </h2>
      <div style={{ marginBottom: 24, color: '#666', maxWidth: 800 }}>
        基于 antd TreeSelect 的封装示例，演示基础用法和受控用法。
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 16,
        }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            gap: 12,
          }}>
          <span>单选（禁用状态）</span>
          <ITreeSelect
            disabled
            showSearch
            allowClear
            placeholder="Please select"
            value={disabledSingleValue}
            treeDefaultExpandAll
            onChange={newValue =>
              setDisabledSingleValue(
                newValue == null ? undefined : (newValue as string),
              )
            }
            treeData={treeDataDisabled}
            onPopupScroll={onPopupScroll}
            style={{
              marginBottom: '16px',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            gap: 12,
          }}>
          <span>单选（禁用子节点）</span>
          <ITreeSelect
            showSearch
            allowClear
            placeholder="Please select"
            value={disabledChildSingleValue}
            treeDefaultExpandAll
            onChange={newValue =>
              setDisabledChildSingleValue(
                newValue == null ? undefined : (newValue as string),
              )
            }
            treeData={treeDataDisabledChild}
            onPopupScroll={onPopupScroll}
            style={{
              marginBottom: '16px',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            gap: 12,
          }}>
          <span>单选（禁用父节点）</span>
          <ITreeSelect
            showSearch
            allowClear
            placeholder="Please select"
            value={disabledParentSingleValue}
            treeDefaultExpandAll
            onChange={newValue =>
              setDisabledParentSingleValue(
                newValue == null ? undefined : (newValue as string),
              )
            }
            treeData={treeDataDisabledParent}
            onPopupScroll={onPopupScroll}
            style={{
              marginBottom: '16px',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            gap: 12,
          }}>
          <span>单选（父节点不可选 selectable=false）</span>
          <ITreeSelect
            showSearch
            allowClear
            placeholder="Please select"
            value={nonSelectableSingleValue}
            treeDefaultExpandAll
            onChange={newValue =>
              setNonSelectableSingleValue(
                newValue == null ? undefined : (newValue as string),
              )
            }
            treeData={treeDataNonSelectable}
            onPopupScroll={onPopupScroll}
            style={{
              marginBottom: '16px',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            gap: 12,
          }}>
          <span>单选（基础用法）</span>
          <ITreeSelect
            showSearch
            allowClear
            placeholder="Please select"
            value={basicSingleValue}
            treeDefaultExpandAll
            onChange={newValue =>
              setBasicSingleValue(
                newValue == null ? undefined : (newValue as string),
              )
            }
            treeData={treeDataBasic}
            onPopupScroll={onPopupScroll}
            style={{
              marginBottom: '16px',
            }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}>
          <span>单选（带标题和必填标记）</span>
          <ITreeSelect
            title="title"
            required
            showSearch
            allowClear
            placeholder="Please select"
            value={requiredSingleValue}
            status={!requiredSingleValue ? 'error' : undefined}
            errorMessage={
              !requiredSingleValue ? '该字段为必填项，请选择一项' : undefined
            }
            treeDefaultExpandAll
            onChange={newValue =>
              setRequiredSingleValue(
                newValue == null ? undefined : (newValue as string),
              )
            }
            treeData={treeDataRequired}
            onPopupScroll={onPopupScroll}
            style={{
              marginBottom: '16px',
              width: '320px',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            width: '100%',
          }}>
          <span>多选（treeCheckable）</span>
          <ITreeSelect
            showSearch
            allowClear
            treeCheckable
            showCheckedStrategy="SHOW_PARENT"
            placeholder="Please select (multiple)"
            value={checkableMultipleValue}
            treeDefaultExpandAll
            onChange={newValue =>
              setCheckableMultipleValue(
                Array.isArray(newValue) ? (newValue as string[]) : [],
              )
            }
            treeData={treeDataCheckable}
            onPopupScroll={onPopupScroll}
            style={{
              width: '320px',
              marginBottom: '16px',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            width: '100%',
          }}>
          <span>多选（treeCheckable，禁用父节点/子节点）</span>
          <ITreeSelect
            showSearch
            allowClear
            treeCheckable
            showCheckedStrategy="SHOW_PARENT"
            placeholder="Please select (multiple)"
            value={checkableDisabledValue}
            treeDefaultExpandAll
            onChange={newValue =>
              setCheckableDisabledValue(
                Array.isArray(newValue) ? (newValue as string[]) : [],
              )
            }
            treeData={treeDataCheckableDisabled}
            onPopupScroll={onPopupScroll}
            style={{
              width: '320px',
              marginBottom: '16px',
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ITreeSelectExamples;
