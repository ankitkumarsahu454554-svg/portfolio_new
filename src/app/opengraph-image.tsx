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
          backgroundColor: '#05070A',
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
            border: '1px solid rgba(34, 211, 238, 0.25)',
            borderRadius: '24px',
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              color: '#22D3EE',
              fontSize: '15px',
              fontWeight: 600,
              letterSpacing: '2px',
              textTransform: 'uppercase',
            }}
          >
            COMPUTER SCIENCE &amp; ENGINEERING
          </span>

          <span
            style={{
              color: '#9AA4B2',
              fontSize: '14px',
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
              color: '#F5F7FA',
              fontSize: '64px',
              fontWeight: 700,
              margin: 0,
              lineHeight: 1.1,
              letterSpacing: '-1px',
            }}
          >
            Ankit Kumar <span style={{ color: '#22D3EE' }}>Sahu</span>
          </h1>

          <p
            style={{
              color: '#9AA4B2',
              fontSize: '26px',
              margin: 0,
              fontWeight: 400,
              maxWidth: '900px',
              lineHeight: 1.4,
            }}
          >
            Artificial Intelligence, Machine Learning &amp; Software Development
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '28px',
          }}
        >
          <div style={{ display: 'flex', gap: '48px' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ color: '#9AA4B2', fontSize: '13px', textTransform: 'uppercase' }}>
                ACADEMIC STANDING
              </span>
              <span style={{ color: '#22D3EE', fontSize: '26px', fontWeight: 700 }}>
                8.75 / 10 CGPA
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ color: '#9AA4B2', fontSize: '13px', textTransform: 'uppercase' }}>
                RECOGNITION
              </span>
              <span style={{ color: '#A3E635', fontSize: '26px', fontWeight: 700 }}>
                Prompt to Product 1st Rank
              </span>
            </div>
          </div>

          <span style={{ color: '#22D3EE', fontSize: '16px', fontWeight: 600 }}>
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
