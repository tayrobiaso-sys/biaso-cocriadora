import { Navigate, Route, Routes } from 'react-router-dom'
import CocriadoraBiasoPage from '../pages/cocriadora-biaso'
import ObrigadoCocriadoraPage from '../pages/obrigado-cocriadora'
import NotFoundPage from '../pages/not-found'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/cocriadora-biaso" replace />} />
      <Route path="/cocriadora-biaso" element={<CocriadoraBiasoPage />} />
      <Route path="/obrigado-cocriadora" element={<ObrigadoCocriadoraPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}