import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useActivities } from '../context/ActivityContext'
import './ActivityForm.css'

const TIPOS = ['Workshop', 'Hackathon', 'Palestra', 'Projeto', 'Outro']
const STATUSES = ['Planejada', 'Em andamento', 'Concluída', 'Cancelada']

const EMPTY_FORM = {
  titulo: '',
  descricao: '',
  tipo: 'Workshop',
  status: 'Planejada',
  responsavel: '',
  data: '',
  participantes: '',
}

export default function ActivityForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { activities, addActivity, updateActivity } = useActivities()

  const isEdit = Boolean(id)
  const existing = isEdit ? activities.find((a) => String(a.id) === id) : null

  const [form, setForm] = useState(
    existing
      ? { ...existing, participantes: String(existing.participantes ?? '') }
      : EMPTY_FORM
  )
  const [errors, setErrors] = useState({})

  function validate() {
    const errs = {}
    if (!form.titulo.trim()) errs.titulo = 'Título é obrigatório'
    if (!form.responsavel.trim()) errs.responsavel = 'Responsável é obrigatório'
    if (!form.data) errs.data = 'Data é obrigatória'
    if (form.participantes !== '' && (isNaN(Number(form.participantes)) || Number(form.participantes) < 0)) {
      errs.participantes = 'Número de participantes deve ser um valor positivo'
    }
    return errs
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    const payload = { ...form, participantes: form.participantes === '' ? 0 : Number(form.participantes) }
    if (isEdit) {
      updateActivity({ ...payload, id: existing.id })
    } else {
      addActivity(payload)
    }
    navigate('/atividades')
  }

  return (
    <div className="form-page">
      <h1 className="form-heading">{isEdit ? 'Editar Atividade' : 'Nova Atividade'}</h1>

      <form className="activity-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="titulo">Título *</label>
          <input
            id="titulo"
            name="titulo"
            type="text"
            value={form.titulo}
            onChange={handleChange}
            className={errors.titulo ? 'input-error' : ''}
            placeholder="Ex: Workshop de IA"
          />
          {errors.titulo && <span className="error-msg">{errors.titulo}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="descricao">Descrição</label>
          <textarea
            id="descricao"
            name="descricao"
            rows={3}
            value={form.descricao}
            onChange={handleChange}
            placeholder="Descreva brevemente a atividade..."
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="tipo">Tipo</label>
            <select id="tipo" name="tipo" value={form.tipo} onChange={handleChange}>
              {TIPOS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select id="status" name="status" value={form.status} onChange={handleChange}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="responsavel">Responsável *</label>
            <input
              id="responsavel"
              name="responsavel"
              type="text"
              value={form.responsavel}
              onChange={handleChange}
              className={errors.responsavel ? 'input-error' : ''}
              placeholder="Ex: Prof. Ana Lima"
            />
            {errors.responsavel && <span className="error-msg">{errors.responsavel}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="data">Data *</label>
            <input
              id="data"
              name="data"
              type="date"
              value={form.data}
              onChange={handleChange}
              className={errors.data ? 'input-error' : ''}
            />
            {errors.data && <span className="error-msg">{errors.data}</span>}
          </div>
        </div>

        <div className="form-group form-group-sm">
          <label htmlFor="participantes">Número de Participantes</label>
          <input
            id="participantes"
            name="participantes"
            type="number"
            min="0"
            value={form.participantes}
            onChange={handleChange}
            className={errors.participantes ? 'input-error' : ''}
            placeholder="0"
          />
          {errors.participantes && <span className="error-msg">{errors.participantes}</span>}
        </div>

        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={() => navigate(-1)}>Cancelar</button>
          <button type="submit" className="btn-submit">{isEdit ? 'Salvar Alterações' : 'Cadastrar Atividade'}</button>
        </div>
      </form>
    </div>
  )
}
