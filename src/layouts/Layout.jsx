import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollToTop from '../components/ScrollToTop'
import { Link } from 'react-router-dom'
import { profile } from '../data/site'

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <div className="page-shell">
        <Outlet />
      </div>
      <Footer />
      <div className="mobile-cta">
        <Link to="/contact" className="btn btn--primary">Start a Project</Link>
        <a href={profile.social.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--outline">
          WhatsApp
        </a>
      </div>
    </>
  )
}
