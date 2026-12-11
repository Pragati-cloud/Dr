'use client';

import { createContext, useContext } from 'react';

const MapsKeyContext = createContext<boolean>(false);

export const MapsKeyProvider = MapsKeyContext.Provider;

export function useHasMapsApiKey(): boolean {
  const fromContext = useContext(MapsKeyContext);
  return fromContext || Boolean(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY);
}
