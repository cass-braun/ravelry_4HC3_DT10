import { createBrowserRouter, RouterProvider } from 'react-router'
import { AppLayout } from './components/templates/AppLayout'
import { Home } from './pages/Home'
import { SearchResult } from './pages/SearchResult'
import { Pattern } from './pages/Pattern'
import { Community } from './pages/Community'
import { Projects } from './pages/Projects'
import { Profile } from './pages/Profile'
import { Login } from './pages/Login'
import { Creator } from './pages/Creator'

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/search', element: <SearchResult /> },
      { path: '/pattern/:id', element: <Pattern /> },
      { path: '/community', element: <Community /> },
      { path: '/projects', element: <Projects /> },
      { path: '/profile', element: <Profile /> },
      { path: '/login', element: <Login /> },
      { path: '/creator', element: <Creator /> },
    ],
  },
])

export function App() {
  return <RouterProvider router={router} />
}
