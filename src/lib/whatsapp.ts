export function buildWhatsAppUrl(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildMaterialInquiryMessage(materialName: string) {
  return `Hola, me interesa ${materialName}. ¿Me compartes información por WhatsApp?`;
}
