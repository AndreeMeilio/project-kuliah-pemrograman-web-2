const reviewModel = require("../models/reviewModel");
const filmModel = require("../models/filmModel");

async function getReviews() {
    return await reviewModel.findAll();
}

async function getReviewsByFilmId(filmId) {
    return await reviewModel.findByFilmId(filmId);
}

async function getReviewById(id) {
    return await reviewModel.findById(id);
}

async function createReview(data) {

    const film = await filmModel.findById(data.film_id);

    if (!film) {
        throw new Error("Film not found");
    }

    return await reviewModel.create(data);
}

async function updateReview(id, data) {

    const review = await reviewModel.findById(id);

    if (!review) {
        return null;
    }

    return await reviewModel.update(id, data);
}

async function deleteReview(id) {

    const review = await reviewModel.findById(id);

    if (!review) {
        return null;
    }

    return await reviewModel.deleteReview(id);
}

module.exports = {
    getReviews,
    getReviewsByFilmId,
    getReviewById,
    createReview,
    updateReview,
    deleteReview
};