export const WHATSAPP_NUMBER = "51926482953";
export const WHATSAPP_DISPLAY = "926 482 953";

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_MESSAGE =
  "Hola CONGESPRO, deseo solicitar información sobre un proyecto.";
