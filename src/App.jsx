// Componente principal App
// Aqui se maneja todo el estado de la aplicacion
// y se llama a los servicios para comunicarse con la API.

import { useState, useEffect } from "react";
import reservasService from "./services/reservasService";
import ReservaForm from "./components/ReservaForm";
import ReservaList from "./components/ReservaList";
import Toast from "./components/Toast";

// Estado inicial del formulario
const FORM_VACIO = {
  nombre: "",
  servicio: "Corte clasico",
  fecha: "",
  hora: "10:00",
  barbero: "Miguel",
  estado: "pendiente",
};

function App() {

  // Estado de la aplicacion
  const [reservas, setReservas]       = useState([]);
  const [cargando, setCargando]       = useState(false);
  const [guardando, setGuardando]     = useState(false);
  const [eliminandoId, setEliminandoId] = useState(null);
  const [error, setError]             = useState(null);
  const [form, setForm]               = useState(FORM_VACIO);
  const [toast, setToast]             = useState({ mensaje: "", tipo: "success" });

  // Muestra una notificacion que desaparece en 3 segundos
  function mostrarToast(mensaje, tipo = "success") {
    setToast({ mensaje, tipo });
    setTimeout(() => {
      setToast({ mensaje: "", tipo: "success" });
    }, 3000);
  }

  // Actualiza un campo del formulario
  function handleCambioForm(campo, valor) {
    setForm({ ...form, [campo]: valor });
  }

  // GET - cargar todas las reservas desde la API
  async function cargarReservas() {
    setCargando(true);
    setError(null);
    try {
      const datos = await reservasService.getAll();
      setReservas(datos);
    } catch (err) {
      setError(err.message);
      mostrarToast(err.message, "error");
    } finally {
      setCargando(false);
    }
  }

  // Carga las reservas cuando el componente se monta por primera vez
  useEffect(() => {
    cargarReservas();
  }, []);

  // POST - guardar una nueva reserva
  async function handleGuardar() {
    if (!form.nombre.trim() || !form.fecha) {
      mostrarToast("Por favor completa el nombre y la fecha.", "error");
      return;
    }

    setGuardando(true);
    try {
      const nueva = await reservasService.create(form);
      setReservas([nueva, ...reservas]);
      setForm(FORM_VACIO);
      mostrarToast("Reserva creada correctamente.");
    } catch (err) {
      mostrarToast(err.message, "error");
    } finally {
      setGuardando(false);
    }
  }

  // DELETE - eliminar una reserva por id
  async function handleEliminar(id) {
    setEliminandoId(id);
    try {
      await reservasService.remove(id);
      setReservas(reservas.filter((r) => r.id !== id));
      mostrarToast("Reserva eliminada.");
    } catch (err) {
      mostrarToast(err.message, "error");
    } finally {
      setEliminandoId(null);
    }
  }

  return (
    <div>

      {/* Encabezado */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">Barberia El Diamante</span>
          <span className="text-secondary">Sistema de Reservas</span>
        </div>
      </nav>

      {/* Contenido principal */}
      <div className="container">
        <ReservaForm
          form={form}
          onChange={handleCambioForm}
          onGuardar={handleGuardar}
          guardando={guardando}
        />

        <ReservaList
          reservas={reservas}
          cargando={cargando}
          error={error}
          eliminandoId={eliminandoId}
          onEliminar={handleEliminar}
          onActualizar={cargarReservas}
        />
      </div>

      {/* Notificacion flotante */}
      <Toast mensaje={toast.mensaje} tipo={toast.tipo} />

    </div>
  );
}

export default App;
