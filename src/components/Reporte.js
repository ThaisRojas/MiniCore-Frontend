import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Reporte() {
    const [alumnos, setAlumnos] = useState([]);
    const [idBannerSeleccionado, setIdBannerSeleccionado] = useState('');
    const [reporte, setReporte] = useState(null);

    useEffect(() => {
        axios.get('https://localhost:7157/api/Alumnos').then(res => setAlumnos(res.data));
    }, []);

    const generarReporte = async () => {
        if (!idBannerSeleccionado) return;
        try {
            const res = await axios.get(`https://localhost:7157/api/Reporte/calificacionesFinales/${idBannerSeleccionado}`);
            setReporte(res.data);
        } catch (error) {
            alert('Error al obtener el reporte. Asegúrese de que el alumno tenga notas.');
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Reporte de Calificaciones Finales</h2>
            <select value={idBannerSeleccionado} onChange={(e) => setIdBannerSeleccionado(e.target.value)} style={{ marginRight: '10px' }}>
                <option value="">Seleccione un alumno</option>
                {alumnos.map(a => <option key={a.id} value={a.idBanner}>{a.name}</option>)}
            </select>
            <button onClick={generarReporte}>Ver Reporte</button>

            {reporte && (
                <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '15px', borderRadius: '5px' }}>
                    <h3>Alumno: {reporte.nombre}</h3>
                    <p><strong>Nota Progreso 1 (25%):</strong> {reporte.progreso1}</p>
                    <p><strong>Nota Progreso 2 (35%):</strong> {reporte.progreso2}</p>
                    <hr />
                    {reporte.notaNecesariaP3 > 0 ? (
                        <h4 style={{ color: 'red' }}>
                            Para llegar al 6.0 final, necesita sacar al menos: {reporte.notaNecesariaP3} en el Progreso 3.
                        </h4>
                    ) : (
                        <h4 style={{ color: 'green' }}>¡El estudiante ya tiene los puntos necesarios para aprobar!</h4>
                    )}
                </div>
            )}
        </div>
    );
}