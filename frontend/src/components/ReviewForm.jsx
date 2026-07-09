"use client";

import styles from "./ReviewForm.module.css";

export default function ReviewForm({
  formData,
  setFormData,
  onSubmit,
  submitLabel = "Submit Review",
  loading = false,
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "film_id" || name === "rating"
          ? Number(value)
          : value,
    }));
  };

  return (
    <form
      className={styles.form}
      onSubmit={onSubmit}
    >
      <div className={styles.group}>
        <label>Film ID</label>

        <input
          type="number"
          name="film_id"
          value={formData.film_id}
          onChange={handleChange}
          placeholder="1"
          required
        />
      </div>

      <div className={styles.group}>
        <label>Reviewer Name</label>

        <input
          type="text"
          name="reviewer_name"
          value={formData.reviewer_name}
          onChange={handleChange}
          placeholder="John Doe"
          required
        />
      </div>

      <div className={styles.group}>
        <label>Rating</label>

        <select
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          required
        >
          <option value="">Choose Rating</option>
          <option value={1}>⭐ 1</option>
          <option value={2}>⭐⭐ 2</option>
          <option value={3}>⭐⭐⭐ 3</option>
          <option value={4}>⭐⭐⭐⭐ 4</option>
          <option value={5}>⭐⭐⭐⭐⭐ 5</option>
        </select>
      </div>

      <div className={styles.group}>
        <label>Review</label>

        <textarea
          name="comment"
          rows={6}
          value={formData.comment}
          onChange={handleChange}
          placeholder="Write your review..."
          required
        />
      </div>

      <button
        className={styles.submitButton}
        type="submit"
        disabled={loading}
      >
        {loading ? "Submitting..." : submitLabel}
      </button>
    </form>
  );
}