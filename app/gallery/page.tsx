import type { Metadata } from 'next';
import GalleryCard3D from '@/components/gallery/page';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'Gallery | SDV Edutech',
  description: 'Explore our gallery of projects and solutions at SDV Edutech in Agra.',
};

export default function Page() {
  return (
    <>
      <header className="showcase-header home-shared-header">
        <a href="/" className="showcase-logo" aria-label="SDV Edutech Homepage">
          <img className="brand-logo" src="/logo.png" alt="SDV Edutech Logo" />
        </a>
        <Navbar />
      </header>
      <GalleryCard3D />
    </>
  );
}
