import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Analytics } from '@vercel/analytics/react'
import { LazyMotion, MotionConfig } from 'framer-motion'

const loadMotionFeatures = () => import('./motionFeatures.js').then((mod) => mod.default)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </LazyMotion>
    <Analytics />
  </StrictMode>,
)
