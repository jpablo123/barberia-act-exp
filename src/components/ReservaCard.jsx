// Componente ReservaCard
// Muestra la informacion de una reserva en una tarjeta.
// Tiene un boton para eliminar la reserva.

import StatusBadge from "./StatusBadge";

function ReservaCard({ reserva, onEliminar, eliminando }) {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">

          <div>
            <h5 className="card-title mb-1">{reserva.nombre}</h5>
            <p className="card-text text-muted mb-1">
              Servicio: {reserva.servicio}
            </p>
            <p className="card-text text-muted mb-1">
              Fecha: {reserva.fecha} | Hora: {reserva.hora}
            </p>
            <p className="card-text text-muted mb-2">
              Barbero: {reserva.barbero}
            </p>
            <StatusBadge estado={reserva.estado || "pendiente"} />
          </div>

          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => onEliminar(reserva.id)}
            disabled={eliminando}
          >
            {eliminando ? "Eliminando..." : "Eliminar"}
          </button>

        </div>
      </div>
    </div>
  );
}

export default ReservaCard;
