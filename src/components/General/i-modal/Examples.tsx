import React, { useState } from 'react';
import { Space } from 'antd';
import IButton from '@/components/Navigation/i-button';
import IModal from './index';

const IModalExamples: React.FC = () => {
  const [openBasic, setOpenBasic] = useState(false);
  const [openFooter, setOpenFooter] = useState(false);
  const [openLoading, setOpenLoading] = useState(false);
  const [openWidth, setOpenWidth] = useState(false);
  const [openLongContent, setOpenLongContent] = useState(false);
  const [loading, setLoading] = useState(true);

  return (
    <div
      style={{
        padding: 40,
        display: 'flex',
        gap: 24,
        alignItems: 'flex-start',
        flexWrap: 'wrap',
      }}>
      <div style={{ minWidth: 320 }}>
        <div style={{ fontWeight: 600, marginBottom: 12 }}>
          组件引入（JSX 用法）
        </div>
        <Space direction="vertical">
          {/* Basic Usage */}
          <IButton onClick={() => setOpenBasic(true)}>openBasicModal</IButton>
          <IModal
            title="基础模态框"
            open={openBasic}
            onClose={() => setOpenBasic(false)}>
            <p>这里是模态框的内容...</p>
            <p>一些内容...</p>
            <p>一些内容...</p>
          </IModal>

          {/* With Footer */}
          <IButton onClick={() => setOpenFooter(true)}>openFooterModal</IButton>
          <IModal
            title="带页脚模态框"
            open={openFooter}
            onClose={() => setOpenFooter(false)}
            footer={
              <>
                <IButton
                  block
                  variant="outline"
                  onClick={() => setOpenFooter(false)}>
                  取消
                </IButton>
                <IButton block onClick={() => setOpenFooter(false)}>
                  提交
                </IButton>
              </>
            }>
            <p style={{ marginBottom: 20 }}>这里是带页脚的内容...</p>
            <p style={{ marginBottom: 20 }}>这里是带页脚的内容...</p>
            <p style={{ marginBottom: 20 }}>这里是带页脚的内容...</p>
            <p style={{ marginBottom: 20 }}>这里是带页脚的内容...</p>
          </IModal>

          {/* Loading State */}
          <IButton
            onClick={() => {
              setOpenLoading(true);
              setLoading(true);
              setTimeout(() => {
                setLoading(false);
              }, 2000);
            }}>
            openLoadingModal
          </IButton>
          <IModal
            title="加载中模态框"
            open={openLoading}
            onClose={() => setOpenLoading(false)}
            loading={loading}
            footer={
              <IButton
                onClick={() => {
                  setLoading(!loading);
                  setTimeout(() => {
                    setLoading(false);
                  }, 2000);
                }}>
                切换加载状态
              </IButton>
            }>
            <p>这个内容初始时会被加载遮罩覆盖...</p>
          </IModal>

          {/* Custom Width */}
          <IButton onClick={() => setOpenWidth(true)}>openWidthModal</IButton>
          <IModal
            title="自定义宽度模态框"
            open={openWidth}
            width={800}
            onClose={() => setOpenWidth(false)}>
            <p>这是一个宽度为 800px 的模态框...</p>
            <p>可以用于展示更宽的内容。</p>
          </IModal>

          {/* Long Content */}
          <IButton onClick={() => setOpenLongContent(true)}>
            openLongContentModal
          </IButton>
          <IModal
            title="长内容模态框"
            open={openLongContent}
            footer={
              <>
                <IButton
                  block
                  variant="outline"
                  onClick={() => setOpenLongContent(false)}>
                  取消
                </IButton>
                <IButton block onClick={() => setOpenLongContent(false)}>
                  提交
                </IButton>
              </>
            }
            onClose={() => setOpenLongContent(false)}>
            {Array.from({ length: 50 }).map((_, i) => (
              <p key={i}>第 {i + 1} 行内容...</p>
            ))}
          </IModal>
        </Space>
      </div>

      <div style={{ minWidth: 320 }}>
        <div style={{ fontWeight: 600, marginBottom: 12 }}>静态方式调用</div>

        <Space direction="vertical">
          <IButton
            onClick={() =>
              IModal.info({
                title: '提示',
                content: '这是一个静态方法弹窗（info）',
                cancelText: '取消',
                okText: '确定',
              })
            }>
            IModal.info
          </IButton>

          <IButton
            onClick={() =>
              IModal.success({
                title: '成功',
                content: '这是一个静态方法弹窗（success）',
                cancelText: '取消',
                okText: '确定',
              })
            }>
            IModal.success
          </IButton>

          <IButton
            onClick={() =>
              IModal.error({
                title: '错误',
                content: '这是一个静态方法弹窗（error）',
                cancelText: '取消',
                okText: '确定',
              })
            }>
            IModal.error
          </IButton>

          <IButton
            onClick={() =>
              IModal.warning({
                title: '警告',
                content: '这是一个静态方法弹窗（warning）',
                cancelText: '取消',
                okText: '确定',
              })
            }>
            IModal.warning
          </IButton>

          <IButton
            onClick={() =>
              IModal.confirm({
                title: '确认操作',
                content: '这是一个静态方法弹窗（confirm）',
                cancelText: '取消',
                okText: '确认',
              })
            }>
            IModal.confirm
          </IButton>
        </Space>

        <Space direction="vertical" style={{ marginLeft: '24px' }}>
          <IButton
            onClick={() =>
              IModal.confirm({
                title: 'With promise',
                content: '点击 OK 后返回 Promise，按钮会进入 loading 状态。',
                cancelText: 'Cancel',
                okText: 'OK',
                onOk: () =>
                  new Promise<void>(resolve => {
                    setTimeout(() => resolve(), 1500);
                  }),
              })
            }>
            With promise
          </IButton>

          <IButton
            onClick={() =>
              IModal.confirm({
                title: 'Confirm button style (okCancel=true)',
                content:
                  '通过设置 `okCancel=true`，示例中“确认按钮”会切换到另一种 variant 样式。',
                cancelText: 'Cancel',
                okText: 'Confirm',
                okCancel: true,
              })
            }>
            Confirm style swap
          </IButton>

          <IButton
            onClick={() =>
              IModal.confirm({
                title: 'Restart deposit?',
                content:
                  'Alpaca failed to process the order. Create a new order to restart the deposit. This action is irreversible.',
                cancelText: 'Cancel',
                okText: 'Create new order',
                okCancel: false,
                okButtonProps: {
                  style: {
                    backgroundColor: 'var(--schemes-warning-warning)',
                    color: 'var(--schemes-background-on-background)',
                    border: 'none',
                  },
                },
              })
            }>
            自定义样式按钮确认弹窗
          </IButton>

          <IButton
            onClick={() =>
              IModal.confirm({
                title: 'Confirm button disabled',
                content:
                  '通过 `okButtonProps={{ disabled: true }}` 禁用“确认按钮”。',
                cancelText: '取消',
                okText: '确认',
                okButtonProps: {
                  disabled: true,
                },
              })
            }>
            Confirm disabled
          </IButton>

          <IButton
            onClick={() =>
              IModal.confirm({
                title: 'Confirm button loading',
                content:
                  '通过 `okButtonProps={{ loading: true }}` 展示“确认按钮”加载态样式。',
                cancelText: 'Cancel',
                okText: 'OK',
                okButtonProps: {
                  loading: true,
                },
                // 为了让示例可点击，避免立即返回 Promise 造成 loading 状态来回变化
                onOk: () => {},
              })
            }>
            Confirm loading
          </IButton>

          <IButton
            onClick={() =>
              IModal.confirm({
                title: 'With extra props',
                content: '演示 width / centered / maskClosable 等额外属性。',
                cancelText: 'Cancel',
                okText: 'OK',
                okType: 'danger',
                okButtonProps: {
                  disabled: true,
                },
                width: 700,
                centered: true,
                maskClosable: true,
                zIndex: 1100,
                keyboard: false,
              })
            }>
            With extra props
          </IButton>
        </Space>

        <Space direction="vertical" style={{ marginLeft: '24px' }}>
          <IButton
            onClick={() =>
              IModal.confirm({
                title: '只有取消',
                content: '不传 `okText` 时，只展示取消按钮。',
                cancelText: 'Cancel',
              })
            }>
            Only Cancel
          </IButton>

          <IButton
            onClick={() =>
              IModal.confirm({
                title: '只有确认按钮',
                content: '不传 `cancelText` 时，只展示确认按钮。',
                okText: 'Confirm',
              })
            }>
            Only Confirm
          </IButton>

          <IButton
            onClick={() =>
              IModal.confirm({
                title: '两个按钮都没有',
                content: '当 `okText` 和 `cancelText` 都不传时，不渲染按钮区。',
                okCancel: true,
              })
            }>
            No buttons
          </IButton>
        </Space>
      </div>
    </div>
  );
};

export default IModalExamples;
