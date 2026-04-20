import { useEffect, useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { prism } from 'react-syntax-highlighter/dist/esm/styles/prism';

const Functions: React.FC = () => {
  const [code, setCode] = useState<string>('');

  useEffect(() => {
    // 使用 Vite 的原始导入读取源文件内容
    import('@/utils/index.ts?raw').then(module => {
      setCode(module.default);
    });
  }, []);

  return (
    <div>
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
        {code}
      </SyntaxHighlighter>
    </div>
  );
};

export default Functions;
