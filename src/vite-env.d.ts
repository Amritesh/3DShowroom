/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ADMIN_PASSWORD: string
  readonly VITE_PLAUSIBLE_DOMAIN?: string
  readonly VITE_DEFAULT_WHATSAPP?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
