const reviewService = require("../services/reviewService");

async function getReviews(req, res) {

    try {

        const reviews = await reviewService.getReviews();

        res.status(200).json({
            success: true,
            message: "Reviews retrieved successfully",
            data: reviews
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

}

async function getReviewsByFilmId(req, res) {

    try {

        const reviews = await reviewService.getReviewsByFilmId(req.params.filmId);

        res.status(200).json({
            success: true,
            data: reviews
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

}

async function getReviewById(req, res) {

    try {

        const review = await reviewService.getReviewById(req.params.id);

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review not found"
            });
        }

        res.status(200).json({
            success: true,
            data: review
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

}

async function createReview(req, res) {

    try {

        const review = await reviewService.createReview(req.body);

        res.status(201).json({
            success: true,
            message: "Review created successfully",
            data: review
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

}

async function updateReview(req, res) {

    try {

        const review = await reviewService.updateReview(
            req.params.id,
            req.body
        );

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Review updated successfully",
            data: review
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

}

async function deleteReview(req, res) {

    try {

        const deleted = await reviewService.deleteReview(req.params.id);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Review not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Review deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

}

module.exports = {
    getReviews,
    getReviewsByFilmId,
    getReviewById,
    createReview,
    updateReview,
    deleteReview
};