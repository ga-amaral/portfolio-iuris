type DataLayerEvent = { event: string } & Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/** Envia um evento ao dataLayer do Google Tag Manager. Nunca inclua dados pessoais. */
export function pushDataLayer(payload: DataLayerEvent): void {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
  } catch {
    // tracking nunca pode quebrar a navegação ou o formulário
  }
}
