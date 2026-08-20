import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { getCurrentUser } from './utils/auth';
import {
  Navbar,
  Homepage,
  Exchanges,
  Cryptocurrencies,
  CryptoDetails,
  News,
} from './components';
import './App.css';

function ProtectedRoute({ children }) {
  const user = getCurrentUser();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

const Footer = () => (
  <footer
    className="footer text-center text-white py-3"
    style={{ backgroundColor: '#001529' }}
  >
    <h5 className="mb-3">
      Cryptoverse <br />
      All rights reserved
    </h5>
    <div className="d-flex justify-content-center gap-3">
      <Link to="/" className="text-white text-decoration-none">Home</Link>
      <Link to="/exchanges" className="text-white text-decoration-none">Exchanges</Link>
      <Link to="/news" className="text-white text-decoration-none">News</Link>
    </div>
  </footer>
);

function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  if (isAuthPage) {
    return (
      <div className="auth-layout">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
        <Footer />
      </div>
    );
  }

  return (
    <div className="app">
      <div className="navbar">
        <Navbar />
      </div>

      <div className="main">
        <Container fluid>
          <div className="routes">
            <Routes>
              <Route path="/" element={<ProtectedRoute><Homepage /></ProtectedRoute>} />
              <Route path="/exchanges" element={<ProtectedRoute><Exchanges /></ProtectedRoute>} />
              <Route path="/cryptocurrencies" element={<ProtectedRoute><Cryptocurrencies /></ProtectedRoute>} />
              <Route path="/crypto/:uuid" element={<ProtectedRoute><CryptoDetails /></ProtectedRoute>} />
              <Route path="/news" element={<ProtectedRoute><News /></ProtectedRoute>} />
            </Routes>
          </div>
        </Container>

        <Footer />
      </div>
    </div>
  );
}

export default App;