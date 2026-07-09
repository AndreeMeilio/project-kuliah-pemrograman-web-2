"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getReviewsByFilmId,
  createReview,
  updateReview,
  deleteReview,
  getReviewById
} from "@/services/reviewService";

export function useReviews(filmId) {
  return useQuery({
    queryKey: ["reviews", filmId],
    queryFn: () => getReviewsByFilmId(filmId),
    enabled: !!filmId,
  });
}

export function useReview(id){

    return useQuery({

        queryKey:["review",id],

        queryFn:()=>getReviewById(id),

        enabled:!!id,

    });

}

export function useCreateReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createReview,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["reviews", variables.film_id],
      });
    },
  });
}

export function useUpdateReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => updateReview(id, data),

    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ["reviews"],
      });

    },
  });
}

export function useDeleteReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, filmId }) => deleteReview(id),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["reviews", variables.filmId],
      });
    },
  });
}