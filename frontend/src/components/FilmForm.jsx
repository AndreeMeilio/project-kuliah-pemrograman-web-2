"use client";

import styles from "./FilmForm.module.css";

export default function FilmForm({
  formData,
  setFormData,
  onSubmit,
  submitLabel = "Save Film",
  loading = false,
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "release_year" || name === "duration"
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
        <label>Movie Title</label>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Interstellar"
          required
        />
      </div>

      <div className={styles.row}>
        <div className={styles.group}>
          <label>Genre</label>

          <input
            type="text"
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            placeholder="Science Fiction"
            required
          />
        </div>

        <div className={styles.group}>
          <label>Release Year</label>

          <input
            type="number"
            name="release_year"
            value={formData.release_year}
            onChange={handleChange}
            placeholder="2014"
            required
          />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.group}>
          <label>Director</label>

          <input
            type="text"
            name="director"
            value={formData.director}
            onChange={handleChange}
            placeholder="Christopher Nolan"
            required
          />
        </div>

        <div className={styles.group}>
          <label>Duration (minutes)</label>

          <input
            type="number"
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            placeholder="169"
            required
          />
        </div>
      </div>

      <div className={styles.group}>
        <label>Poster URL</label>

        <input
          type="text"
          name="poster_url"
          value={formData.poster_url}
          onChange={handleChange}
          placeholder="https://..."
          required
        />
      </div>

      <div className={styles.group}>
        <label>Synopsis</label>

        <textarea
          name="synopsis"
          rows={6}
          value={formData.synopsis}
          onChange={handleChange}
          placeholder="Write movie synopsis..."
          required
        />
      </div>

      <button
        className={styles.submitButton}
        type="submit"
        disabled={loading}
      >
        {loading ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}