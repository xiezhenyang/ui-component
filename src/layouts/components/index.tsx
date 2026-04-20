import React from 'react';
import styles from './index.module.less';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { prism } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Collapse, Empty, Alert } from 'antd';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import 'github-markdown-css/github-markdown-light.css';

// 自动读取所有组件的源码
const componentSources = import.meta.glob('../../components/**/index.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

// 自动读取所有组件的文档
const componentDocs = import.meta.glob('../../components/**/doc.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

// 自动读取所有组件的示例组件
const componentExamples = import.meta.glob<{
  default: React.ComponentType | React.ReactNode;
}>('../../components/**/Examples.tsx', {
  eager: true,
});

// 示例组件类型（可能是函数组件或 React 元素）
type ExampleType = React.ComponentType | React.ReactNode;

// ErrorBoundary 组件用于捕获渲染错误
interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  componentName: string;
}

class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Component Error:', error, errorInfo);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    // 当组件名称变化时，重置错误状态
    if (prevProps.componentName !== this.props.componentName) {
      this.setState({ hasError: false, error: null });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <Alert
          type="error"
          message="组件示例渲染出错"
          description={
            <div>
              <p>
                <strong>错误信息：</strong>
                {this.state.error?.message}
              </p>
              <pre style={{ fontSize: 12, overflow: 'auto', maxHeight: 200 }}>
                {this.state.error?.stack}
              </pre>
            </div>
          }
        />
      );
    }
    return this.props.children;
  }
}

/**
 * 独立的示例渲染组件
 * 这样可以确保每个示例组件有自己独立的 hooks 上下文
 */
const ExampleRenderer: React.FC<{
  example: ExampleType | null;
  componentName: string;
}> = ({ example, componentName }) => {
  if (!example) {
    return <Empty description="暂未配置" />;
  }

  // Debug log
  // console.log(`Rendering example for ${componentName}`, {
  //   type: typeof example,
  //   example,
  // });

  // 如果是函数组件，渲染它
  if (typeof example === 'function') {
    const ExampleComp = example;
    return (
      <ErrorBoundary componentName={componentName}>
        <div className={styles.exampleContent} key={componentName}>
          <ExampleComp />
        </div>
      </ErrorBoundary>
    );
  }

  // 如果已经是 React 元素，直接返回
  return <div className={styles.exampleContent}>{example}</div>;
};

// 解析路径，生成结构化的组件列表
// 例如 './components/General/CustomDrawer/index.tsx'
// -> category: 'general', name: 'CustomDrawer'
const parseComponents = () => {
  const categoryMap: Record<
    string,
    {
      name: string;
      code: string;
      examples: ExampleType | null;
      doc: string | null;
    }[]
  > = {};

  Object.entries(componentSources).forEach(([path, code]) => {
    // 解析路径: ../../components/{category}/{componentName}/index.tsx
    const match = path.match(
      /\.\.\/..\/components\/([^/]+)\/([^/]+)\/index\.tsx$/,
    );
    if (match) {
      const [, category, componentName] = match;
      if (!categoryMap[category]) {
        categoryMap[category] = [];
      }
      // 查找对应的 doc.md 文件
      const docPath = `../../components/${category}/${componentName}/doc.md`;
      const doc = componentDocs[docPath] || null;

      // 查找对应的 Examples.tsx 组件
      const examplesPath = `../../components/${category}/${componentName}/Examples.tsx`;
      const examplesModule = componentExamples[examplesPath];
      const examples = examplesModule?.default || null;

      categoryMap[category].push({
        name: componentName,
        code: code,
        examples: examples,
        doc: doc,
      });
    }
  });

  // 转换为数组格式
  return Object.entries(categoryMap).map(([name, children]) => ({
    name,
    children,
  }));
};

const Components: React.FC = () => {
  const [components] = React.useState(parseComponents);
  const contentRef = React.useRef<HTMLDivElement>(null);

  // 从URL获取初始组件名，如果没有则使用第一个组件
  const getInitialComponent = () => {
    const params = new URLSearchParams(window.location.search);
    const nameFromUrl = params.get('name');
    if (nameFromUrl) {
      // 在所有组件中查找匹配的组件
      for (const category of components) {
        const found = category.children.find(c => c.name === nameFromUrl);
        if (found) {
          return {
            name: found.name,
            code: found.code,
            doc: found.doc,
            examples: found.examples,
          };
        }
      }
    }
    // 默认返回第一个组件
    const firstComponent = components[0]?.children[0];
    return {
      name: firstComponent?.name || '',
      code: firstComponent?.code || '',
      doc: firstComponent?.doc || null,
      examples: firstComponent?.examples || null,
    };
  };

  const initialComponent = getInitialComponent();
  const [currentComponentName, setCurrentComponentName] =
    React.useState<string>(initialComponent.name);
  const [currentComponentCode, setCurrentComponentCode] =
    React.useState<string>(initialComponent.code);
  const [currentComponentDoc, setCurrentComponentDoc] = React.useState<
    string | null
  >(initialComponent.doc);
  // FIX: Wrap initial component in a function to avoid React treating it as a lazy initializer
  const [currentComponentExamples, setCurrentComponentExamples] =
    React.useState<ExampleType | null>(() => initialComponent.examples);

  // 处理组件点击
  const handleComponentClick = (component: {
    name: string;
    code: string;
    doc: string | null;
    examples: ExampleType | null;
  }) => {
    setCurrentComponentName(component.name);
    setCurrentComponentCode(component.code);
    setCurrentComponentDoc(component.doc);
    // FIX: Wrap component in a function to avoid React treating it as an updater function
    setCurrentComponentExamples(() => component.examples);
    // 滚动到顶部
    contentRef.current?.scrollTo({ top: 0 });
    // 更新URL参数
    const url = new URL(window.location.href);
    url.searchParams.set('name', component.name);
    window.history.pushState({}, '', url.toString());
  };

  return (
    <div className={styles.componentsBox}>
      <div className={styles.menuBox}>
        {components.map(category => (
          <div className={styles.menuItemBox} key={category.name}>
            <div className={styles.menuItemTitle}>{category.name}</div>
            <ul className={styles.menuItemList}>
              {category.children.map(component => (
                <li
                  key={component.name}
                  className={`${styles.menuItem} ${
                    currentComponentName === component.name
                      ? styles.menuItemActive
                      : ''
                  }`}
                  onClick={() => handleComponentClick(component)}>
                  {component.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={styles.contentBox} ref={contentRef}>
        <Collapse
          defaultActiveKey={['source', 'example', 'api']}
          className={styles.collapseBox}
          items={[
            {
              key: 'example',
              label: '组件示例',
              children: (
                <ExampleRenderer
                  key={currentComponentName}
                  example={currentComponentExamples}
                  componentName={currentComponentName}
                />
              ),
            },
            {
              key: 'api',
              label: 'API',
              children: currentComponentDoc ? (
                <div className="markdown-body">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      code({ className, children, ...props }) {
                        const match = /language-(\w+)/.exec(className || '');
                        const codeString = String(children).replace(/\n$/, '');
                        return match ? (
                          <SyntaxHighlighter
                            style={prism}
                            language={match[1]}
                            PreTag="div"
                            customStyle={{
                              margin: 0,
                              borderRadius: '6px',
                              fontSize: '14px',
                            }}>
                            {codeString}
                          </SyntaxHighlighter>
                        ) : (
                          <code className={className} {...props}>
                            {children}
                          </code>
                        );
                      },
                    }}>
                    {currentComponentDoc}
                  </ReactMarkdown>
                </div>
              ) : (
                <Empty description="暂未配置" />
              ),
            },
            {
              key: 'source',
              label: '组件源码',
              children: currentComponentCode ? (
                <SyntaxHighlighter
                  language="tsx"
                  style={{ ...prism }}
                  customStyle={{
                    fontSize: '14px',
                    margin: 0,
                    border: 'none',
                    background: '#fff',
                  }}
                  showLineNumbers>
                  {currentComponentCode}
                </SyntaxHighlighter>
              ) : (
                <Empty description="暂无源码" />
              ),
            },
          ]}
        />
      </div>
    </div>
  );
};

export default Components;
