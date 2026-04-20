import React from 'react';
import '../../../styles/typography.less';

const TypographyExamples: React.FC = () => {
  return (
    <div style={{ backgroundColor: '#fff' }}>
      <section style={{ marginBottom: '20px', border: '1px solid #b4b9bf', borderRadius: '16px', padding: '24px' }}>
        <h2 style={{ marginBottom: '20px', borderBottom: '1px solid #eee' }}>Display</h2>
        <div className="Display-Large-Bold">Display-Large-Bold</div>
        <div className="Display-Large-Medium">Display-Large-Medium</div>
        <div className="Display-Standard-Bold">Display-Standard-Bold</div>
        <div className="Display-Standard-Medium">Display-Standard-Medium</div>
      </section>

      <section style={{ marginBottom: '20px', border: '1px solid #b4b9bf', borderRadius: '16px', padding: '24px' }}>
        <h2 style={{ marginBottom: '20px', borderBottom: '1px solid #eee' }}>Headline</h2>
        
        <div className="Headline-H1-Regular">Headline-H1-Regular</div>
        <div className="Headline-H2-Regular">Headline-H2-Regular</div>
        <div className="Headline-H3-Regular">Headline-H3-Regular</div>
        <div className="Headline-H4-Regular">Headline-H4-Regular</div>
        <div className="Headline-H5-Regular">Headline-H5-Regular</div>
        <div className="Headline-H6-Regular">Headline-H6-Regular</div>
        <div className="Headline-H7-Regular">Headline-H7-Regular</div>

        <div className="Headline-H1-Medium">Headline-H1-Medium</div>
        <div className="Headline-H2-Medium">Headline-H2-Medium</div>
        <div className="Headline-H3-Medium">Headline-H3-Medium</div>
        <div className="Headline-H4-Medium">Headline-H4-Medium</div>
        <div className="Headline-H5-Medium">Headline-H5-Medium</div>
        <div className="Headline-H6-Medium">Headline-H6-Medium</div>
        <div className="Headline-H7-Medium">Headline-H7-Medium</div>

        <div className="Headline-H1-Bold">Headline-H1-Bold</div>
        <div className="Headline-H2-Bold">Headline-H2-Bold</div>
        <div className="Headline-H3-Bold">Headline-H3-Bold</div>
        <div className="Headline-H4-Bold">Headline-H4-Bold</div>
        <div className="Headline-H5-Bold">Headline-H5-Bold</div>
        <div className="Headline-H6-Bold">Headline-H6-Bold</div>
        <div className="Headline-H7-Bold">Headline-H7-Bold</div>
      </section>

      <section style={{ marginBottom: '20px', border: '1px solid #b4b9bf', borderRadius: '16px', padding: '24px' }}>
        <h2 style={{ marginBottom: '20px', borderBottom: '1px solid #eee' }}>Body</h2>
        
        <div className="Body-Large-Regular">Body-Large-Regular</div>
        <div className="Body-Standard-Regular">Body-Standard-Regular</div>
        <div className="Body-Small-Regular">Body-Small-Regular</div>
        <div className="Body-XS-Regular">Body-XS-Regular</div>
        <div className="Body-XSS-Regular">Body-XSS-Regular</div>

        <div className="Body-Large-Medium">Body-Large-Medium</div>
        <div className="Body-Standard-Medium">Body-Standard-Medium</div>
        <div className="Body-Small-Medium">Body-Small-Medium</div>

        <div className="Body-Large-Bold">Body-Large-Bold</div>
        <div className="Body-Standard-Bold">Body-Standard-Bold</div>
        <div className="Body-Small-Bold">Body-Small-Bold</div>
        <div className="Body-XS-Bold">Body-XS-Bold</div>
        <div className="Body-XSS-Bold">Body-XSS-Bold</div>
      </section>

      <section style={{ marginBottom: '20px', border: '1px solid #b4b9bf', borderRadius: '16px', padding: '24px' }}>
        <h2 style={{ marginBottom: '20px', borderBottom: '1px solid #eee' }}>Underline</h2>
        <div><span className="Underline-H7-Medium">Underline-H7-Medium</span></div>
        <div><span className="Underline-Large-Medium">Underline-Large-Medium</span></div>
        <div><span className="Underline-Standard-Medium">Underline-Standard-Medium</span></div>
        <div><span className="Underline-Small-Medium">Underline-Small-Medium</span></div>
      </section>

      <section style={{ marginBottom: '20px', border: '1px solid #b4b9bf', borderRadius: '16px', padding: '24px' }}>
        <h2 style={{ marginBottom: '20px', borderBottom: '1px solid #eee' }}>Caption</h2>
        <div className="Caption-Regular">Caption-Regular</div>
      </section>
    </div>
  );
};

export default TypographyExamples;
