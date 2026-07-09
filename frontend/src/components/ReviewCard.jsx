"use client";

import styles from "./ReviewCard.module.css";
import { formatDate } from "@/utils/formatDate";

export default function ReviewCard({
  review,
  onEdit,
  onDelete,
}) {
  const renderStars = (rating) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.userInfo}>
          <div className={styles.avatar}>
            {review.reviewer_name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h3 className={styles.name}>
              {review.reviewer_name}
            </h3>

            <p className={styles.date}>
              {formatDate(review.created_at)}
            </p>
          </div>
        </div>

        <div className={styles.rating}>
          <span className={styles.stars}>
            {renderStars(review.rating)}
          </span>

          <span className={styles.value}>
            {review.rating}/5
          </span>
        </div>
      </div>

      <p className={styles.comment}>
        {review.comment}
      </p>

      <div className={styles.actions}>
        <button
          className={styles.editButton}
          onClick={onEdit}
        >
          ✏️ Edit
        </button>

        <button
          className={styles.deleteButton}
          onClick={onDelete}
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}