import {
  ClipboardList,
  FileSpreadsheet,
  MessageCircleWarning,
  PackageX,
  Route,
  Tractor,
} from "lucide-react";

export const problems = [
  {
    icon: MessageCircleWarning,
    title: "Consultas perdidas",
    description:
      "Leads que llegan por WhatsApp, Instagram, web o referidos y quedan sin seguimiento.",
  },
  {
    icon: PackageX,
    title: "Stock desordenado",
    description:
      "Productos, repuestos, insumos o materiales controlados en planillas difíciles de mantener.",
  },
  {
    icon: FileSpreadsheet,
    title: "Presupuestos manuales",
    description:
      "Cotizaciones armadas a mano, sin historial, sin control y sin margen claro.",
  },
  {
    icon: ClipboardList,
    title: "Trabajos sin margen real",
    description:
      "Servicios realizados sin saber cuánto costaron realmente en mano de obra, repuestos o terceros.",
  },
  {
    icon: Route,
    title: "Logística por WhatsApp",
    description:
      "Pedidos, choferes, rutas y entregas coordinadas con mensajes sueltos y poca visibilidad.",
  },
  {
    icon: Tractor,
    title: "Campo sin control",
    description:
      "Tareas, campañas, insumos, maquinaria y costos dispersos entre planillas, papeles y conversaciones.",
  },
];