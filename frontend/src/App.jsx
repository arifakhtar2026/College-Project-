import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import DestinationDetailPage from './pages/DestinationDetailPage';
import BookingPage from './pages/BookingPage';
import { LoginPage, RegisterPage } from './pages/AuthPage';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import GuideDashboard from './pages/GuideDashboard';
import GuidesPage from './pages/GuidesPage';
import EventsPage from './pages/EventsPage';
import MapPage from './pages/MapPage';
import GuideRegisterPage from './pages/GuideRegisterPage';

function Layout({ children }) {
  const location = useLocation();
  const noFooterPaths = ['/login', '/register'];
  const showFooter = !noFooterPaths.includes(location.pathname);

  return (
    <>
      <Navbar />
      <main>{children}</main>
      {showFooter && <Footer />}
    </>
  );
}

function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/destinations/:id" element={<DestinationDetailPage />} />
        <Route path="/booking/:id" element={<BookingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/guide-dashboard" element={<GuideDashboard />} />
        <Route path="/guides" element={<GuidesPage />} />
        <Route path="/guide-register" element={<GuideRegisterPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/experiences" element={<ExplorePage />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center pt-20">
            <div className="text-center">
              <p className="text-6xl mb-4">🌿</p>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Page Not Found</h1>
              <p className="text-gray-500 mb-6">This trail doesn't exist. Let's get you back on track.</p>
              <a href="/" className="btn-primary inline-flex">Return Home</a>
            </div>
          </div>
        } />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: { fontFamily: 'DM Sans, sans-serif', fontSize: '14px' },
            success: { iconTheme: { primary: '#4a8a5d', secondary: 'white' } },
          }}
        />
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
