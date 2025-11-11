import React, { useState } from 'react';
import axios from 'axios';

function Login({ onLogin }) {
  // 🧠 Estados del formulario (correo, contraseña y errores)
  const [email, setEmail] = useState('');
  const [pasw, setPasw] = useState(''); // se llama "pasw" para empatar con tu input
  const [error, setError] = useState('');

  // ⚙️ Función que envía los datos al backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Petición POST al backend (ruta /api/login)
      const res = await axios.post('http://localhost:5001/api/login', {
        email,
        password: pasw
      });

      if (res.data.success) {
        alert('Inicio de sesión exitoso 🎉');
        onLogin(res.data.user); // Notifica al padre (App.js)
      } else {
        setError('Correo o contraseña incorrectos ❌');
      }
    } catch (err) {
      console.error('Error al conectar con el servidor:', err);
      setError('Error de conexión con el servidor 😥');
    }
  };

  // 🎨 Tu diseño completo integrado (con estilos y animaciones)
  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #fff5eb, #ffe1c7)',
      fontFamily: "'Poppins', sans-serif"
    }}>
      <div style={{
        backgroundColor: '#fff',
        padding: '50px 60px',
        borderRadius: '20px',
        border: '3px solid #ff9a3c',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
        textAlign: 'center',
        width: '400px',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease'
      }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'scale(1.03)';
          e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
        }}
      >
        <img
          src="https://cotoroig.cat/wp-content/uploads/2022/04/8-Confeccionistes.gif"
          alt="Logo Cotoroig"
          style={{
            width: '100px',
            borderRadius: '50%',
            border: '3px solid #ff9a3c',
            marginBottom: '10px',
          }}
        />

        <h1 style={{ color: '#ff8c00', marginBottom: '5px', fontWeight: '700' }}>
          Cotoroig Fashion
        </h1>
        <p style={{ color: '#555', fontSize: '14px', marginBottom: '25px' }}>
          Diseños únicos hechos con pasión y estilo.  
          Cada prenda cuenta una historia 🧵✨
        </p>

        <h2 style={{
          color: '#ff9a3c',
          fontWeight: '600',
          fontSize: '20px',
          marginBottom: '25px'
        }}>Inicio de Sesión</h2>

        <form onSubmit={handleSubmit}>
          {/* 🧾 Campo de email */}
          <div style={{ position: 'relative', marginBottom: '15px' }}>
            <input
              type="email"
              placeholder="Correo electrónico"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '12px 15px',
                borderRadius: '10px',
                border: '1.8px solid #ccc',
                outline: 'none',
                fontSize: '15px',
                transition: 'border 0.3s, box-shadow 0.3s'
              }}
              onFocus={e => {
                e.target.style.border = '1.8px solid #ff9a3c';
                e.target.style.boxShadow = '0 0 5px rgba(255,154,60,0.5)';
              }}
              onBlur={e => {
                e.target.style.border = '1.8px solid #ccc';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          {/* 🔐 Campo de contraseña */}
          <div style={{ position: 'relative', marginBottom: '25px' }}>
            <input
              type="password"
              placeholder="Contraseña"
              value={pasw}
              onChange={e => setPasw(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '12px 15px',
                borderRadius: '10px',
                border: '1.8px solid #ccc',
                outline: 'none',
                fontSize: '15px',
                transition: 'border 0.3s, box-shadow 0.3s'
              }}
              onFocus={e => {
                e.target.style.border = '1.8px solid #ff9a3c';
                e.target.style.boxShadow = '0 0 5px rgba(255,154,60,0.5)';
              }}
              onBlur={e => {
                e.target.style.border = '1.8px solid #ccc';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          {/* 🟠 Botón de enviar */}
          <button
            type="submit"
            style={{
              background: 'linear-gradient(90deg, #ff9a3c, #ffb347)',
              color: '#fff',
              padding: '12px 25px',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '15px',
              width: '100%',
              boxShadow: '0 4px 10px rgba(255,154,60,0.4)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={e => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 15px rgba(255,154,60,0.6)';
            }}
            onMouseLeave={e => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 10px rgba(255,154,60,0.4)';
            }}
          >
            Ingresar
          </button>
        </form>

        {/* 💬 Mensaje de error si algo falla */}
        {error && (
          <p style={{
            color: 'red',
            marginTop: '15px',
            fontWeight: '500'
          }}>
            {error}
          </p>
        )}

        <p style={{
          fontSize: '13px',
          marginTop: '25px',
          color: '#777'
        }}>
          © 2025 Cotoroig Fashion | Confección y Estilo Colombiano 🇨🇴
        </p>
      </div>
    </div>
  );
}

export default Login;
