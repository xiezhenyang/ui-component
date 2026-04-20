import { Tree } from 'antd';
import React from 'react';
import type { TreeProps } from 'antd';

import styles from './index.module.less';

export type ITreeProps = TreeProps<any>;

const ITree: React.FC<ITreeProps> & {
  TreeNode: typeof Tree.TreeNode;
} = ({ className, ...props }) => {
  const cls = [styles.iTree, className].filter(Boolean).join(' ');
  return <Tree className={cls} {...props} />;
};

ITree.TreeNode = Tree.TreeNode;

export default ITree;
