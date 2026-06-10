const whatsappNumber = "+5493487700314";

const defaultMessage =
  "Hola Agustín, quiero pedir un diagnóstico gratis para mi empresa. Me interesa ordenar ventas, stock, presupuestos u operaciones.";

export function getWhatsappLink(message: string = defaultMessage) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}