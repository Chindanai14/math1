import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.tsx'
//import TodoApp from './components/TodoList.tsx'
import CourseComponent from './components/Course.tsx'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
     <CourseComponent />
  </StrictMode>,
)
