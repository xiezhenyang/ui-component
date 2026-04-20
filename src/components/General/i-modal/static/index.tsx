import { Modal } from 'antd';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';

import IButton from '@/components/Navigation/i-button';
import IIcon, { type IconName } from '@/components/General/i-icon';

import confirmModalStyles from './index.module.less';
import type { ModalFuncProps } from 'antd/es/modal/interface';
import type { ConfigUpdate, ModalFunc } from 'antd/es/modal/confirm';

export type IModalStaticType =
  | 'info'
  | 'success'
  | 'error'
  | 'warning'
  | 'confirm';

const getIconNameByType = (type: IModalStaticType): IconName => {
  switch (type) {
    case 'info':
      return 'info-circle-dialog';
    case 'success':
      return 'success-circle';
    case 'error':
      return 'error-circle';
    case 'warning':
    case 'confirm':
      return 'warning-regular';
    default: {
      // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
      return 'warning-regular';
    }
  }
};

interface StaticLayerProps {
  type: IModalStaticType;
  iconName: IconName;
  options: ModalFuncProps;
  onAfterClose: () => void;
}

const StaticLayer: React.FC<StaticLayerProps> = props => {
  const { type, iconName, options, onAfterClose } = props;

  const [open, setOpen] = useState(true);
  const closedRef = useRef(false);
  const hasOkText = options.okText !== undefined && options.okText !== null;
  const hasCancelText =
    options.cancelText !== undefined && options.cancelText !== null;
  const shouldRenderBtns = hasOkText || hasCancelText;
  const hasBothBtns = hasOkText && hasCancelText;
  const [okLoading, setOkLoading] = useState<boolean>(
    !!options.okButtonProps?.loading,
  );
  const okBtn = options.okButtonProps;
  const cancelBtn = options.cancelButtonProps;

  const closeOnce = useCallback(
    (cb?: () => void) => {
      if (closedRef.current) return;
      closedRef.current = true;
      cb?.();
      setOpen(false);
    },
    [setOpen],
  );

  const handleAfterClose = useCallback(() => {
    options.afterClose?.();
    onAfterClose();
  }, [options, onAfterClose]);

  const handleCancel = useCallback(
    (...args: any[]) => {
      options.onCancel?.(...args);
      closeOnce();
    },
    [closeOnce, options],
  );

  const handleOk = useCallback(
    async (...args: any[]) => {
      const ret = options.onOk?.(...args);
      if (ret && typeof (ret as any).then === 'function') {
        setOkLoading(true);
        try {
          await ret;
          closeOnce();
        } finally {
          setOkLoading(false);
        }
        return;
      }

      closeOnce();
    },
    [closeOnce, options],
  );

  // 防御：如果 Modal 提前销毁/异常，也确保回收容器
  useEffect(() => {
    return () => {
      if (!closedRef.current) onAfterClose();
    };
  }, [onAfterClose]);

  return (
    <Modal
      open={open}
      afterClose={handleAfterClose}
      onCancel={e => handleCancel(e)}
      closable={false}
      footer={null}
      className={[confirmModalStyles.customModalStyle, options.className]
        .filter(Boolean)
        .join(' ')}
      maskClosable={options.maskClosable ?? false}
      centered={options.centered}
      zIndex={options.zIndex}
      mask={options.mask}
      keyboard={options.keyboard}
      width={options.width}>
      <div className={confirmModalStyles.content}>
        <IIcon
          name="close"
          className={confirmModalStyles.closeIcon}
          onClick={e => handleCancel(e)}
        />
        <IIcon name={iconName} style={{ fontSize: '60px' }} />

        <div className={confirmModalStyles.titleText}>{options.title}</div>

        {options.content ? (
          <div className={confirmModalStyles.contentText}>
            {options.content}
          </div>
        ) : null}

        {shouldRenderBtns ? (
          <div className={confirmModalStyles.btn} key={`footer-${type}`}>
            {options.okCancel ? (
              <>
                {hasOkText ? (
                  <IButton
                    variant="outline"
                    loading={okLoading}
                    onClick={e => handleOk(e)}
                    disabled={okBtn?.disabled}
                    className={[
                      confirmModalStyles.btnView,
                      confirmModalStyles.btnLeft,
                      okBtn?.className,
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={okBtn?.style}
                    key="confirm">
                    {options.okText}
                  </IButton>
                ) : null}

                {hasCancelText ? (
                  <IButton
                    variant="solid"
                    onClick={e => handleCancel(e)}
                    disabled={cancelBtn?.disabled}
                    className={[
                      confirmModalStyles.btnView,
                      cancelBtn?.className,
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    key="cancel"
                    style={{
                      ...(hasBothBtns ? { marginLeft: 20 } : {}),
                      ...cancelBtn?.style,
                    }}>
                    {options.cancelText}
                  </IButton>
                ) : null}
              </>
            ) : (
              <>
                {hasCancelText ? (
                  <IButton
                    variant="outline"
                    onClick={e => handleCancel(e)}
                    disabled={cancelBtn?.disabled}
                    className={[
                      confirmModalStyles.btnView,
                      confirmModalStyles.btnLeft,
                      cancelBtn?.className,
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={cancelBtn?.style}
                    key="cancel">
                    {options.cancelText}
                  </IButton>
                ) : null}

                {hasOkText ? (
                  <IButton
                    variant="solid"
                    loading={okLoading}
                    onClick={e => handleOk(e)}
                    disabled={okBtn?.disabled}
                    className={[confirmModalStyles.btnView, okBtn?.className]
                      .filter(Boolean)
                      .join(' ')}
                    key="confirm"
                    style={{
                      ...(hasBothBtns ? { marginLeft: 20 } : {}),
                      ...okBtn?.style,
                    }}>
                    {options.okText}
                  </IButton>
                ) : null}
              </>
            )}
          </div>
        ) : null}
      </div>
    </Modal>
  );
};

export const openStaticIModal = (
  type: IModalStaticType,
  options: ModalFuncProps = {},
): ReturnType<ModalFunc> => {
  if (typeof document === 'undefined') {
    return {
      destroy: () => {},
      update: () => {},
    } as ReturnType<ModalFunc>;
  }

  let destroyed = false;

  const container = document.createElement('div');
  const getContainer = options.getContainer;

  const mountEl = (() => {
    if (typeof getContainer === 'function') return getContainer();
    if (typeof getContainer === 'string') {
      return document.querySelector(getContainer) as HTMLElement | null;
    }

    if (getContainer === false || !getContainer) return document.body;
    return getContainer as HTMLElement;
  })();

  (mountEl ?? document.body).appendChild(container);

  const root = createRoot(container);

  const iconName = getIconNameByType(type);

  let setOptionsState: React.Dispatch<
    React.SetStateAction<ModalFuncProps>
  > | null = null;

  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    try {
      root.unmount();
    } catch {
      // noop
    }

    if (container.parentNode) {
      container.parentNode.removeChild(container);
    }
  };

  const Wrapper: React.FC = () => {
    const [innerOptions, setInnerOptions] = useState<ModalFuncProps>(options);

    useEffect(() => {
      setOptionsState = setInnerOptions;
      return () => {
        setOptionsState = null;
      };
    }, []);

    return (
      <StaticLayer
        type={type}
        iconName={iconName}
        onAfterClose={destroy}
        options={innerOptions}
      />
    );
  };

  root.render(<Wrapper />);

  const update = (configUpdate: ConfigUpdate) => {
    if (destroyed) return;
    setOptionsState?.(prev => {
      if (typeof configUpdate === 'function') return configUpdate(prev);
      return configUpdate;
    });
  };

  return { destroy, update };
};
