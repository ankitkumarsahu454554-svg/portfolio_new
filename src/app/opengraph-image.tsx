import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Ankit Kumar Sahu — Portfolio';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FFFFFF',
          padding: '60px 80px',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 24,
            left: 24,
            right: 24,
            bottom: 24,
            border: '2px solid #F12D36',
            borderRadius: '28px',
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              color: '#F12D36',
              fontSize: '16px',
              fontWeight: 700,
              letterSpacing: '2px',
              textTransform: 'uppercase',
            }}
          >
            COMPUTER SCIENCE &amp; ENGINEERING
          </span>

          <span
            style={{
              color: '#74645C',
              fontSize: '15px',
              fontWeight: 600,
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            NIST UNIVERSITY • DATA SCIENCE
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h1
            style={{
              color: '#342923',
              fontSize: '68px',
              fontWeight: 800,
              margin: 0,
              lineHeight: 1.05,
              letterSpacing: '-1px',
            }}
          >
            Ankit Kumar <span style={{ color: '#F12D36' }}>Sahu</span>
          </h1>

          <p
            style={{
              color: '#74645C',
              fontSize: '26px',
              margin: 0,
              fontWeight: 500,
              maxWidth: '900px',
              lineHeight: 1.4,
            }}
          >
            Data Science | Artificial Intelligence &amp; Machine Learning | Software Development
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            borderTop: '2px solid #F0DFD3',
            paddingTop: '28px',
          }}
        >
          <div style={{ display: 'flex', gap: '48px' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ color: '#74645C', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase' }}>
                ACADEMIC CGPA
              </span>
              <span style={{ color: '#F12D36', fontSize: '28px', fontWeight: 800 }}>
                8.75 / 10
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ color: '#74645C', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase' }}>
                RECOGNITION
              </span>
              <span style={{ color: '#342923', fontSize: '28px', fontWeight: 800 }}>
                Prompt to Product 1st Rank
              </span>
            </div>
          </div>

          <span
            style={{
              backgroundColor: '#FFD43B',
              color: '#342923',
              padding: '8px 18px',
              borderRadius: '999px',
              fontSize: '16px',
              fontWeight: 700,
            }}
          >
            Ankit Kumar Sahu
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
