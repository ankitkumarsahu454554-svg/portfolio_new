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
          backgroundColor: '#FFF8EC',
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
            border: '2px solid #FF642D',
            borderRadius: '28px',
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              color: '#FF642D',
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
              color: '#69554C',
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
              color: '#35261F',
              fontSize: '68px',
              fontWeight: 800,
              margin: 0,
              lineHeight: 1.05,
              letterSpacing: '-1px',
            }}
          >
            Ankit Kumar <span style={{ color: '#FF642D' }}>Sahu</span>
          </h1>

          <p
            style={{
              color: '#69554C',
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
            borderTop: '2px solid #E9DCCF',
            paddingTop: '28px',
          }}
        >
          <div style={{ display: 'flex', gap: '48px' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ color: '#69554C', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase' }}>
                ACADEMIC CGPA
              </span>
              <span style={{ color: '#FF642D', fontSize: '28px', fontWeight: 800 }}>
                8.75 / 10
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ color: '#69554C', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase' }}>
                RECOGNITION
              </span>
              <span style={{ color: '#35261F', fontSize: '28px', fontWeight: 800 }}>
                Prompt to Product 1st Rank
              </span>
            </div>
          </div>

          <span
            style={{
              backgroundColor: '#FFE15A',
              color: '#35261F',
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
