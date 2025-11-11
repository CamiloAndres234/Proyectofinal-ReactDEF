import React, { useState } from 'react';
import UserList from './components/UserList';
import Login from './components/Login';

function App() {
  // Estado global para saber si el usuario está logueado
  const [user, setUser] = useState(null);

  // Función que se ejecuta cuando el login es correcto
  const handleLogin = (userData) => {
    setUser(userData);
  };

  return (
    <div>
      {/* Si el usuario no ha iniciado sesión, mostramos el Login */}
      {!user ? (
        <Login onLogin={handleLogin} />
      ) : (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
          <h1>Bienvenido, {user.nombre} 👋</h1>
          <UserList />
          <button
            onClick={() => setUser(null)}
            style={{ marginTop: "20px" }}
          >
            Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
