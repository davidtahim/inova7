import { useNavigate, useParams, Link } from 'react-router-dom'
import { useActivities } from '../context/ActivityContext'
import StatusBadge from '../components/StatusBadge'
import './ActivityDetail.css'

const TIPO_ICONS = {
  Workshop: '🛠️',
  Hackathon: '💡',
  Palestra: '🎤',
  Projeto: '📌',
  Outro: '📋',
}

export default function ActivityDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { activities, deleteActivity } = useActivities()

  const activity = activities.find((a) => String(a.id) === id)

  if (!activity) {
    return (
      <div className="detail-page">
        <p className="not-found">Atividade não encontrada.</p>
        <Link to="/atividades" className="back-link">← Voltar para lista</Link>
      </div>
    )
  }

  function handleDelete() {
    if (window.confirm(`Deseja excluir a atividade "${activity.titulo}"?`)) {
      deleteActivity(activity.id)
      navigate('/atividades')
    }
  }

  return (
    <div className="detail-page">
      <Link to="/atividades" className="back-link">← Voltar para lista</Link>

      <div className="detail-card">
        <div className="detail-header">
          <span className="detail-tipo-icon">{TIPO_ICONS[activity.tipo] ?? '📋'}</span>
          <div className="detail-title-block">
            <h1 className="detail-titulo">{activity.titulo}</h1>
            <div className="detail-tipo-label">{activity.tipo}</div>
          </div>
          <StatusBadge status={activity.status} />
        </div>

        {activity.descricao && (
          <p className="detail-descricao">{activity.descricao}</p>
        )}

        <dl className="detail-meta">
          <div className="meta-row">
            <dt>Responsável</dt>
            <dd>👤 {activity.responsavel}</dd>
          </div>
          <div className="meta-row">
            <dt>Data</dt>
            <dd>📅 {formatDate(activity.data)}</dd>
          </div>
          <div className="meta-row">
            <dt>Participantes</dt>
            <dd>👥 {activity.participantes ?? 0}</dd>
          </div>
          <div className="meta-row">
            <dt>Status</dt>
            <dd><StatusBadge status={activity.status} /></dd>
          </div>
        </dl>

        <div className="detail-actions">
          <Link to={`/atividades/${activity.id}/editar`} className="btn-edit-detail">✏️ Editar</Link>
          <button className="btn-delete-detail" onClick={handleDelete}>🗑️ Excluir</button>
        </div>
      </div>
    </div>
  )
}

function formatDate(dateStr) {
  if (!dateStr) return '—'
  const [y, m, d] = dateStr.split('-')
  return `${d}/${m}/${y}`
}
