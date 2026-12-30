import type { Metadata } from 'next';
import GalleryCard3D from '@/components/gallery/page';

export const metadata: Metadata = {
  title: 'Gallery | SDV Edutech',
  description: 'Explore our gallery of projects and solutions at SDV Edutech in Agra.',
};

export default function Page() {
  return (
    <>

      <GalleryCard3D />
    </>
  );
}
