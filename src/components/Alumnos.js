import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Alumnos() {
    const [alumnos, setAlumnos] = useState([]);
    const [nombre, setNombre] = useState('');
    const [idBanner, setIdBanner] = useState('');

    const fetchAlumnos = async () => {
        const response = await axios.get('https://localhost:7157/api/Alumnos');
        setAlumnos(response.data);
    };

    useEffect(() => { fetchAlumnos(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('https://localhost:7157/api/Alumnos', { name: nombre, idBanner: idBanner });
            alert('Alumno agregado con éxito');
            fetchAlumnos();
            setNombre(''); setIdBanner('');
        } catch (error) {
            alert('Error al agregar alumno. Quizás el ID Banner ya existe.');
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Gestión de Alumnos</h2>
            <form onSubmit={handleSubmit}>
                <input placeholder="Nombre del Alumno" value={nombre} onChange={(e) => setNombre(e.target.value)} required style={{ marginRight: '10px' }} />
                <input placeholder="ID Banner" value={idBanner} onChange={(e) => setIdBanner(e.target.value)} required style={{ marginRight: '10px' }} />
                <button type="submit">Agregar Alumno</button>
            </form>
            
            <h3>Lista de Alumnos</h3>
            <ul>
                {alumnos.map(a => <li key={a.id}>{a.name} - {a.idBanner}</li>)}
            </ul>
        </div>
    );
}