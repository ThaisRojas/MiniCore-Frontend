import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Calificaciones() {
    const [alumnos, setAlumnos] = useState([]);
    const [idBannerSeleccionado, setIdBannerSeleccionado] = useState('');
    const [nota, setNota] = useState('');
    const [progreso, setProgreso] = useState('1');

    useEffect(() => {
        axios.get('https://localhost:7157/api/Alumnos').then(res => setAlumnos(res.data));
    }, []);

    const handleAgregarNota = async (e) => {
        e.preventDefault();
        try {
            await axios.post('https://localhost:7157/api/Nota', {
                notaValor: parseFloat(nota),
                progreso: parseInt(progreso),
                idBanner: idBannerSeleccionado
            });
            alert('Nota registrada');
            setNota('');
        } catch (error) {
            alert('Error al registrar la nota');
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Ingreso de Calificaciones</h2>
            <form onSubmit={handleAgregarNota}>
                <select value={idBannerSeleccionado} onChange={(e) => setIdBannerSeleccionado(e.target.value)} required style={{ marginRight: '10px' }}>
                    <option value="">Seleccione un alumno</option>
                    {alumnos.map(a => <option key={a.id} value={a.idBanner}>{a.name}</option>)}
                </select>
                
                <select value={progreso} onChange={(e) => setProgreso(e.target.value)} style={{ marginRight: '10px' }}>
                    <option value="1">Progreso 1 (25%)</option>
                    <option value="2">Progreso 2 (35%)</option>
                    <option value="3">Progreso 3 (40%)</option>
                </select>

                <input type="number" step="0.01" min="0" max="10" placeholder="Nota (0-10)" value={nota} onChange={(e) => setNota(e.target.value)} required style={{ marginRight: '10px' }} />
                <button type="submit">Guardar Nota</button>
            </form>
        </div>
    );
}