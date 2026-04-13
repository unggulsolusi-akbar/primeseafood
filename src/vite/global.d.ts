// src/types/window-alpine.d.ts
import Alpine from "alpinejs";

declare global {
  interface Window {
    Alpine: typeof Alpine;
  }
}

export {};
