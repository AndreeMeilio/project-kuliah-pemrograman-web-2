"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";


import Loading from "@/components/Loading";
import Error from "@/components/Error";
import ReviewForm from "@/components/ReviewForm";

import {
    useReview,
    useUpdateReview,
} from "@/hooks/useReviews";

import styles from "../../create/CreateReviewPage.module.css";


export default function EditReviewPage() {

    const router = useRouter();

    const { id } = useParams();

    const {
        data: review,
        isPending,
        error,
    } = useReview(id);

    const searchParams = useSearchParams();

    const filmId = searchParams.get("filmId");

    const updateReview = useUpdateReview();

    const [formData, setFormData] = useState({
        film_id: "",

        reviewer_name: "",

        rating: 5,

        comment: "",

    });

    useEffect(() => {

        if (review) {

            setFormData({
                film_id: filmId || review.film_id,

                reviewer_name: review.reviewer_name || "",

                rating: review.rating || 5,

                comment: review.comment || "",

            });

        }

    }, [review]);

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await updateReview.mutateAsync({

                id,

                data: formData,

            });

            alert("Review updated successfully.");

            router.push(`/films/${review.film_id}`);

        } catch (error) {

            alert(error.message);

        }

    };

    if (isPending) {

        return (
            <Loading
                title="Loading Review"
                message="Fetching review information..."
            />
        );

    }

    if (error || !review) {

        return (
            <Error
                title="Review Not Found"
                message="Unable to load review information."
            />
        );

    }

    return (

        <main className={styles.container}>

            <button
                className={styles.backButton}
                onClick={() => router.push(`/films/${review.film_id}`)}
            >
                ← Back
            </button>

            <section className={styles.header}>

                <span className={styles.badge}>
                    ✏️ Edit Review
                </span>

                <h1>Edit Your Review</h1>

                <p>
                    Update your rating and review for this movie.
                </p>

            </section>

            <section className={styles.formSection}>

                <ReviewForm
                    formData={formData}
                    setFormData={setFormData}
                    onSubmit={handleSubmit}
                    submitLabel="Update Review"
                    loading={updateReview.isPending}
                />

            </section>

        </main>

    );

}