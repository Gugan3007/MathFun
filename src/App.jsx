import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Games from './pages/Games';
import CountingGame from './pages/games/CountingGame';
import AdditionGame from './pages/games/AdditionGame';
import ShapesGame from './pages/games/ShapesGame';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/games" element={<Games />} />
            <Route path="/games/counting" element={<CountingGame />} />
            <Route path="/games/addition" element={<AdditionGame />} />
            <Route path="/games/shapes" element={<ShapesGame />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
