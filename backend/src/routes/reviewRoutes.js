const express = require("express");

const router = express.Router();

const reviewController = require("../controllers/reviewController");

router.get("/", reviewController.getReviews);

router.get("/film/:filmId", reviewController.getReviewsByFilmId);

router.get("/:id", reviewController.getReviewById);

router.post("/", reviewController.createReview);

router.put("/:id", reviewController.updateReview);

router.delete("/:id", reviewController.deleteReview);

module.exports = router;