// Componente StatusBadge
// Muestra el estado de la reserva con un color diferente segun el valor.

function StatusBadge({ estado }) {
  let clase = "badge ";

  if (estado === "confirmada") {
    clase += "bg-success";
  } else if (estado === "cancelada") {
    clase += "bg-danger";
  } else {
    clase += "bg-warning text-dark";
  }

  return <span className={clase}>{estado}</span>;
}

export default StatusBadge;
