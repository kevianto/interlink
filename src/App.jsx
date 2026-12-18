import Home from './pages/Home.jsx'
import Marketplace from './pages/Marketplace.jsx'
import Dashboard from './pages/Admin.jsx'

const routes = {
  '/': Home,
  '/activate': Marketplace,
  '/mjuajimkuu': Dashboard,
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const Page = routes[path] || Home
  return <Page />
}
