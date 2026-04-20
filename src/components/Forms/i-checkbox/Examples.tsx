import React from 'react';
import ICheckbox from '.';
import { Checkbox, Divider } from 'antd';
import ICheckboxGroup from './group';

const CheckboxStatus = ['ENABLED', 'HOVERED', 'FOCUSED', 'DISABLED', 'ERROR'];

export default function Examples() {
  return (
    <div>
      <h2>Checkbox</h2>
      <div>
        <h3 style={{ textAlign: 'center', marginBottom: 16 }}>regular</h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 16,
          }}>
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                height: '50px',
              }}>
              <div style={{ width: '100px' }}></div>
              <span>UNSELECTED</span>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                width: 'max-content',
              }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: '100px' }}>ENABLED:</div>
                <ICheckbox>LabelLabel</ICheckbox>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: '100px' }}>DISABLED:</div>
                <ICheckbox disabled>LabelLabel</ICheckbox>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: '100px' }}>ERROR:</div>
                <ICheckbox error>LabelLabel</ICheckbox>
              </div>
            </div>
          </div>
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                height: '50px',
              }}>
              <span>SELECTED</span>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                width: 'max-content',
              }}>
              <ICheckbox checked>LabelLabel</ICheckbox>
              <ICheckbox checked disabled>
                LabelLabel
              </ICheckbox>
              <ICheckbox checked error>
                LabelLabel
              </ICheckbox>
            </div>
          </div>
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
              }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  height: '50px',
                }}></div>
              <span>INDETERMINATE</span>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                width: 'max-content',
              }}>
              <ICheckbox indeterminate checked>
                LabelLabel
              </ICheckbox>
              <ICheckbox disabled indeterminate checked>
                LabelLabel
              </ICheckbox>
              <ICheckbox error indeterminate checked>
                LabelLabel
              </ICheckbox>
            </div>
          </div>
        </div>
      </div>

      <Divider />
      <div>
        <h3 style={{ textAlign: 'center', marginBottom: 16 }}>small</h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 16,
          }}>
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                height: '50px',
              }}>
              <div style={{ width: '100px' }}></div>
              <span>UNSELECTED</span>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                width: 'max-content',
              }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: '100px' }}>ENABLED:</div>
                <ICheckbox size="small">LabelLabel</ICheckbox>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: '100px' }}>DISABLED:</div>
                <ICheckbox disabled size="small">
                  LabelLabel
                </ICheckbox>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: '100px' }}>ERROR:</div>
                <ICheckbox error size="small">
                  LabelLabel
                </ICheckbox>
              </div>
            </div>
          </div>
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                height: '50px',
              }}>
              <span>SELECTED</span>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                width: 'max-content',
              }}>
              <ICheckbox checked size="small">
                LabelLabel
              </ICheckbox>
              <ICheckbox checked disabled size="small">
                LabelLabel
              </ICheckbox>
              <ICheckbox checked error size="small">
                LabelLabel
              </ICheckbox>
            </div>
          </div>
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
              }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  height: '50px',
                }}></div>
              <span>INDETERMINATE</span>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                width: 'max-content',
              }}>
              <ICheckbox indeterminate checked size="small">
                LabelLabel
              </ICheckbox>
              <ICheckbox disabled indeterminate checked size="small">
                LabelLabel
              </ICheckbox>
              <ICheckbox error indeterminate checked size="small">
                LabelLabel
              </ICheckbox>
            </div>
          </div>
        </div>
      </div>

      <Divider />
      <div>
        <h3 style={{ textAlign: 'center', marginBottom: 16 }}>CheckboxGroup</h3>
        <ICheckbox.Group
          options={[
            { label: 'Option 1', value: 'option1' },
            { label: 'Option 2', value: 'option2' },
            { label: 'Option 3', value: 'option3', disabled: true },
          ]}
          defaultValue={['option1']}
          onChange={value => {
            console.log(value);
          }}></ICheckbox.Group>
      </div>
    </div>
  );
}
