const filmService = require("../services/filmService");

async function getFilms(req, res) {
    try {
        const films = await filmService.getFilms();

        res.status(200).json({
            success: true,
            message: "Films retrieved successfully",
            data: films
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function getFilmById(req, res) {
    try {
        const film = await filmService.getFilmById(req.params.id);

        if (!film) {
            return res.status(404).json({
                success: false,
                message: "Film not found"
            });
        }

        res.status(200).json({
            success: true,
            data: film
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
}

async function createFilm(req, res) {

    try {

        const film = await filmService.createFilm(req.body);

        res.status(201).json({
            success: true,
            message: "Film created successfully",
            data: film
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

}

async function updateFilm(req, res) {

    try {

        const film = await filmService.updateFilm(
            req.params.id,
            req.body
        );

        if (!film) {
            return res.status(404).json({
                success: false,
                message: "Film not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Film updated successfully",
            data: film
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

}

async function deleteFilm(req, res) {

    try {

        const deleted = await filmService.deleteFilm(req.params.id);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Film not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Film deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

}

module.exports = {
    getFilms,
    getFilmById,
    createFilm,
    updateFilm,
    deleteFilm
};