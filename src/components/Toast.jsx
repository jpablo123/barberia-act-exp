// Componente Toast
// Muestra un mensaje de alerta en la parte inferior de la pantalla.
// Desaparece automaticamente despues de 3 segundos.

function Toast({ mensaje, tipo }) {
  if (!mensaje) return null;

  const clase = tipo === "error" ? "alert alert-danger" : "alert alert-success";

  return (
    <div
      className={clase}
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        zIndex: 9999,
        minWidth: "250px",
      }}
    >
      {mensaje}
    </div>
  );
}

export default Toast;
