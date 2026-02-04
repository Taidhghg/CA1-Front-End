import './styles/App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import components
import Navbar from './components/Navbar';

// Import pages
import Home from './pages/Home';
import SingleCountry from './pages/SingleCountry';

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />

        {/* 🔎 Single country route */}
        <Route path="/country/:name" element={<SingleCountry />} />
      </Routes>
    </Router>
  );
}