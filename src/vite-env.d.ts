/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TRIP_AFFILIATE_LINKS_ENABLED?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
