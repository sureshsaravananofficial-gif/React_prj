import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Course from './components/Course'
import Home from './components/Home'
import heroImg from './assets/hero.png'
import NotFound from './components/Not_found'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([

{
  path: "/",
  element: <Home title="Welcome to the Course App" description="Explore our courses and enhance your skills!"  />,
  errorElement: <NotFound />

},
{
  path: "/Courses",
  element: <Course title="React Basics" description="Learn the fundamentals of React, including components, state, and props." image={heroImg}/>,
  errorElement: <NotFound />
}

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
