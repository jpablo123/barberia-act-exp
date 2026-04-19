// Capa de servicios
// Aqui se hacen todas las peticiones HTTP a la API.
// Si cambias de MockAPI a JSON Server, solo cambia BASE_URL.

const BASE_URL = "http://localhost:3001/reservas";

const reservasService = {

  // GET - obtener todas las reservas
  getAll: async () => {
    const respuesta = await fetch(BASE_URL);
    if (!respuesta.ok) {
      throw new Error("No se pudieron cargar las reservas");
    }
    return respuesta.json();
  },

  // POST - crear una nueva reserva
  create: async (reserva) => {
    const respuesta = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reserva),
    });
    if (!respuesta.ok) {
      throw new Error("No se pudo crear la reserva");
    }
    return respuesta.json();
  },

  // DELETE - eliminar una reserva por id
  remove: async (id) => {
    const respuesta = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
    });
    if (!respuesta.ok) {
      throw new Error("No se pudo eliminar la reserva");
    }
    return respuesta.json();
  },

};

export default reservasService;
