const ScrollbarClass = () => {
  return (
    <div>
      <div style={{ marginBottom: '16px' }}>
        标签上增加 className="CommonScrollbar" 即可
      </div>
      <div
        className="CommonScrollbar"
        style={{
          width: '400px',
          height: '300px',
          border: '1px solid orange',
          overflow: 'auto',
        }}>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p>超长内容的文字...</p>
        <p style={{ width: '600px' }}></p>
      </div>
    </div>
  );
};

export default ScrollbarClass;
