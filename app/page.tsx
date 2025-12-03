import MapComponent from '@/components/MapComponent';

export default function Home() {
  return (
    <main>
      <MapComponent />
      <a 
        className="github-fork-ribbon" 
        href="https://github.com/call-Umarfarooq/map-gl.git" 
        data-ribbon="Fork me on GitHub" 
        title="Fork me on GitHub"
      >
        Fork me on GitHub
      </a>
    </main>
  );
}
