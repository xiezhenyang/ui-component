import { Transfer } from 'antd';
import type { TransferItem, TransferProps } from 'antd/es/transfer';

export type ITransferProps<T extends TransferItem = TransferItem> =
  TransferProps<T> & {};

function ITransfer<T extends TransferItem = TransferItem>(
  props: ITransferProps<T>,
) {
  return <Transfer<T> {...props} />;
}

export default ITransfer;
