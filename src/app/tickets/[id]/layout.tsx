/**
 * @module app/tickets/[id]/layout
 * @description Layout para la ruta dinámica de detalle de ticket.
 * Exporta generateStaticParams para que Next.js sepa qué IDs
 * pre-renderizar en el export estático (GitHub Pages).
 */

import { mockTickets } from "@/config/mock-data/tickets";

/**
 * Genera los parámetros estáticos para pre-renderizar
 * todas las páginas de detalle de ticket en build time.
 */
export function generateStaticParams() {
  return mockTickets.map((ticket) => ({
    id: ticket.id,
  }));
}

export default function LayoutDetalleTicket({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
