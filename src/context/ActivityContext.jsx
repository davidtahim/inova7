import { createContext, useContext, useReducer, useEffect } from 'react'

const STORAGE_KEY = 'inova7_activities'

const initialActivities = [
  {
    id: 1,
    titulo: 'Workshop de Inteligência Artificial',
    descricao: 'Introdução aos conceitos de IA e Machine Learning com aplicações práticas.',
    tipo: 'Workshop',
    status: 'Concluída',
    responsavel: 'Prof. Ana Lima',
    data: '2025-02-15',
    participantes: 32,
  },
  {
    id: 2,
    titulo: 'Hackathon Inova7 2025',
    descricao: 'Maratona de inovação com foco em soluções para saúde digital.',
    tipo: 'Hackathon',
    status: 'Em andamento',
    responsavel: 'Prof. Carlos Mendes',
    data: '2025-03-10',
    participantes: 80,
  },
  {
    id: 3,
    titulo: 'Palestra: Startups e Empreendedorismo',
    descricao: 'Boas práticas para criação e gestão de startups no ecossistema nordestino.',
    tipo: 'Palestra',
    status: 'Planejada',
    responsavel: 'Prof. João Ferreira',
    data: '2025-04-05',
    participantes: 50,
  },
]

function loadActivities() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : initialActivities
  } catch {
    return initialActivities
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [...state, { ...action.payload, id: Date.now() }]
    case 'UPDATE':
      return state.map((a) => (a.id === action.payload.id ? action.payload : a))
    case 'DELETE':
      return state.filter((a) => a.id !== action.id)
    default:
      return state
  }
}

const ActivityContext = createContext(null)

export function ActivityProvider({ children }) {
  const [activities, dispatch] = useReducer(reducer, null, loadActivities)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(activities))
  }, [activities])

  const addActivity = (activity) => dispatch({ type: 'ADD', payload: activity })
  const updateActivity = (activity) => dispatch({ type: 'UPDATE', payload: activity })
  const deleteActivity = (id) => dispatch({ type: 'DELETE', id })

  return (
    <ActivityContext.Provider value={{ activities, addActivity, updateActivity, deleteActivity }}>
      {children}
    </ActivityContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useActivities() {
  const ctx = useContext(ActivityContext)
  if (!ctx) throw new Error('useActivities deve ser usado dentro de ActivityProvider')
  return ctx
}
