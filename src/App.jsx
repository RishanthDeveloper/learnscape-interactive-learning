import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import NotFound from './pages/NotFound'

const Home = lazy(() => import('./pages/Home'))
const Explore = lazy(() => import('./pages/Explore'))
const LearningPaths = lazy(() => import('./pages/LearningPaths'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const CourseDetails = lazy(() => import('./pages/CourseDetails'))
const Profile = lazy(() => import('./pages/Profile'))
const About = lazy(() => import('./pages/About'))
const Settings = lazy(() => import('./pages/Settings'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="explore" element={<Explore />} />
        <Route path="paths" element={<LearningPaths />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="course/:slug" element={<CourseDetails />} />
        <Route path="profile" element={<Profile />} />
        <Route path="about" element={<About />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
