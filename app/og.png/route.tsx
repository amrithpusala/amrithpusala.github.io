import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'
const size = { width: 1200, height: 630 }

// Link preview card (served as /og.png): same black, off-white, and amber
// as the site.
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px 96px',
          background: '#0c0c0c',
          color: '#f4f4f4',
        }}
      >
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: 20,
            border: '2px solid #2a2a2a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 44,
            fontWeight: 600,
            letterSpacing: -2,
            color: '#ededed',
          }}
        >
          ap
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3 }}>
            Amrith Pusala
          </div>
          <div style={{ fontSize: 36, color: '#8c8c8c' }}>
            cs + math @ Purdue
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 30, color: '#e8b04a' }}>
          amrithpusala.dev
        </div>
      </div>
    ),
    size,
  )
}
