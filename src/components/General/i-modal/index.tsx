import IModalBase from './base';

import { openStaticIModal } from './static/index';

import type { IModalStaticType } from './static/index';
import type { ModalFuncProps } from 'antd/es/modal/interface';
import type { ModalFunc } from 'antd/es/modal/confirm';

type IModalWithStaticMethods = typeof IModalBase & {
  info: (options: ModalFuncProps) => ReturnType<ModalFunc>;
  success: (options: ModalFuncProps) => ReturnType<ModalFunc>;
  error: (options: ModalFuncProps) => ReturnType<ModalFunc>;
  warning: (options: ModalFuncProps) => ReturnType<ModalFunc>;
  confirm: (options: ModalFuncProps) => ReturnType<ModalFunc>;
};

// IModalBase 是一个 React Component（函数组件），因此用类型断言让 TS 同时识别静态方法类型。
const IModal = IModalBase as unknown as IModalWithStaticMethods;

const openWithType =
  (type: IModalStaticType) =>
  (options: ModalFuncProps): ReturnType<ModalFunc> =>
    openStaticIModal(type, options);

IModal.info = openWithType('info');
IModal.success = openWithType('success');
IModal.error = openWithType('error');
IModal.warning = openWithType('warning');
IModal.confirm = openWithType('confirm');

export default IModal;

export type { IModalProps } from './base';
