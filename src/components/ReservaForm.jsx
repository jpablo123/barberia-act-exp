// Componente ReservaForm
// Formulario para registrar una nueva reserva.
// Llama a onGuardar cuando el usuario hace clic en el boton.

function ReservaForm({ form, onChange, onGuardar, guardando }) {
  return (
    <div className="card mb-4">
      <div className="card-header">
        <h5 className="mb-0">Nueva Reserva</h5>
      </div>
      <div className="card-body">
        <div className="row g-3">

          <div className="col-md-6">
            <label className="form-label">Nombre del cliente</label>
            <input
              type="text"
              className="form-control"
              placeholder="Ej: Juan Garcia"
              value={form.nombre}
              onChange={(e) => onChange("nombre", e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <label className="form-label">Fecha</label>
            <input
              type="date"
              className="form-control"
              value={form.fecha}
              onChange={(e) => onChange("fecha", e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <label className="form-label">Hora</label>
            <input
              type="time"
              className="form-control"
              value={form.hora}
              onChange={(e) => onChange("hora", e.target.value)}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Servicio</label>
            <select
              className="form-select"
              value={form.servicio}
              onChange={(e) => onChange("servicio", e.target.value)}
            >
              <option>Corte clasico</option>
              <option>Afeitado</option>
              <option>Fade y barba</option>
              <option>Cejas</option>
              <option>Tratamiento capilar</option>
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label">Barbero</label>
            <select
              className="form-select"
              value={form.barbero}
              onChange={(e) => onChange("barbero", e.target.value)}
            >
              <option>Miguel</option>
              <option>Carlos</option>
              <option>Andres</option>
              <option>David</option>
            </select>
          </div>

        </div>

        <div className="mt-3">
          <button
            className="btn btn-dark"
            onClick={onGuardar}
            disabled={guardando}
          >
            {guardando ? "Guardando..." : "Confirmar Reserva"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default ReservaForm;
