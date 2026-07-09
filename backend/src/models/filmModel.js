const pool = require("../config/database");

async function findAll() {
    const result = await pool.query(`
        SELECT *
        FROM films
        ORDER BY created_at DESC
    `);

    return result.rows;
}

async function findById(id) {
    const result = await pool.query(
        `
        SELECT *
        FROM films
        WHERE id = $1
        `,
        [id]
    );

    return result.rows[0];
}

async function create(film) {
    const result = await pool.query(
        `
        INSERT INTO films
        (
            title,
            synopsis,
            genre,
            director,
            release_year,
            duration,
            poster_url
        )
        VALUES
        (
            $1,$2,$3,$4,$5,$6,$7
        )
        RETURNING *
        `,
        [
            film.title,
            film.synopsis,
            film.genre,
            film.director,
            film.release_year,
            film.duration,
            film.poster_url
        ]
    );

    return result.rows[0];
}

async function update(id, film) {
    const result = await pool.query(
        `
        UPDATE films
        SET
            title = $1,
            synopsis = $2,
            genre = $3,
            director = $4,
            release_year = $5,
            duration = $6,
            poster_url = $7,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $8
        RETURNING *
        `,
        [
            film.title,
            film.synopsis,
            film.genre,
            film.director,
            film.release_year,
            film.duration,
            film.poster_url,
            id
        ]
    );

    return result.rows[0];
}

async function deleteFilm(id) {
    const result = await pool.query(
        `
        DELETE FROM films
        WHERE id = $1
        RETURNING *
        `,
        [id]
    );

    return result.rows[0];
}

module.exports = {
    findAll,
    findById,
    create,
    update,
    deleteFilm
};