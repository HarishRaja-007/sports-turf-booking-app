import { SearchX } from 'lucide-react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { EmptyState } from './components/EmptyState.jsx';
import { Navbar } from './components/Navbar.jsx';
import { BookingPage } from './pages/BookingPage.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { MyBookingsPage } from './pages/MyBookingsPage.jsx';

/**
 * Application root configuring client-side routing and shared layout shell.
 */
function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/book/:courtId" element={<BookingPage />} />
            <Route path="/my-bookings" element={<MyBookingsPage />} />
            <Route
              path="*"
              element={
                <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
                  <EmptyState
                    icon={SearchX}
                    title="Page not found"
                    subtitle="The page you requested does not exist."
                    actionLabel="Back to Browse Courts"
                    actionTo="/"
                  />
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
