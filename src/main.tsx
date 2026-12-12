import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { PillarPage } from './components/PillarPage.tsx'
import { CmsPage } from './components/CmsPage.tsx'
import { FlowPage } from './components/FlowPage.tsx'
import { BlogIndexPage, BlogPostPage } from './components/BlogPages.tsx'
import { NotFound } from './components/NotFound.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/pilares/:slug" element={<PillarPage />} />
        <Route path="/cms" element={<CmsPage />} />
        <Route path="/flow" element={<FlowPage />} />
        <Route path="/blog" element={<BlogIndexPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
