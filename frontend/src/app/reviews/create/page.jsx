"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import ReviewForm from "@/components/ReviewForm";

import { useCreateReview } from "@/hooks/useReviews";

import styles from "./CreateReviewPage.module.css";

export default function CreateReviewPage() {

    const router = useRouter();

    const searchParams = useSearchParams();

    const filmId = searchParams.get("film");

    const createReview = useCreateReview();

    const [formData, setFormData] = useState({

        reviewer_name: "",

        rating: 5,

        comment: "",

    });

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await createReview.mutateAsync({

                film_id: Number(filmId),

                ...formData,

            });

            alert("Review created successfully.");

            router.push(`/films/${filmId}`);

        } catch (error) {

            alert(error.message);

        }

    };

    return (

        <main className={styles.container}>

            <button
                className={styles.backButton}
                onClick={() => router.push(`/films/${filmId}`)}
            >
                ← Back
            </button>

            <section className={styles.header}>

                <span className={styles.badge}>
                    ⭐ Movie Review
                </span>

                <h1>Create Review</h1>

                <p>
                    Share your opinion and help other users discover great movies.
                </p>

            </section>

            <section className={styles.formSection}>

                <ReviewForm
                    formData={formData}
                    setFormData={setFormData}
                    onSubmit={handleSubmit}
                    submitLabel="Publish Review"
                    loading={createReview.isPending}
                />

            </section>

        </main>

    );

}