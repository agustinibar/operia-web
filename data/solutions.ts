import {
  Boxes,
  Calculator,
  KanbanSquare,
  Tractor,
  MapPinned,
  type LucideIcon,
} from "lucide-react";

type SolutionMetric = {
  label: string;
  value: string;
};

export type Solution = {
  icon: LucideIcon;
  name: string;
  slug: string;
  segment: string;
  badge: string;
  headline: string;
  description: string;
  problem: string;
  promise: string;
  idealFor: string[];
  modules: string[];
  screens: string[];
  metrics: SolutionMetric[];
  cta: string;
  whatsappMessage: string;
};

export const solutions: Solution[] = [
  {
    icon: Calculator,
    name: "Presupuestar.io",
    slug: "presupuestar-io",
    segment: "Presupuestos, costos y margen",
    badge: "Para empresas que cotizan trabajos",
    headline: "Creá presupuestos profesionales en minutos y sin perder margen.",
    description:
      "Sistema para ordenar clientes, trabajos, conceptos, materiales, mano de obra, costos, margen, estados del presupuesto, PDF y envío por WhatsApp o email.",
    problem:
      "Muchas empresas cotizan tarde, calculan costos incompletos o mandan presupuestos poco claros. Eso genera demoras, pérdida de margen y menor tasa de cierre.",
    promise:
      "Armá presupuestos claros, rápidos y profesionales, con costos visibles, margen estimado y PDF listo para enviar.",
    idealFor: [
      "Talleres",
      "Detailing",
      "Chapa y pintura",
      "Servicios técnicos",
      "Carpinterías",
      "Metalúrgicas",
      "Constructoras chicas",
      "Servicios B2B",
    ],
    modules: [
      "Clientes",
      "Trabajos o servicios",
      "Materiales y repuestos",
      "Mano de obra",
      "Costos de terceros",
      "Margen estimado",
      "Estados del presupuesto",
      "PDF comercial",
      "Envío por WhatsApp o email",
    ],
    screens: [
      "Dashboard de presupuestos",
      "Listado de presupuestos",
      "Nuevo presupuesto",
      "Detalle con costos y margen",
      "Vista previa PDF",
    ],
    metrics: [
      {
        label: "Presupuestos enviados",
        value: "86",
      },
      {
        label: "Aprobados",
        value: "24",
      },
      {
        label: "Margen promedio",
        value: "32%",
      },
    ],
    cta: "Quiero presupuestar mejor",
    whatsappMessage:
      "Hola Agustín, quiero pedir una demo de Presupuestar.io para ordenar presupuestos, costos y margen real en mi empresa.",
  },
  {
    icon: Boxes,
    name: "StockFlow",
    slug: "stockflow",
    segment: "Stock, productos y proveedores",
    badge: "Para negocios con productos físicos",
    headline: "Controlá tu stock sin depender de Excel, papel o WhatsApp.",
    description:
      "Sistema simple para ordenar productos, proveedores, entradas, salidas, stock actual, alertas de stock bajo y reportes de reposición.",
    problem:
      "Cuando el stock se controla de memoria o en planillas desactualizadas, aparecen faltantes, compras urgentes, ventas perdidas y desorden operativo.",
    promise:
      "Detectá qué falta, qué se mueve más y qué tenés que reponer antes de que el problema llegue al mostrador.",
    idealFor: [
      "Ferreterías",
      "Buloneras",
      "Agroinsumos",
      "Repuesteras",
      "Pinturerías",
      "Corralones",
      "Distribuidoras",
      "Proveedores industriales",
    ],
    modules: [
      "Productos y categorías",
      "Proveedores",
      "Entradas de stock",
      "Salidas de stock",
      "Stock mínimo",
      "Alertas de faltantes",
      "Reporte de reposición",
      "Historial de movimientos",
    ],
    screens: [
      "Dashboard de stock",
      "Listado de productos",
      "Detalle de producto",
      "Registro de movimiento",
      "Reporte de stock bajo",
    ],
    metrics: [
      {
        label: "Productos activos",
        value: "1.248",
      },
      {
        label: "Stock bajo",
        value: "37",
      },
      {
        label: "Movimientos",
        value: "684",
      },
    ],
    cta: "Quiero ordenar mi stock",
    whatsappMessage:
      "Hola Agustín, quiero pedir una demo de StockFlow para ordenar productos, stock, proveedores y alertas de stock bajo.",
  },
  {
    icon: KanbanSquare,
    name: "CRM Lite",
    slug: "crm-lite",
    segment: "Ventas y seguimiento comercial",
    badge: "Para empresas de servicios B2B",
    headline: "Ordená tus consultas y seguí cada oportunidad hasta el cierre.",
    description:
      "CRM simple para ordenar clientes, oportunidades, estados, tareas, fuente del lead, historial, próximo contacto y dashboard comercial.",
    problem:
      "Las consultas llegan por WhatsApp, Instagram, web o referidos, pero muchas se pierden porque nadie las registra, prioriza ni sigue a tiempo.",
    promise:
      "Centralizá oportunidades, tareas y próximos contactos para vender con más control y menos improvisación.",
    idealFor: [
      "Servicios B2B",
      "Consultoras",
      "Empresas de limpieza",
      "Agencias",
      "Mantenimiento",
      "Seguridad",
      "Logística",
      "Software",
    ],
    modules: [
      "Clientes",
      "Oportunidades",
      "Kanban comercial",
      "Estados de venta",
      "Tareas comerciales",
      "Fuente del lead",
      "Historial de contacto",
      "Próximo seguimiento",
    ],
    screens: [
      "Dashboard comercial",
      "Kanban de oportunidades",
      "Ficha de cliente",
      "Nueva oportunidad",
      "Tareas comerciales",
    ],
    metrics: [
      {
        label: "Leads nuevos",
        value: "42",
      },
      {
        label: "Oportunidades",
        value: "18",
      },
      {
        label: "Reuniones",
        value: "7",
      },
    ],
    cta: "Quiero ordenar mis ventas",
    whatsappMessage:
      "Hola Agustín, quiero pedir una demo de CRM Lite para ordenar clientes, oportunidades y seguimiento comercial.",
  },
  {
    icon: Tractor,
    name: "Agro Check",
    slug: "agro-check",
    segment: "Gestión agropecuaria",
    badge: "Para campos, productores y contratistas",
    headline: "Ordená tareas, lotes, insumos y costos del campo en un solo lugar.",
    description:
      "Sistema para organizar campos, lotes, campañas, tareas, insumos, maquinaria, proveedores, costos operativos y reportes básicos de gestión agropecuaria.",
    problem:
      "En muchas operaciones agropecuarias la información queda repartida entre cuadernos, WhatsApp, planillas y conversaciones sueltas. Eso complica saber qué se hizo, cuánto costó y qué falta ejecutar.",
    promise:
      "Tené una vista clara de tareas, insumos, campañas y costos para tomar mejores decisiones sin depender de información dispersa.",
    idealFor: [
      "Productores",
      "Campos",
      "Contratistas",
      "Semillerías",
      "Agroinsumos",
      "Administraciones rurales",
      "Equipos de campo",
    ],
    modules: [
      "Campos y lotes",
      "Campañas",
      "Tareas operativas",
      "Insumos",
      "Maquinaria",
      "Proveedores",
      "Costos por tarea",
      "Reportes por lote o campaña",
    ],
    screens: [
      "Dashboard agropecuario",
      "Listado de lotes",
      "Detalle de lote",
      "Nueva tarea",
      "Reporte de costos",
    ],
    metrics: [
      {
        label: "Lotes activos",
        value: "14",
      },
      {
        label: "Tareas pendientes",
        value: "23",
      },
      {
        label: "Costo campaña",
        value: "$8.4M",
      },
    ],
    cta: "Quiero ordenar mi operación agro",
    whatsappMessage:
      "Hola Agustín, quiero pedir una demo de Agro Check para ordenar campos, lotes, tareas, insumos y costos.",
  },
  {
    icon: MapPinned,
    name: "Urban Lock",
    slug: "urban-lock",
    segment: "Logística, rutas y entregas",
    badge: "Para empresas con entregas o distribución",
    headline: "Ordená pedidos, rutas, choferes y entregas sin perder seguimiento.",
    description:
      "Sistema para organizar pedidos, choferes, rutas, estados de entrega, comprobantes, observaciones y geolocalización opcional.",
    problem:
      "Cuando la logística se maneja por WhatsApp o planillas, cuesta saber qué pedido salió, quién lo lleva, en qué estado está y si fue entregado correctamente.",
    promise:
      "Visualizá pedidos, responsables, estados y entregas para reducir desorden operativo y mejorar el seguimiento diario.",
    idealFor: [
      "Logística",
      "Distribuidoras",
      "Fletes",
      "Última milla",
      "Corralones",
      "Mayoristas",
      "Proveedores industriales",
    ],
    modules: [
      "Pedidos",
      "Choferes",
      "Rutas",
      "Estados de entrega",
      "Comprobantes",
      "Observaciones",
      "Seguimiento por fecha",
      "Geolocalización opcional",
    ],
    screens: [
      "Dashboard logístico",
      "Listado de pedidos",
      "Detalle de entrega",
      "Asignación de ruta",
      "Reporte de entregas",
    ],
    metrics: [
      {
        label: "Pedidos del día",
        value: "58",
      },
      {
        label: "En reparto",
        value: "21",
      },
      {
        label: "Entregados",
        value: "34",
      },
    ],
    cta: "Quiero ordenar mis entregas",
    whatsappMessage:
      "Hola Agustín, quiero pedir una demo de Urban Lock para ordenar pedidos, choferes, rutas y entregas.",
  },
];