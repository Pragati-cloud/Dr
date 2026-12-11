import { AppClient } from '@/components/AppClient';

export default function HomePage() {
  const mapsApiKey =
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    '';

  return <AppClient mapsApiKey={mapsApiKey} />;
}
