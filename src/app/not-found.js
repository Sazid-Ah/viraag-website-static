import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <>
      <Navbar simple />
      <main className="container" style={{ padding: '120px 24px', textAlign: 'center' }}>
        <span className="section-label">404</span>
        <h1 style={{ fontSize: 40, fontWeight: 800, color: '#5A1317', marginBottom: 12 }}>
          Page not found
        </h1>
        <p style={{ fontSize: 16, color: '#7A5C61', marginBottom: 28 }}>
          The page you are looking for doesn&apos;t exist or has moved.
        </p>
        <Link href="/" className="btn btn-primary">
          Back to Viraag Home
        </Link>
      </main>
      <Footer />
    </>
  );
}
