/**
 * Aviso de Navidad y Año Nuevo 2026/2027.
 * Las páginas que lo muestran se revalidan para retirarlo pasada la fecha.
 */
const FIN_AVISO = Date.parse('2027-01-03T00:00:00-03:00');

export default function AvisoHorarioFestivo() {
  if (Date.now() >= FIN_AVISO) return null;

  return (
    <aside aria-label="Horario especial de fiestas" className="mt-6 max-w-2xl rounded-2xl border border-[#FDB92B]/70 bg-[#FDB92B]/10 px-5 py-4 text-[15px] leading-relaxed text-white">
      <p>
        <strong className="text-[#FDB92B]">Horario especial:</strong> 24 y 31 de diciembre, 08:30 a 13:00. Cerrado el 25 y 26 de diciembre y el 1 y 2 de enero.
      </p>
    </aside>
  );
}
