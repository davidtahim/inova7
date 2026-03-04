import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ActivityProvider } from './context/ActivityContext'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import ActivityList from './pages/ActivityList'
import ActivityForm from './pages/ActivityForm'
import ActivityDetail from './pages/ActivityDetail'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <ActivityProvider>
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/atividades" element={<ActivityList />} />
            <Route path="/atividades/nova" element={<ActivityForm />} />
            <Route path="/atividades/:id" element={<ActivityDetail />} />
            <Route path="/atividades/:id/editar" element={<ActivityForm />} />
          </Routes>
        </main>
      </ActivityProvider>
    </BrowserRouter>
  )
}

export default App
