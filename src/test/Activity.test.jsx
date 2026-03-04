import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { ActivityProvider } from '../context/ActivityContext'
import ActivityList from '../pages/ActivityList'
import ActivityForm from '../pages/ActivityForm'

function renderWithProviders(ui, { initialEntries = ['/atividades'] } = {}) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <ActivityProvider>{ui}</ActivityProvider>
    </MemoryRouter>
  )
}

describe('ActivityList', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renderiza título "Atividades"', () => {
    renderWithProviders(<ActivityList />)
    expect(screen.getByRole('heading', { name: 'Atividades' })).toBeInTheDocument()
  })

  it('exibe atividades com dados iniciais', () => {
    renderWithProviders(<ActivityList />)
    expect(screen.getByText('Workshop de Inteligência Artificial')).toBeInTheDocument()
    expect(screen.getByText('Hackathon Inova7 2025')).toBeInTheDocument()
  })

  it('filtra atividades por texto de busca', () => {
    renderWithProviders(<ActivityList />)
    const input = screen.getByPlaceholderText(/Buscar/i)
    fireEvent.change(input, { target: { value: 'Hackathon' } })
    expect(screen.getByText('Hackathon Inova7 2025')).toBeInTheDocument()
    expect(screen.queryByText('Workshop de Inteligência Artificial')).not.toBeInTheDocument()
  })

  it('filtra atividades por tipo', () => {
    renderWithProviders(<ActivityList />)
    const select = screen.getAllByRole('combobox')[0]
    fireEvent.change(select, { target: { value: 'Workshop' } })
    expect(screen.getByText('Workshop de Inteligência Artificial')).toBeInTheDocument()
    expect(screen.queryByText('Hackathon Inova7 2025')).not.toBeInTheDocument()
  })

  it('exibe botão "Nova Atividade"', () => {
    renderWithProviders(<ActivityList />)
    expect(screen.getByRole('link', { name: /Nova Atividade/i })).toBeInTheDocument()
  })
})

describe('ActivityForm - criação', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renderiza o formulário com campos obrigatórios', () => {
    render(
      <MemoryRouter initialEntries={['/atividades/nova']}>
        <ActivityProvider>
          <Routes>
            <Route path="/atividades/nova" element={<ActivityForm />} />
          </Routes>
        </ActivityProvider>
      </MemoryRouter>
    )
    expect(screen.getByLabelText(/Título/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Responsável/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Data/i)).toBeInTheDocument()
  })

  it('exibe erros de validação ao submeter vazio', () => {
    render(
      <MemoryRouter initialEntries={['/atividades/nova']}>
        <ActivityProvider>
          <Routes>
            <Route path="/atividades/nova" element={<ActivityForm />} />
          </Routes>
        </ActivityProvider>
      </MemoryRouter>
    )
    fireEvent.click(screen.getByRole('button', { name: /Cadastrar/i }))
    expect(screen.getByText(/Título é obrigatório/i)).toBeInTheDocument()
    expect(screen.getByText(/Responsável é obrigatório/i)).toBeInTheDocument()
  })
})
