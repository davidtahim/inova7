import './StatusBadge.css'

const STATUS_CLASSES = {
  'Concluída': 'badge-done',
  'Em andamento': 'badge-ongoing',
  'Planejada': 'badge-planned',
  'Cancelada': 'badge-cancelled',
}

export default function StatusBadge({ status }) {
  const cls = STATUS_CLASSES[status] ?? 'badge-default'
  return <span className={`status-badge ${cls}`}>{status}</span>
}
