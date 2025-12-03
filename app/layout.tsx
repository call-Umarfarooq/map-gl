import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mapbox GL Elevation Control Demo',
  description: 'Interactive demo of the mapbox-gl-elevation control for measuring elevation profiles',
  keywords: ['mapbox', 'mapbox-gl-js', 'elevation', 'terrain-rgb'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
