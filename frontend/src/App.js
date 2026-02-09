import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './Login';

const API_URL = '/api/appointments';

function App() {
  const [user, setUser] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({
    patientName: '',
    doctorName: '',
    dateTime: '',
    reason: '',
    status: 'pending'
  });

  useEffect(() => {
    // Verificar si hay un usuario logueado
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchAppointments();
    }
  }, [user]);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await fetch(API_URL, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!response.ok) {
        if (response.status === 401) {
          handleLogout();
          throw new Error('Sesión expirada');
        }
        throw new Error('Error al cargar las citas');
      }
      const data = await response.json();
      setAppointments(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const url = editingId ? `${API_URL}/${editingId}` : API_URL;
      const method = editingId ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        if (response.status === 401) {
          handleLogout();
          throw new Error('Sesión expirada');
        }
        throw new Error('Error al guardar la cita');
      }
      
      await fetchAppointments();
      resetForm();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (appointment) => {
    setEditingId(appointment.id);
    setFormData({
      patientName: appointment.patientName,
      doctorName: appointment.doctorName,
      dateTime: appointment.dateTime.slice(0, 16),
      reason: appointment.reason || '',
      status: appointment.status
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar esta cita?')) return;
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/${id}`, { 
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!response.ok) {
        if (response.status === 401) {
          handleLogout();
          throw new Error('Sesión expirada');
        }
        throw new Error('Error al eliminar la cita');
      }
      await fetchAppointments();
    } catch (err) {
      setError(err.message);
    }
  };

  const resetForm = () => {
    setFormData({
      patientName: '',
      doctorName: '',
      dateTime: '',
      reason: '',
      status: 'pending'
    });
    setEditingId(null);
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setAppointments([]);
  };

  // Si no hay usuario, mostrar login
  if (!user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="container">
      <div className="header-bar">
        <h1>📋 Gestión de Citas Médicas</h1>
        <div className="user-info">
          <span>👤 {user.username} ({user.role})</span>
          <button onClick={handleLogout} className="btn-logout">
            Cerrar Sesión
          </button>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="form-container">
        <h2>{editingId ? 'Editar Cita' : 'Nueva Cita'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre del Paciente</label>
            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Nombre del Doctor</label>
            <input
              type="text"
              name="doctorName"
              value={formData.doctorName}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Fecha y Hora</label>
            <input
              type="datetime-local"
              name="dateTime"
              value={formData.dateTime}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Motivo de la Consulta</label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleInputChange}
              placeholder="Descripción breve del motivo de la cita"
            />
          </div>

          <div className="form-group">
            <label>Estado</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
            >
              <option value="pending">Pendiente</option>
              <option value="confirmed">Confirmada</option>
              <option value="cancelled">Cancelada</option>
              <option value="done">Realizada</option>
            </select>
          </div>

          <button type="submit">
            {editingId ? 'Actualizar Cita' : 'Crear Cita'}
          </button>
          {editingId && (
            <button type="button" className="cancel" onClick={resetForm}>
              Cancelar
            </button>
          )}
        </form>
      </div>

      <div className="appointments-list">
        <h2>Lista de Citas ({appointments.length})</h2>
        
        {loading ? (
          <div className="loading">Cargando citas...</div>
        ) : appointments.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#999' }}>
            No hay citas registradas. ¡Crea la primera!
          </p>
        ) : (
          appointments.map(appointment => (
            <div key={appointment.id} className="appointment-card">
              <div className="appointment-header">
                <div className="appointment-info">
                  <h3 style={{ marginBottom: '5px' }}>
                    👤 {appointment.patientName}
                  </h3>
                  <p style={{ color: '#666', fontSize: '14px' }}>
                    🩺 Dr. {appointment.doctorName}
                  </p>
                  <p style={{ color: '#666', fontSize: '14px', marginTop: '5px' }}>
                    🕐 {formatDateTime(appointment.dateTime)}
                  </p>
                  {appointment.reason && (
                    <p style={{ marginTop: '10px', fontSize: '14px' }}>
                      <strong>Motivo:</strong> {appointment.reason}
                    </p>
                  )}
                  <span className={`status-badge status-${appointment.status}`}>
                    {appointment.status}
                  </span>
                </div>
                <div className="appointment-actions">
                  <button
                    className="edit"
                    onClick={() => handleEdit(appointment)}
                  >
                    Editar
                  </button>
                  <button
                    className="delete"
                    onClick={() => handleDelete(appointment.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
