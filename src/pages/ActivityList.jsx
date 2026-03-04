import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useActivities } from '../context/ActivityContext'
import StatusBadge from '../components/StatusBadge'
import './ActivityList.css'

const TIPO_ICONS = {
  Workshop: '🛠️',
  Hackathon: '💡',
  Palestra: '🎤',
  Projeto: '📌',
  Outro: '📋',
}

const TIPOS = ['Todos', 'Workshop', 'Hackathon', 'Palestra', 'Projeto', 'Outro']
const STATUSES = ['Todos', 'Planejada', 'Em andamento', 'Concluída', 'Cancelada']

export default function ActivityList() {
  const { activities, deleteActivity } = useActivities()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [filterTipo, setFilterTipo] = useState('Todos')
  const [filterStatus, setFilterStatus] = useState('Todos')

  const filtered = activities.filter((a) => {
    const matchSearch =
      a.titulo.toLowerCase().includes(search.toLowerCase()) ||
      a.responsavel.toLowerCase().includes(search.toLowerCase())
    const matchTipo = filterTipo === 'Todos' || a.tipo === filterTipo
    const matchStatus = filterStatus === 'Todos' || a.status === filterStatus
    return matchSearch && matchTipo && matchStatus
  })

  function handleDelete(id, titulo) {
    if (window.confirm(`Deseja excluir a atividade "${titulo}"?`)) {
      deleteActivity(id)
    }
  }

  return (
    <div className="activity-list-page">
      <div className="list-header">
        <div>
          <h1>Atividades</h1>
          <p className="list-count">{filtered.length} atividade{filtered.length !== 1 ? 's' : ''} encontrada{filtered.length !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/atividades/nova" className="btn-primary">+ Nova Atividade</Link>
      </div>

      <div className="filters">
        <input
          className="filter-input"
          type="search"
          placeholder="Buscar por título ou responsável..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="filter-select" value={filterTipo} onChange={(e) => setFilterTipo(e.target.value)}>
          {TIPOS.map((t) => <option key={t}>{t}</option>)}
        </select>
        <select className="filter-select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>Nenhuma atividade encontrada.</p>
          <Link to="/atividades/nova" className="btn-primary">Cadastrar primeira atividade</Link>
        </div>
      ) : (
        <div className="activity-cards">
          {filtered.map((a) => (
            <div key={a.id} className="activity-card">
              <div className="card-top">
                <span className="card-tipo-icon">{TIPO_ICONS[a.tipo] ?? '📋'}</span>
                <div className="card-info">
                  <Link to={`/atividades/${a.id}`} className="card-titulo">{a.titulo}</Link>
                  <div className="card-meta">
                    <span>{a.tipo}</span>
                    <span>·</span>
                    <span>{formatDate(a.data)}</span>
                  </div>
                </div>
                <StatusBadge status={a.status} />
              </div>
              <p className="card-descricao">{a.descricao}</p>
              <div className="card-footer">
                <span className="card-responsavel">👤 {a.responsavel}</span>
                <span className="card-participantes">👥 {a.participantes} participante{a.participantes !== 1 ? 's' : ''}</span>
                <div className="card-actions">
                  <button className="btn-edit" onClick={() => navigate(`/atividades/${a.id}/editar`)}>Editar</button>
                  <button className="btn-delete" onClick={() => handleDelete(a.id, a.titulo)}>Excluir</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const [y, m, d] = dateStr.split('-')
  return `${d}/${m}/${y}`
}
