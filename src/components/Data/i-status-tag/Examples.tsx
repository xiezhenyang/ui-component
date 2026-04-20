import React from 'react';
import IStatusTag from './index';

const Examples: React.FC = () => {
  return (
    <div
      style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        alignItems: 'flex-start',
      }}>
      {/* Success1 */}
      <IStatusTag type="success1" size="small">
        Label
      </IStatusTag>
      <IStatusTag type="success1" size="medium">
        Label
      </IStatusTag>
      <IStatusTag type="success1" size="large">
        Label
      </IStatusTag>

      {/* Error1 */}
      <IStatusTag type="error1" size="small">
        Label
      </IStatusTag>
      <IStatusTag type="error1" size="medium">
        Label
      </IStatusTag>
      <IStatusTag type="error1" size="large">
        Label
      </IStatusTag>

      {/* Neutral2 */}
      <IStatusTag type="neutral2" size="small">
        Label
      </IStatusTag>
      <IStatusTag type="neutral2" size="medium">
        Label
      </IStatusTag>
      <IStatusTag type="neutral2" size="large">
        Label
      </IStatusTag>

      {/* Warning1 */}
      <IStatusTag type="warning1" size="small">
        Label
      </IStatusTag>
      <IStatusTag type="warning1" size="medium">
        Label
      </IStatusTag>
      <IStatusTag type="warning1" size="large">
        Label
      </IStatusTag>

      {/* Warning5 */}
      <IStatusTag type="warning5" size="small">
        Label
      </IStatusTag>
      <IStatusTag type="warning5" size="medium">
        Label
      </IStatusTag>
      <IStatusTag type="warning5" size="large">
        Label
      </IStatusTag>

      {/* Blue1 */}
      <IStatusTag type="blue1" size="small">
        Label
      </IStatusTag>
      <IStatusTag type="blue1" size="medium">
        Label
      </IStatusTag>
      <IStatusTag type="blue1" size="large">
        Label
      </IStatusTag>
    </div>
  );
};

export default Examples;
