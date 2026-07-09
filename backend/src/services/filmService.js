const filmModel = require("../models/filmModel");

async function getFilms() {
    return await filmModel.findAll();
}

async function getFilmById(id) {
    return await filmModel.findById(id);
}

async function createFilm(data) {
    return await filmModel.create(data);
}

async function updateFilm(id, data) {
    const film = await filmModel.findById(id);

    if (!film) {
        return null;
    }

    return await filmModel.update(id, data);
}

async function deleteFilm(id) {
    const film = await filmModel.findById(id);

    if (!film) {
        return null;
    }

    return await filmModel.deleteFilm(id);
}

module.exports = {
    getFilms,
    getFilmById,
    createFilm,
    updateFilm,
    deleteFilm
};