// Componente ReservaList
// Muestra la lista de reservas o un mensaje segun el estado.

import ReservaCard from "./ReservaCard";

function ReservaList({ reservas, cargando, error, eliminandoId, onEliminar, onActualizar }) {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">Reservas registradas ({reservas.length})</h5>
        <button className="btn btn-outline-secondary btn-sm" onClick={onActualizar}>
          Actualizar
        </button>
      </div>

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {cargando && (
        <p className="text-muted">Cargando reservas...</p>
      )}

      {!cargando && reservas.length === 0 && !error && (
        <p className="text-muted">No hay reservas registradas.</p>
      )}

      {!cargando && reservas.map((reserva) => (
        <ReservaCard
          key={reserva.id}
          reserva={reserva}
          onEliminar={onEliminar}
          eliminando={eliminandoId === reserva.id}
        />
      ))}
    </div>
  );
}

export default ReservaList;
