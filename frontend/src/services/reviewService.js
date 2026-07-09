import api from "./axios";

export async function getReviewsByFilmId(filmId) {
  const { data } = await api.get(`/reviews/film/${filmId}`);
  return data.data;
}

export async function getReviewById(id) {
  const { data } = await api.get(`/reviews/${id}`);
  return data.data;
}

export async function createReview(payload) {
  const { data } = await api.post("/reviews", payload);
  return data.data;
}

export async function updateReview(id, payload) {
  const { data } = await api.put(`/reviews/${id}`, payload);
  return data.data;
}

export async function deleteReview(id) {
  const { data } = await api.delete(`/reviews/${id}`);
  return data.data;
}