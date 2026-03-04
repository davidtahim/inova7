import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ActivityProvider } from '../context/ActivityContext'
import Dashboard from '../components/Dashboard'

function renderWithProviders(ui, { initialEntries = ['/'] } = {}) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <ActivityProvider>{ui}</ActivityProvider>
    </MemoryRouter>
  )
}

describe('Dashboard', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renderiza o título do dashboard', () => {
    renderWithProviders(<Dashboard />)
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
  })

  it('exibe subtítulo correto', () => {
    renderWithProviders(<Dashboard />)
    expect(screen.getByText(/Acompanhamento das atividades/i)).toBeInTheDocument()
  })

  it('exibe cards de estatísticas', () => {
    renderWithProviders(<Dashboard />)
    expect(screen.getByText('Total de Atividades')).toBeInTheDocument()
    expect(screen.getByText('Concluídas')).toBeInTheDocument()
    expect(screen.getByText('Em Andamento')).toBeInTheDocument()
    expect(screen.getByText('Planejadas')).toBeInTheDocument()
    expect(screen.getByText('Participantes')).toBeInTheDocument()
  })

  it('exibe link "Ver todas"', () => {
    renderWithProviders(<Dashboard />)
    expect(screen.getByText(/Ver todas/i)).toBeInTheDocument()
  })

  it('exibe atividades recentes com dados iniciais', () => {
    renderWithProviders(<Dashboard />)
    expect(screen.getByText('Workshop de Inteligência Artificial')).toBeInTheDocument()
  })
})
