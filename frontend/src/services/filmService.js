import api from "./axios";

export async function getFilms() {
  const { data } = await api.get("/films");
  return data.data;
}

export async function getFilmById(id) {
  const { data } = await api.get(`/films/${id}`);
  return data.data;
}

export async function createFilm(payload) {
  const { data } = await api.post("/films", payload);
  return data.data;
}

export async function updateFilm(id, payload) {
  const { data } = await api.put(`/films/${id}`, payload);
  return data.data;
}

export async function deleteFilm(id) {
  const { data } = await api.delete(`/films/${id}`);
  return data.data;
}