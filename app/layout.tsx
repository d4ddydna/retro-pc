import "./globals.css";
import Background from "../components/Background";

export default function RootLayout({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  return (
    <html lang="en">
      <body 
        style={{
          margin: 0,
          padding: 0,
          minHeight: '100vh',
          position: 'relative',
          overflowX: 'hidden'
        }}
      >
        {/* Background layer - fixed behind everything */}
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 0,
            pointerEvents: 'none' 
          }}
        >
          <Background />
        </div>

        {/* Content layer - sits on top of background */}
        <div 
          style={{
            position: 'relative',
            zIndex: 1,
            minHeight: '100vh'
          }}
        >
          {children}
        </div>
      </body>
    </html>
  );
}
