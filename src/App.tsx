import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { ErrorBoundary } from '@/components/ErrorBoundary'
import ScrollToTop from '@/components/ScrollToTop'
import V2Layout from '@/components/v2/V2Layout'
import { Toaster } from '@/components/ui/toaster'
import { NotFoundPage } from '@/pages/NotFoundPage'
import Payment from '@/pages/Payment'
import ServiceAgreement from '@/pages/ServiceAgreement'
import V2About from '@/pages/v2/V2About'
import V2Contact from '@/pages/v2/V2Contact'
import V2Food from '@/pages/v2/V2Food'
import V2Home from '@/pages/v2/V2Home'
import V2Media from '@/pages/v2/V2Media'
import V2Events from '@/pages/v2/V2Events'
import SiteLayout from '@/components/site/SiteLayout'
import ClassicHome from '@/pages/Home'
import ClassicAbout from '@/pages/About'
import Services from '@/pages/Services'
import FoodGallery from '@/pages/FoodGallery'
import ClassicMedia from '@/pages/Media'
import ClassicContact from '@/pages/Contact'
import Recipes from '@/pages/Recipes'
import Blog from '@/pages/Blog'
import BlogPost from '@/pages/BlogPost'
import Dashboard from '@/pages/Dashboard'

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="login" element={<Dashboard />} />
          <Route path="dashboard/*" element={<Dashboard />} />
          <Route element={<V2Layout />}>
            <Route index element={<V2Home />} />
            <Route path="about" element={<V2About />} />
            <Route path="food" element={<V2Food />} />
            <Route path="media" element={<V2Media />} />
            <Route path="events" element={<V2Events />} />
            <Route path="contact" element={<V2Contact />} />
            <Route path="payment" element={<Payment />} />
            <Route path="service-agreement" element={<ServiceAgreement />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          {/* Legacy (v1) site — preview / hidden pages; not linked from v2 nav */}
          <Route element={<SiteLayout />}>
            <Route path="classic" element={<ClassicHome />} />
            <Route path="services" element={<Services />} />
            <Route path="gallery" element={<FoodGallery />} />
            <Route path="recipes" element={<Recipes />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<BlogPost />} />
            <Route path="classic/about" element={<ClassicAbout />} />
            <Route path="classic/media" element={<ClassicMedia />} />
            <Route path="classic/contact" element={<ClassicContact />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster />
    </ErrorBoundary>
  )
}

export default App
