import React, { useEffect, useState } from 'react';
import axios from 'axios';

function UserList() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ id: null, nombre: '', email: '', telefono: '' });
  const [editMode, setEditMode] = useState(false);

  // 📥 Cargar usuarios desde la API
  const loadUsers = () => {
    axios.get('http://localhost:5001/api/usuarios')
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // 🧠 Manejar cambios en los inputs
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 📤 Crear o actualizar usuario
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editMode) {
      axios.put(`http://localhost:5001/api/usuarios/${form.id}`, form)
        .then(() => {
          loadUsers();
          setForm({ id: null, nombre: '', email: '', telefono: '' });
          setEditMode(false);
        })
        .catch(err => console.error(err));
    } else {
      axios.post('http://localhost:5001/api/usuarios', form)
        .then(() => {
          loadUsers();
          setForm({ id: null, nombre: '', email: '', telefono: '' });
        })
        .catch(err => console.error(err));
    }
  };

  // ✏️ Editar usuario
  const handleEdit = (u) => {
    setForm(u);
    setEditMode(true);
  };

  // 🗑️ Eliminar usuario
  const handleDelete = (id) => {
    if (window.confirm('¿Seguro que deseas eliminar este usuario?')) {
      axios.delete(`http://localhost:5001/api/usuarios/${id}`)
        .then(() => loadUsers())
        .catch(err => console.error(err));
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fff5eb, #ffe1c7)',
      padding: '40px',
      fontFamily: "'Poppins', sans-serif"
    }}>
      {/* 🧵 Encabezado */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: '#ff8c00', fontWeight: '700', fontSize: '30px' }}>
          👗 Cotoroig Fashion - Gestión de Usuarios
        </h1>
        <p style={{ color: '#555', fontSize: '15px' }}>
          Administra tus usuarios con estilo, pasión y un toque de moda 🧡
        </p>
      </div>

      {/* 🧾 Formulario */}
      <div style={{
        backgroundColor: '#fff',
        border: '3px solid #ff9a3c',
        borderRadius: '15px',
        padding: '25px 35px',
        marginBottom: '40px',
        maxWidth: '800px',
        margin: '0 auto',
        boxShadow: '0 8px 20px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{
          color: '#ff9a3c',
          fontWeight: '600',
          textAlign: 'center',
          marginBottom: '25px'
        }}>
          {editMode ? '✏️ Editar Usuario' : '➕ Crear Usuario'}
        </h2>

        <form onSubmit={handleSubmit} style={{ textAlign: 'center' }}>
          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            value={form.nombre}
            onChange={handleChange}
            required
            style={{
              margin: '5px',
              padding: '10px 15px',
              borderRadius: '10px',
              border: '1.5px solid #ccc',
              outline: 'none',
              width: '25%',
              transition: 'border 0.3s'
            }}
            onFocus={(e) => e.target.style.border = '1.5px solid #ff9a3c'}
            onBlur={(e) => e.target.style.border = '1.5px solid #ccc'}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            style={{
              margin: '5px',
              padding: '10px 15px',
              borderRadius: '10px',
              border: '1.5px solid #ccc',
              outline: 'none',
              width: '25%',
              transition: 'border 0.3s'
            }}
            onFocus={(e) => e.target.style.border = '1.5px solid #ff9a3c'}
            onBlur={(e) => e.target.style.border = '1.5px solid #ccc'}
          />

          <input
            type="text"
            name="telefono"
            placeholder="Teléfono"
            value={form.telefono}
            onChange={handleChange}
            style={{
              margin: '5px',
              padding: '10px 15px',
              borderRadius: '10px',
              border: '1.5px solid #ccc',
              outline: 'none',
              width: '25%',
              transition: 'border 0.3s'
            }}
            onFocus={(e) => e.target.style.border = '1.5px solid #ff9a3c'}
            onBlur={(e) => e.target.style.border = '1.5px solid #ccc'}
          />

          <button
            type="submit"
            style={{
              background: 'linear-gradient(90deg, #ff9a3c, #ffb347)',
              color: '#fff',
              border: 'none',
              borderRadius: '10px',
              padding: '10px 25px',
              cursor: 'pointer',
              fontWeight: '600',
              marginLeft: '10px',
              boxShadow: '0 4px 10px rgba(255,154,60,0.4)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.boxShadow = '0 6px 15px rgba(255,154,60,0.6)'}
            onMouseLeave={(e) => e.target.style.boxShadow = '0 4px 10px rgba(255,154,60,0.4)'}
          >
            {editMode ? 'Actualizar' : 'Agregar'}
          </button>
        </form>
      </div>

      {/* 🧍 Lista de usuarios */}
      <div style={{
        backgroundColor: '#fff',
        border: '3px solid #ff9a3c',
        borderRadius: '15px',
        padding: '25px 35px',
        maxWidth: '900px',
        margin: '0 auto',
        boxShadow: '0 8px 20px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{
          color: '#ff9a3c',
          fontWeight: '600',
          textAlign: 'center',
          marginBottom: '20px'
        }}>📋 Lista de Usuarios</h2>

        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          textAlign: 'center'
        }}>
          <thead>
            <tr style={{ backgroundColor: '#ffecd2' }}>
              <th style={{ border: '1px solid #ddd', padding: '10px' }}>ID</th>
              <th style={{ border: '1px solid #ddd', padding: '10px' }}>Nombre</th>
              <th style={{ border: '1px solid #ddd', padding: '10px' }}>Email</th>
              <th style={{ border: '1px solid #ddd', padding: '10px' }}>Teléfono</th>
              <th style={{ border: '1px solid #ddd', padding: '10px' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td style={{ border: '1px solid #eee', padding: '10px' }}>{u.id}</td>
                <td style={{ border: '1px solid #eee', padding: '10px' }}>{u.nombre}</td>
                <td style={{ border: '1px solid #eee', padding: '10px' }}>{u.email}</td>
                <td style={{ border: '1px solid #eee', padding: '10px' }}>{u.telefono}</td>
                <td style={{ border: '1px solid #eee', padding: '10px' }}>
                  <button
                    onClick={() => handleEdit(u)}
                    style={{
                      backgroundColor: '#ffb347',
                      border: 'none',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      marginRight: '5px',
                      cursor: 'pointer',
                      color: '#fff',
                      fontWeight: '600'
                    }}
                  >
                    ✏️ Editar
                  </button>
                  <button
                    onClick={() => handleDelete(u.id)}
                    style={{
                      backgroundColor: '#ff6f61',
                      border: 'none',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      color: '#fff',
                      fontWeight: '600'
                    }}
                  >
                    🗑️ Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={{
        textAlign: 'center',
        marginTop: '40px',
        color: '#777',
        fontSize: '13px'
      }}>
        © 2025 Cotoroig Fashion | Administración de Usuarios 👚
      </p>
    </div>
  );
}

export default UserList;
