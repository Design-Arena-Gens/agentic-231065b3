export const metadata = {
  title: 'Hello',
  description: 'Minimal Next.js app deployed to Vercel',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
        margin: 0,
        background: '#0b1020',
        color: '#e6eaf2'
      }}>
        {children}
      </body>
    </html>
  );
}
