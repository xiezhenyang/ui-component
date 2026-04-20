import React from 'react';
import { message as antdMessage } from 'antd';
import type { ArgsProps } from 'antd/es/message/interface';
import IIcon from '@/components/General/i-icon';
import './index.less';

export type SnackbarType = 'success' | 'warning' | 'error' | 'loading';

export interface ISnackbarConfig extends Omit<ArgsProps, 'type'> {
  type?: SnackbarType;
}

class ISnackbar {
  private static getClassName(type: SnackbarType): string {
    const classMap: Record<SnackbarType, string> = {
      success: 'i-snackbar-success',
      warning: 'i-snackbar-warning',
      error: 'i-snackbar-error',
      loading: 'i-snackbar-loading',
    };
    return classMap[type];
  }

  private static getIcon(type: SnackbarType): React.ReactNode {
    const iconConfig: Record<SnackbarType, { name: string; color?: string }> = {
      success: {
        name: 'check-circle-fill',
        color: 'var(--schemes-success-success)',
      },
      warning: {
        name: 'warning-fill',
        color: 'var(--schemes-warning-warning)',
      },
      error: {
        name: 'warning-fill',
        color: 'var(--schemes-error-error)',
      },
      loading: {
        name: 'spinner-light',
      },
    };

    const config = iconConfig[type];
    return (
      <div className="i-snackbar-icon-container">
        <IIcon
          name={config.name}
          style={{
            fontSize: '20px',
            ...(config.color && { color: config.color }),
          }}
        />
      </div>
    );
  }

  static open(config: ISnackbarConfig) {
    const {
      type = 'success',
      content,
      icon,
      duration,
      onClose,
      ...rest
    } = config;
    const antdType = type === 'loading' ? 'loading' : (type as any);

    return (antdMessage as any)[antdType]({
      ...rest,
      content,
      duration,
      onClose,
      className: ISnackbar.getClassName(type),
      icon: icon || ISnackbar.getIcon(type),
    });
  }

  static success(
    content: React.ReactNode,
    durationOrConfig?: number | Omit<ISnackbarConfig, 'content' | 'type'>,
    onClose?: () => void,
  ) {
    const config =
      typeof durationOrConfig === 'object'
        ? durationOrConfig
        : { duration: durationOrConfig, onClose };
    return this.open({
      ...config,
      type: 'success',
      content,
    });
  }

  static warning(
    content: React.ReactNode,
    durationOrConfig?: number | Omit<ISnackbarConfig, 'content' | 'type'>,
    onClose?: () => void,
  ) {
    const config =
      typeof durationOrConfig === 'object'
        ? durationOrConfig
        : { duration: durationOrConfig, onClose };
    return this.open({
      ...config,
      type: 'warning',
      content,
    });
  }

  static error(
    content: React.ReactNode,
    durationOrConfig?: number | Omit<ISnackbarConfig, 'content' | 'type'>,
    onClose?: () => void,
  ) {
    const config =
      typeof durationOrConfig === 'object'
        ? durationOrConfig
        : { duration: durationOrConfig, onClose };
    return this.open({
      ...config,
      type: 'error',
      content,
    });
  }

  static loading(
    content: React.ReactNode,
    durationOrConfig?: number | Omit<ISnackbarConfig, 'content' | 'type'>,
    onClose?: () => void,
  ) {
    const config =
      typeof durationOrConfig === 'object'
        ? durationOrConfig
        : { duration: durationOrConfig, onClose };
    return this.open({
      ...config,
      type: 'loading',
      content,
    });
  }

  static destroy() {
    antdMessage.destroy();
  }
}

export default ISnackbar;
