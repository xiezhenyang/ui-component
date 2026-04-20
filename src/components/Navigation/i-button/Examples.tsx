import React from 'react';
import IButton, { ButtonVariant, IButtonProps } from './index';

/**
 * IButton 组件示例
 */
const IButtonExamples: React.FC = () => {
  const [loading, setLoading] = React.useState(false);
  // Define the structure of our matrix
  const variants: {
    label: string;
    variant: ButtonVariant;
    extraProps?: Partial<IButtonProps>;
  }[] = [
    { label: 'SOLID', variant: 'solid', extraProps: { size: 'small' } },
    { label: 'SOLID', variant: 'solid', extraProps: { size: 'medium' } },
    { label: 'SOLID', variant: 'solid', extraProps: { size: 'large' } },
    { label: 'OUTLINE', variant: 'outline', extraProps: { size: 'small' } },
    { label: 'OUTLINE', variant: 'outline', extraProps: { size: 'medium' } },
    { label: 'OUTLINE', variant: 'outline', extraProps: { size: 'large' } },
    {
      label: 'TEXT: SECONDARY',
      variant: 'text-secondary',
      extraProps: { size: 'small' },
    },
    {
      label: 'TEXT: SECONDARY',
      variant: 'text-secondary',
      extraProps: { size: 'medium' },
    },
    {
      label: 'TEXT: SECONDARY',
      variant: 'text-secondary',
      extraProps: { size: 'large' },
    },
    { label: 'UNDERLINE', variant: 'underline', extraProps: { size: 'small' } },
    {
      label: 'UNDERLINE',
      variant: 'underline',
      extraProps: { size: 'medium' },
    },
    { label: 'UNDERLINE', variant: 'underline', extraProps: { size: 'large' } },

    {
      label: 'TEXT: PRIMARY',
      variant: 'text-primary',
      extraProps: { size: 'small' },
    },
    {
      label: 'TEXT: PRIMARY',
      variant: 'text-primary',
      extraProps: { size: 'medium' },
    },
    {
      label: 'TEXT: PRIMARY',
      variant: 'text-primary',
      extraProps: { size: 'large' },
    },
    {
      label: 'UNDERLINE-COMPACT',
      variant: 'underline-compact',
      extraProps: { underlineColor: 'primary' },
    },
    {
      label: 'UNDERLINE-COMPACT',
      variant: 'underline-compact',
      extraProps: { underlineColor: 'secondary' },
    },
    {
      label: 'UNDERLINE-COMPACT',
      variant: 'underline-compact',
      extraProps: { underlineColor: 'error' },
    },
    { label: 'OUTLINE-ERROR', variant: 'outline-error' },
    { label: 'WARNING', variant: 'warning', extraProps: { size: 'small' } },
    { label: 'WARNING', variant: 'warning', extraProps: { size: 'medium' } },
    { label: 'WARNING', variant: 'warning', extraProps: { size: 'large' } },
  ];

  return (
    <div style={{ padding: 40, overflowX: 'auto' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '160px 140px 140px 80px 80px',
          gap: '24px 16px',
          alignItems: 'center',
        }}>
        {/* Headers */}
        <div />
        <div
          style={{
            gridColumn: '2 / 4',
            textAlign: 'center',
            borderBottom: '1px solid #eee',
            paddingBottom: 8,
            fontWeight: 'bold',
            color: '#666',
          }}>
          PILL
        </div>
        <div
          style={{
            gridColumn: '4 / 6',
            textAlign: 'center',
            borderBottom: '1px solid #eee',
            paddingBottom: 8,
            fontWeight: 'bold',
            color: '#666',
          }}>
          ONLY ICON
        </div>

        {/* Sub-headers */}
        <div />
        <div style={{ textAlign: 'center', color: '#999', fontSize: 12 }}>
          ENABLED
        </div>
        <div style={{ textAlign: 'center', color: '#999', fontSize: 12 }}>
          DISABLED
        </div>
        <div style={{ textAlign: 'center', color: '#999', fontSize: 12 }}>
          ENABLED
        </div>
        <div style={{ textAlign: 'center', color: '#999', fontSize: 12 }}>
          DISABLED
        </div>

        {/* Rows */}
        {variants.map((v, i) => (
          <React.Fragment key={v.variant + i}>
            <div style={{ fontWeight: 600, fontSize: 12, color: '#333' }}>
              {v.label}
            </div>

            {/* PILL: Enabled */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <IButton
                variant={v.variant}
                icon="arrow-down-select"
                iconPosition="end"
                {...v.extraProps}>
                Button
              </IButton>
            </div>

            {/* PILL: Disabled */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <IButton
                variant={v.variant}
                icon="arrow-down-select"
                iconPosition="end"
                disabled
                {...v.extraProps}>
                Button
              </IButton>
            </div>

            {/* ONLY ICON: Enabled */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <IButton
                variant={v.variant}
                icon="arrow-down-select"
                iconOnly
                {...v.extraProps}
              />
            </div>

            {/* ONLY ICON: Disabled */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <IButton
                variant={v.variant}
                icon="arrow-down-select"
                iconOnly
                disabled
                {...v.extraProps}
              />
            </div>
          </React.Fragment>
        ))}
      </div>

      <h2 style={{ marginTop: 32, marginBottom: 16 }}>IButton Sizes</h2>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <IButton
          loading={loading}
          size="large"
          onClick={() => {
            setLoading(!loading);
            setTimeout(() => {
              setLoading(false);
            }, 2000);
          }}>
          Large Button
        </IButton>
        <IButton loading size="medium">
          Medium Button
        </IButton>
        <IButton size="small">Small Button</IButton>
      </div>
    </div>
  );
};

export default IButtonExamples;
