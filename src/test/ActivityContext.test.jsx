import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { ActivityProvider, useActivities } from '../context/ActivityContext'

function wrapper({ children }) {
  return <ActivityProvider>{children}</ActivityProvider>
}

describe('ActivityContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('fornece lista de atividades inicial', () => {
    const { result } = renderHook(() => useActivities(), { wrapper })
    expect(result.current.activities.length).toBeGreaterThan(0)
  })

  it('adiciona uma nova atividade', () => {
    const { result } = renderHook(() => useActivities(), { wrapper })
    const before = result.current.activities.length

    act(() => {
      result.current.addActivity({
        titulo: 'Nova Atividade Teste',
        descricao: 'Descrição teste',
        tipo: 'Outro',
        status: 'Planejada',
        responsavel: 'Fulano',
        data: '2025-06-01',
        participantes: 10,
      })
    })

    expect(result.current.activities.length).toBe(before + 1)
    expect(result.current.activities.at(-1).titulo).toBe('Nova Atividade Teste')
  })

  it('exclui uma atividade', () => {
    const { result } = renderHook(() => useActivities(), { wrapper })
    const idToDelete = result.current.activities[0].id

    act(() => {
      result.current.deleteActivity(idToDelete)
    })

    expect(result.current.activities.find((a) => a.id === idToDelete)).toBeUndefined()
  })

  it('atualiza uma atividade existente', () => {
    const { result } = renderHook(() => useActivities(), { wrapper })
    const first = result.current.activities[0]

    act(() => {
      result.current.updateActivity({ ...first, titulo: 'Título Atualizado' })
    })

    expect(result.current.activities.find((a) => a.id === first.id).titulo).toBe('Título Atualizado')
  })

  it('lança erro quando usado fora do provider', () => {
    expect(() => renderHook(() => useActivities())).toThrow()
  })
})
