import React from 'react';
import ISnackbar from './index';
import IButton from '@/components/Navigation/i-button';
import IIcon from '@/components/General/i-icon';

const Examples: React.FC = () => {
  const handleSuccess = () => {
    ISnackbar.success('Copied to clipboard', 3);
  };

  const handleWarning = () => {
    ISnackbar.warning('Something went wrong.', 3);
  };

  const handleError = () => {
    ISnackbar.error('Something went wrong.', 3);
  };

  const handleLoading = () => {
    ISnackbar.loading('loading your content...', 3);
  };

  const handleLongText = () => {
    ISnackbar.success(
      'This is a very long message that will test the maximum width of the snackbar. It should wrap to multiple lines when it reaches 720px width.',
      5,
    );
  };

  const handleCustomContent = () => {
    const key = 'custom-snackbar';
    ISnackbar.open({
      key,
      type: 'success',
      duration: 4,
      content: (
        <>
          <span>
            Copied to clipboardCopied to clipboardCopied to clipboardCopied to
            clipboardCopied to clipboardCopied to clipboardCopied to
          </span>
          <div
            style={{
              display: 'flex',
              gap: '8px',
              alignItems: 'center',
              flexShrink: 0,
            }}>
            <span
              style={{
                color: 'var(--schemes-primary-primary-5)',
                cursor: 'pointer',
                fontWeight: 500,
              }}
              onClick={() => ISnackbar.warning('Action clicked', 3)}>
              Button
            </span>

         <div style={{
          width:'44px' ,
          height:'44px',
          padding:'11px'
         }}>
             <IIcon
              name="close"
              style={{ cursor: 'pointer', fontSize: '20px' }}
              onClick={() => ISnackbar.destroy()}
            />
         </div>
          </div>
        </>
      ),
    });
  };

  const handleShortText = () => {
    ISnackbar.success('Short', 3);
  };

  return (
    <div
      style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
      }}>
      <h2>ISnackbar 示例</h2>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <IButton variant="solid" onClick={handleSuccess}>
          Show Success
        </IButton>

        <IButton variant="solid" onClick={handleWarning}>
          Show Warning
        </IButton>

        <IButton variant="solid" onClick={handleError}>
          Show Error
        </IButton>

        <IButton variant="solid" onClick={handleLoading}>
          Show Loading
        </IButton>
      </div>

      <h3>Width Test</h3>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <IButton variant="solid" onClick={handleShortText}>
          Short Text (min: 240px)
        </IButton>

        <IButton variant="solid" onClick={handleLongText}>
          Long Text (max: 720px)
        </IButton>

        <IButton variant="solid" onClick={handleCustomContent}>
          Custom Action & Close
        </IButton>
      </div>
    </div>
  );
};

export default Examples;
