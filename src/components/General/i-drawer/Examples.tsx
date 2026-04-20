import React, { useState } from 'react';
import { Space } from 'antd';
import IButton from '@/components/Navigation/i-button';
import IDrawer from './index';

const IDrawerExamples: React.FC = () => {
  const [openBasic, setOpenBasic] = useState(false);
  const [openFooter, setOpenFooter] = useState(false);
  const [openLoading, setOpenLoading] = useState(false);
  const [openScroll, setOpenScroll] = useState(false);
  const [openScrollWithFooter, setOpenScrollWithFooter] = useState(false);
  const [loading, setLoading] = useState(true);

  return (
    <div style={{ padding: 40 }}>
      <Space direction="vertical">
        {/* Basic Usage */}
        <IButton onClick={() => setOpenBasic(true)}>Open Basic Drawer</IButton>
        <IDrawer
          title="Basic Drawer"
          open={openBasic}
          onClose={() => setOpenBasic(false)}>
          <p>Some contents...</p>
          <p>Some contents...</p>
          <p>Some contents...</p>
        </IDrawer>

        {/* With Footer */}
        <IButton onClick={() => setOpenFooter(true)}>
          Open Drawer with Footer
        </IButton>
        <IDrawer
          title="Drawer with Footer"
          open={openFooter}
          onClose={() => setOpenFooter(false)}
          footer={
            <div style={{ textAlign: 'right', display: 'flex' }}>
              <IButton
                block
                variant="outline"
                onClick={() => setOpenFooter(false)}
                style={{ marginRight: 20 }}>
                Cancel
              </IButton>
              <IButton block onClick={() => setOpenFooter(false)}>
                Submit
              </IButton>
            </div>
          }>
          <p>Content with footer...</p>
        </IDrawer>

        {/* Loading State */}
        <IButton
          onClick={() => {
            setOpenLoading(true);
            setTimeout(() => {
              setLoading(false);
            }, 2000);
          }}>
          Open Loading Drawer
        </IButton>
        <IDrawer
          title="Loading Drawer"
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
              Toggle Loading
            </IButton>
          }>
          <p>This content is covered by loading spinner initially.</p>
        </IDrawer>

        {/* Long Content (Scrolling) */}
        <IButton onClick={() => setOpenScroll(true)}>
          Open Long Content Drawer
        </IButton>
        <IDrawer
          title="Long Content Drawer"
          open={openScroll}
          onClose={() => setOpenScroll(false)}>
          {Array.from({ length: 200 }).map((_, i) => (
            <p key={i}>Line {i + 1} of content...</p>
          ))}
        </IDrawer>

        {/* Long Content with Footer (Scrolling + Sticky Footer) */}
        <IButton onClick={() => setOpenScrollWithFooter(true)}>
          Open Scrollable Drawer with Footer
        </IButton>
        <IDrawer
          title="Scrollable Drawer with Footer"
          open={openScrollWithFooter}
          onClose={() => setOpenScrollWithFooter(false)}
          footer={
            <div style={{ textAlign: 'right', display: 'flex' }}>
              <IButton
                block
                variant="outline"
                onClick={() => setOpenScrollWithFooter(false)}
                style={{ marginRight: 20 }}>
                Cancel
              </IButton>
              <IButton block onClick={() => setOpenScrollWithFooter(false)}>
                Submit
              </IButton>
            </div>
          }>
          {Array.from({ length: 120 }).map((_, i) => (
            <p key={i}>Scrollable line {i + 1}...</p>
          ))}
        </IDrawer>
      </Space>
    </div>
  );
};

export default IDrawerExamples;
