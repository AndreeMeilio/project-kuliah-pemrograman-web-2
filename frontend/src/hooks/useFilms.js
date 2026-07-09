"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getFilms,
  getFilmById,
  createFilm,
  updateFilm,
  deleteFilm,
} from "@/services/filmService";

export function useFilms() {
  return useQuery({
    queryKey: ["films"],
    queryFn: getFilms,
  });
}

export function useFilm(id) {
  return useQuery({
    queryKey: ["film", id],
    queryFn: () => getFilmById(id),
    enabled: !!id,
  });
}

export function useCreateFilm() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createFilm,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["films"],
      });
    },
  });
}

export function useUpdateFilm() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => updateFilm(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["films"],
      });

      queryClient.invalidateQueries({
        queryKey: ["film", variables.id],
      });
    },
  });
}

export function useDeleteFilm() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteFilm,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["films"],
      });
    },
  });
}