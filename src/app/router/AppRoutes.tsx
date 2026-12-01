import { Link, Route, Routes } from 'react-router'
import { ChatPage } from '../../modules/chat/presentation/ChatPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route index element={<ChatPage />} />
      <Route path="conversations/:conversationId" element={<ChatPage />} />
      <Route
        path="*"
        element={
          <main>
            <h1>Pagina non trovata</h1>
            <Link to="/">Vai alle conversazioni</Link>
          </main>
        }
      />
    </Routes>
  )
}
