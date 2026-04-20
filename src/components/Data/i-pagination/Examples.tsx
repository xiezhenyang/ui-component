import React, { useState } from 'react';
import IPagination from './index';

/**
 * IPagination 组件示例
 */
const Examples: React.FC = () => {
  const [current1, setCurrent1] = useState(1);
  const [pageSize1, setPageSize1] = useState(10);

  const [current2, setCurrent2] = useState(1);
  const [pageSize2, setPageSize2] = useState(20);

  const [current3, setCurrent3] = useState(1);

  const [current4, setCurrent4] = useState(1);
  const [pageSize4, setPageSize4] = useState(10);

  const [current5, setCurrent5] = useState(1);

  const [current6, setCurrent6] = useState(1);

  // 游标分页：模拟后端返回的当前页数据条数
  const [cursorCurrent, setCursorCurrent] = useState(1);
  const [cursorCurrentNumber, setCursorCurrentNumber] = useState(30);
  const [cursorSimpleCurrent, setCursorSimpleCurrent] = useState(1);
  const [cursorSimpleCurrentNumber, setCursorSimpleCurrentNumber] =
    useState(10);

  const handleChange1 = (page: number, size: number) => {
    console.log('Page:', page, 'Size:', size);
    setCurrent1(page);
    setPageSize1(size);
  };

  const handleChange2 = (page: number, size: number) => {
    console.log('Page:', page, 'Size:', size);
    setCurrent2(page);
    setPageSize2(size);
  };

  const handleChange3 = (page: number) => {
    console.log('Page:', page);
    setCurrent3(page);
  };

  const handleChange4 = (page: number, size: number) => {
    console.log('Page:', page, 'Size:', size);
    setCurrent4(page);
    setPageSize4(size);
  };

  const handleChange5 = (page: number, size: number) => {
    console.log('Page:', page, 'Size:', size);
    setCurrent5(page);
  };

  const handleChange6 = (page: number, size: number) => {
    console.log('Page:', page, 'Size:', size);
    setCurrent6(page);
  };

  const handleCursorChange = (page: number, size: number) => {
    console.log('Cursor Page:', page, 'Size:', size);
    setCursorCurrent(page);
    // 模拟：翻到第3页后返回不足 pageSize 的数量，Next 自动禁用
    setCursorCurrentNumber(page < 3 ? size : 5);
  };

  const handleCursorSimpleChange = (page: number, size: number) => {
    console.log('Cursor Simple Page:', page, 'Size:', size);
    setCursorSimpleCurrent(page);
    // 模拟：翻到第5页后返回不足 pageSize 的数量，Next 自动禁用
    setCursorSimpleCurrentNumber(page < 5 ? size : 3);
  };

  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ marginBottom: 24 }}>基础用法 - Default Mode</h2>
      <div style={{ marginBottom: 40 }}>
        <IPagination
          current={current1}
          pageSize={pageSize1}
          total={500}
          onChange={handleChange1}
        />
      </div>

      <h2 style={{ marginBottom: 24 }}>自定义每页条数选项</h2>
      <div style={{ marginBottom: 40 }}>
        <IPagination
          current={current2}
          pageSize={pageSize2}
          pageSizeOptions={[20, 50, 100]}
          total={1000}
          onChange={handleChange2}
        />
      </div>

      <h2 style={{ marginBottom: 24 }}>Simple Mode</h2>
      <div style={{ marginBottom: 40 }}>
        <IPagination
          mode="simple"
          current={current3}
          pageSize={20}
          total={300}
          onChange={handleChange3}
        />
      </div>

      <h2 style={{ marginBottom: 24 }}>少量数据</h2>
      <div style={{ marginBottom: 40 }}>
        <IPagination
          current={current4}
          pageSize={pageSize4}
          total={35}
          onChange={handleChange4}
        />
      </div>

      <h2 style={{ marginBottom: 24 }}>
        非受控模式（不传 pageSize）默认为20一页，内部自己维护状态
      </h2>
      <div style={{ marginBottom: 40 }}>
        <IPagination current={current5} total={200} onChange={handleChange5} />
      </div>

      <h2 style={{ marginBottom: 24 }}>精简页码展示（showLessItems）</h2>
      <div style={{ marginBottom: 40 }}>
        <IPagination
          mode="simple"
          current={current6}
          pageSize={20}
          total={500}
          showLessItems
          onChange={handleChange6}
        />
      </div>

      <h2 style={{ marginBottom: 24 }}>完整游标分页（cursor）</h2>
      <p style={{ marginBottom: 12, color: '#666', fontSize: 13 }}>
        当前返回数据条数：{cursorCurrentNumber}（翻到第3页后模拟返回不足
        pageSize，Next 自动禁用）
      </p>
      <div style={{ marginBottom: 40 }}>
        <IPagination
          mode="cursor"
          current={cursorCurrent}
          pageSize={20}
          currentNumber={cursorCurrentNumber}
          onChange={handleCursorChange}
        />
      </div>

      <h2 style={{ marginBottom: 24 }}>简洁游标分页（cursor-simple）</h2>
      <p style={{ marginBottom: 12, color: '#666', fontSize: 13 }}>
        当前返回数据条数：{cursorSimpleCurrentNumber}（翻到第5页后模拟返回不足
        pageSize，Next 自动禁用）
      </p>
      <div style={{ marginBottom: 40 }}>
        <IPagination
          mode="cursor-simple"
          current={cursorSimpleCurrent}
          pageSize={10}
          currentNumber={cursorSimpleCurrentNumber}
          onChange={handleCursorSimpleChange}
        />
      </div>
    </div>
  );
};

export default Examples;
