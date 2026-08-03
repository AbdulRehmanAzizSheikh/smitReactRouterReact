import './App.css'
import { createBrowserRouter, } from 'react-router-dom'
import { RouterProvider } from 'react-router-dom'
import Login from './auth/Login'

function App() {
  const router = createBrowserRouter([
    { path: "/", element: <Login /> },
  ])
  return (
    <RouterProvider router={router} />
  )
}

export default App