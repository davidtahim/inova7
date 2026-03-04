import { Link } from 'react-router-dom'
import { useActivities } from '../context/ActivityContext'
import StatusBadge from './StatusBadge'
import './Dashboard.css'

const TIPO_ICONS = {
  Workshop: '🛠️',
  Hackathon: '💡',
  Palestra: '🎤',
  Projeto: '📌',
  Outro: '📋',
}

export default function Dashboard() {
  const { activities } = useActivities()

  const total = activities.length
  const concluidas = activities.filter((a) => a.status === 'Concluída').length
  const emAndamento = activities.filter((a) => a.status === 'Em andamento').length
  const planejadas = activities.filter((a) => a.status === 'Planejada').length
  const totalParticipantes = activities.reduce((sum, a) => sum + (Number(a.participantes) || 0), 0)

  const recentes = [...activities]
    .sort((a, b) => new Date(b.data) - new Date(a.data))
    .slice(0, 5)

  return (
    <div className="dashboard">
      <h1 className="dashboard-heading">Dashboard</h1>
      <p className="dashboard-subtitle">Acompanhamento das atividades do Hub de Inovação</p>

      <div className="stats-grid">
        <div className="stat-card stat-total">
          <span className="stat-icon">📊</span>
          <div>
            <div className="stat-value">{total}</div>
            <div className="stat-label">Total de Atividades</div>
          </div>
        </div>
        <div className="stat-card stat-done">
          <span className="stat-icon">✅</span>
          <div>
            <div className="stat-value">{concluidas}</div>
            <div className="stat-label">Concluídas</div>
          </div>
        </div>
        <div className="stat-card stat-ongoing">
          <span className="stat-icon">⏳</span>
          <div>
            <div className="stat-value">{emAndamento}</div>
            <div className="stat-label">Em Andamento</div>
          </div>
        </div>
        <div className="stat-card stat-planned">
          <span className="stat-icon">📅</span>
          <div>
            <div className="stat-value">{planejadas}</div>
            <div className="stat-label">Planejadas</div>
          </div>
        </div>
        <div className="stat-card stat-participants">
          <span className="stat-icon">👥</span>
          <div>
            <div className="stat-value">{totalParticipantes}</div>
            <div className="stat-label">Participantes</div>
          </div>
        </div>
      </div>

      <div className="recent-section">
        <div className="recent-header">
          <h2>Atividades Recentes</h2>
          <Link to="/atividades" className="ver-todas">Ver todas →</Link>
        </div>
        {recentes.length === 0 ? (
          <p className="empty-msg">Nenhuma atividade cadastrada ainda.</p>
        ) : (
          <ul className="recent-list">
            {recentes.map((a) => (
              <li key={a.id} className="recent-item">
                <span className="recent-tipo-icon">{TIPO_ICONS[a.tipo] ?? '📋'}</span>
                <div className="recent-info">
                  <Link to={`/atividades/${a.id}`} className="recent-titulo">{a.titulo}</Link>
                  <span className="recent-meta">{a.tipo} · {a.responsavel} · {formatDate(a.data)}</span>
                </div>
                <StatusBadge status={a.status} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const [y, m, d] = dateStr.split('-')
  return `${d}/${m}/${y}`
}
