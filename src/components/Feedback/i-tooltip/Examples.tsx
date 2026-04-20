import React from 'react';
import { Space } from 'antd';
import IButton from '@/components/Navigation/i-button';
import ITooltip from './index';

/**
 * ITooltip 组件示例
 */
const ITooltipExamples: React.FC = () => {
  return (
    <div style={{ padding: 40, minHeight: '100vh' }}>
      <h2 style={{ marginBottom: 24, color: '#131313' }}>ITooltip 示例</h2>

      {/* 默认样式 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>
          默认样式 (Default)
        </h3>
        <Space>
          <ITooltip title="Coming soon">
            <IButton>Top</IButton>
          </ITooltip>
        </Space>
      </div>

      {/* 警告样式 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>
          警告样式 (Warning)
        </h3>
        <Space>
          <ITooltip title="Warning" type="warning">
            <IButton>Warning Tip</IButton>
          </ITooltip>
        </Space>
      </div>

      {/* 错误样式 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>
          错误样式 (Error)
        </h3>
        <Space>
          <ITooltip arrow title="Tooltip Content" type="error">
            <IButton variant="outline-error">Error Tip</IButton>
          </ITooltip>
        </Space>
      </div>

      {/* 方向演示 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>
          不同方向 (Placement)
        </h3>
        <Space wrap style={{ gap: 40 }}>
          <ITooltip type="error" arrow placement="topLeft" title="Prompt Text">
            <IButton>TL</IButton>
          </ITooltip>
          <ITooltip type="error" arrow placement="top" title="Prompt Text">
            <IButton>Top</IButton>
          </ITooltip>
          <ITooltip type="error" arrow placement="topRight" title="Prompt Text">
            <IButton>TR</IButton>
          </ITooltip>
          <ITooltip type="error" arrow placement="leftTop" title="Prompt Text">
            <IButton>LT</IButton>
          </ITooltip>
          <ITooltip type="error" arrow placement="left" title="Prompt Text">
            <IButton>Left</IButton>
          </ITooltip>
          <ITooltip
            type="error"
            arrow
            placement="leftBottom"
            title="Prompt Text">
            <IButton>LB</IButton>
          </ITooltip>
          <ITooltip type="error" arrow placement="rightTop" title="Prompt Text">
            <IButton>RT</IButton>
          </ITooltip>
          <ITooltip type="error" arrow placement="right" title="Prompt Text">
            <IButton>Right</IButton>
          </ITooltip>
          <ITooltip
            type="error"
            arrow
            placement="rightBottom"
            title="Prompt Text">
            <IButton>RB</IButton>
          </ITooltip>
          <ITooltip
            type="error"
            arrow
            placement="bottomLeft"
            title="Prompt Text">
            <IButton>BL</IButton>
          </ITooltip>
          <ITooltip type="error" arrow placement="bottom" title="Prompt Text">
            <IButton>Bottom</IButton>
          </ITooltip>
          <ITooltip
            type="error"
            arrow
            placement="bottomRight"
            title="Prompt Text">
            <IButton>BR</IButton>
          </ITooltip>
        </Space>
      </div>

      {/* Ellipsis 模式 - 只在溢出时显示 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>
          Ellipsis 模式 - 只在溢出时显示 Tooltip
        </h3>
        <Space direction="vertical" style={{ width: '100%', maxWidth: 400 }}>
          <div>
            <p style={{ marginBottom: 8, fontSize: 12, color: '#999' }}>
              文本未溢出 - 不显示 Tooltip:
            </p>
            <ITooltip title="这是提示信息" ellipsis>
              <span
                style={{
                  display: 'inline-block',
                  maxWidth: 300,
                  padding: '8px 12px',
                  border: '1px solid #d9d9d9',
                  borderRadius: 4,
                }}>
                短文本
              </span>
            </ITooltip>
          </div>

          <div>
            <p style={{ marginBottom: 8, fontSize: 12, color: '#999' }}>
              文本溢出 - 显示 Tooltip:
            </p>
            <ITooltip
              title="这是一段很长的文本内容,当容器宽度不足时会显示省略号"
              ellipsis>
              <span
                style={{
                  display: 'inline-block',
                  maxWidth: 200,
                  padding: '8px 12px',
                  border: '1px solid #d9d9d9',
                  borderRadius: 4,
                }}>
                这是一段很长的文本内容,当容器宽度不足时会显示省略号
              </span>
            </ITooltip>
          </div>

          <div>
            <p style={{ marginBottom: 8, fontSize: 12, color: '#999' }}>
              Warning 类型 + Ellipsis:
            </p>
            <ITooltip
              title="这是警告信息,文本过长时才会显示 这是警告信息,文本过长时才会显示 这是警告信息,文本过长时才会显示"
              type="warning"
              ellipsis
              placement="top"
              styles={{ root: { maxWidth: '500px' } }}>
              <span
                style={{
                  display: 'inline-block',
                  maxWidth: 150,
                  padding: '8px 12px',
                  border: '1px solid #d9d9d9',
                  borderRadius: 4,
                }}>
                这是警告信息,文本过长时才会显示
              </span>
            </ITooltip>
          </div>

          <div>
            <p style={{ marginBottom: 8, fontSize: 12, color: '#999' }}>
              Error 类型 + Ellipsis + Arrow:
            </p>
            <ITooltip title="错误提示信息" type="error" arrow ellipsis>
              <span
                style={{
                  display: 'inline-block',
                  maxWidth: 120,
                  padding: '8px 12px',
                  border: '1px solid #d9d9d9',
                  borderRadius: 4,
                }}>
                这是一段错误提示信息,内容超出会显示省略号
              </span>
            </ITooltip>
          </div>
        </Space>
      </div>

      {/* 始终显示 Tooltip (ellipsis=false) */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>
          始终显示 Tooltip (默认行为)
        </h3>
        <Space direction="vertical" style={{ width: '100%', maxWidth: 400 }}>
          <div>
            <p style={{ marginBottom: 8, fontSize: 12, color: '#999' }}>
              即使文本未溢出也显示 Tooltip:
            </p>
            <ITooltip title="始终显示的提示信息" ellipsis={false}>
              <span
                style={{
                  display: 'inline-block',
                  maxWidth: 300,
                  padding: '8px 12px',
                  border: '1px solid #d9d9d9',
                  borderRadius: 4,
                }}>
                短文本也会显示 Tooltip
              </span>
            </ITooltip>
          </div>

          <div>
            <p style={{ marginBottom: 8, fontSize: 12, color: '#999' }}>
              与按钮配合使用:
            </p>
            <ITooltip title="点击执行操作" ellipsis={false}>
              <IButton>悬停查看提示</IButton>
            </ITooltip>
          </div>
        </Space>
      </div>

      {/* 对比示例 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>
          对比示例 - Ellipsis vs 默认
        </h3>
        <Space
          direction="vertical"
          style={{ width: '100%', maxWidth: 400, gap: 16 }}>
          <div
            style={{
              padding: 16,
              background: '#f5f5f5',
              borderRadius: 8,
            }}>
            <p style={{ marginBottom: 8, fontSize: 12, color: '#999' }}>
              Ellipsis = true (只在溢出时显示):
            </p>
            <ITooltip title="用户名称用户名称用户名称用户名称" ellipsis>
              <div
                style={{
                  maxWidth: 150,
                  padding: '8px 12px',
                  background: 'white',
                  borderRadius: 4,
                  border: '1px solid #d9d9d9',
                }}>
                用户名称用户名称用户名称用户名称
              </div>
            </ITooltip>
          </div>

          <div
            style={{
              padding: 16,
              background: '#f5f5f5',
              borderRadius: 8,
            }}>
            <p style={{ marginBottom: 8, fontSize: 12, color: '#999' }}>
              Ellipsis = false (始终显示):
            </p>
            <ITooltip title="用户名称用户名称用户名称用户名称" ellipsis={false}>
              <div
                style={{
                  maxWidth: 150,
                  padding: '8px 12px',
                  background: 'white',
                  borderRadius: 4,
                  border: '1px solid #d9d9d9',
                }}>
                用户名称用户名称用户名称用户名称
              </div>
            </ITooltip>
          </div>
        </Space>
      </div>

      {/* 多行省略号示例 */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>
          多行省略号 (ellipsisLine)
        </h3>
        <Space
          direction="vertical"
          style={{ width: '100%', maxWidth: 400, gap: 16 }}>
          <div>
            <p style={{ marginBottom: 8, fontSize: 12, color: '#999' }}>
              单行省略 (ellipsisLine = 1):
            </p>
            <ITooltip
              title="这是一段很长的文本内容,用于演示单行省略号的效果。当文本超出容器宽度时,会显示省略号并触发 Tooltip。"
              ellipsis
              ellipsisLine={1}>
              <div
                style={{
                  maxWidth: 300,
                  padding: '8px 12px',
                  background: 'white',
                  borderRadius: 4,
                  border: '1px solid #d9d9d9',
                }}>
                这是一段很长的文本内容,用于演示单行省略号的效果。当文本超出容器宽度时,会显示省略号并触发
                Tooltip。
              </div>
            </ITooltip>
          </div>

          <div>
            <p style={{ marginBottom: 8, fontSize: 12, color: '#999' }}>
              两行省略 (ellipsisLine = 2):
            </p>
            <ITooltip
              title="这是一段很长的文本内容,用于演示多行省略号的效果。当文本超出两行时,会在第二行末尾显示省略号并触发 Tooltip。这样可以显示更多内容的同时保持界面整洁。"
              ellipsis
              ellipsisLine={2}>
              <div
                style={{
                  maxWidth: 300,
                  padding: '8px 12px',
                  background: 'white',
                  borderRadius: 4,
                  border: '1px solid #d9d9d9',
                }}>
                这是一段很长的文本内容,用于演示多行省略号的效果。当文本超出两行时,会在第二行末尾显示省略号并触发
                Tooltip。这样可以显示更多内容的同时保持界面整洁。
              </div>
            </ITooltip>
          </div>

          <div>
            <p style={{ marginBottom: 8, fontSize: 12, color: '#999' }}>
              三行省略 (ellipsisLine = 3):
            </p>
            <ITooltip
              title="这是一段很长的文本内容,用于演示多行省略号的效果。当文本超出三行时,会在第三行末尾显示省略号并触发 Tooltip。这个功能特别适合用于文章摘要、商品描述等需要显示较多文字但又要控制高度的场景。通过配置不同的行数,可以灵活地控制显示的内容量。"
              ellipsis
              ellipsisLine={3}
              type="default">
              <div
                style={{
                  maxWidth: 300,
                  padding: '8px 12px',
                  background: 'white',
                  borderRadius: 4,
                  border: '1px solid #d9d9d9',
                }}>
                这是一段很长的文本内容,用于演示多行省略号的效果。当文本超出三行时,会在第三行末尾显示省略号并触发
                Tooltip。这个功能特别适合用于文章摘要、商品描述等需要显示较多文字但又要控制高度的场景。通过配置不同的行数,可以灵活地控制显示的内容量。
              </div>
            </ITooltip>
          </div>

          <div>
            <p style={{ marginBottom: 8, fontSize: 12, color: '#999' }}>
              多行省略 + Warning 类型:
            </p>
            <ITooltip
              title="警告:这是一段重要的警告信息,需要用户特别注意。当内容超过两行时会显示省略号,鼠标悬停可以查看完整内容。"
              ellipsis
              ellipsisLine={2}
              type="warning">
              <div
                style={{
                  maxWidth: 300,
                  padding: '8px 12px',
                  background: 'white',
                  borderRadius: 4,
                  border: '1px solid #d9d9d9',
                }}>
                警告:这是一段重要的警告信息,需要用户特别注意。当内容超过两行时会显示省略号,鼠标悬停可以查看完整内容。
              </div>
            </ITooltip>
          </div>
        </Space>
      </div>
    </div>
  );
};

export default ITooltipExamples;
