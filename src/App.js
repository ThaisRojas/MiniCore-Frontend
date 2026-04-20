import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Alumnos from './components/Alumnos';
import Calificaciones from './components/Calificaciones';
import Reporte from './components/Reporte';

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        {/* Menú lateral */}
        <div style={{ width: '200px', backgroundColor: '#2c3e50', padding: '20px', color: 'white' }}>
          <h2>Mini Core</h2>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            <li style={{ marginBottom: '15px' }}><Link to="/" style={{ color: 'white', textDecoration: 'none' }}>👨‍🎓 Alumnos</Link></li>
            <li style={{ marginBottom: '15px' }}><Link to="/notas" style={{ color: 'white', textDecoration: 'none' }}>📝 Calificaciones</Link></li>
            <li style={{ marginBottom: '15px' }}><Link to="/reporte" style={{ color: 'white', textDecoration: 'none' }}>📊 Reporte</Link></li>
          </ul>
        </div>

        {/* Contenido principal */}
        <div style={{ flex: 1, backgroundColor: '#ecf0f1' }}>
          <Routes>
            <Route path="/" element={<Alumnos />} />
            <Route path="/notas" element={<Calificaciones />} />
            <Route path="/reporte" element={<Reporte />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;