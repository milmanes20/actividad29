// src/Saludo.jsx
function Saludo({ nombre, children }) {
    return (
      <div className="saludo-container">
        {children} {nombre}
      </div>
    );
  }
  
  export default Saludo;
  
  