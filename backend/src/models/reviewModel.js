const pool = require("../config/database");

async function findAll() {
    const result = await pool.query(`
        SELECT
            r.*,
            f.title AS film_title
        FROM reviews r
        JOIN films f
            ON r.film_id = f.id
        ORDER BY r.created_at DESC
    `);

    return result.rows;
}

async function findByFilmId(filmId) {
    const result = await pool.query(
        `
        SELECT *
        FROM reviews
        WHERE film_id = $1
        ORDER BY created_at DESC
        `,
        [filmId]
    );

    return result.rows;
}

async function findById(id) {
    const result = await pool.query(
        `
        SELECT *
        FROM reviews
        WHERE id = $1
        `,
        [id]
    );

    return result.rows[0];
}

async function create(review) {
    const result = await pool.query(
        `
        INSERT INTO reviews
        (
            film_id,
            reviewer_name,
            rating,
            comment
        )
        VALUES
        (
            $1,$2,$3,$4
        )
        RETURNING *
        `,
        [
            review.film_id,
            review.reviewer_name,
            review.rating,
            review.comment
        ]
    );

    return result.rows[0];
}

async function update(id, review) {
    const result = await pool.query(
        `
        UPDATE reviews
        SET
            reviewer_name = $1,
            rating = $2,
            comment = $3
        WHERE id = $4
        RETURNING *
        `,
        [
            review.reviewer_name,
            review.rating,
            review.comment,
            id
        ]
    );

    return result.rows[0];
}

async function deleteReview(id) {
    const result = await pool.query(
        `
        DELETE FROM reviews
        WHERE id = $1
        RETURNING *
        `,
        [id]
    );

    return result.rows[0];
}

module.exports = {
    findAll,
    findByFilmId,
    findById,
    create,
    update,
    deleteReview
};