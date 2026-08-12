const express = require("express");
const router = express.Router();


const { createMentorRequest, getMentorRequests, acceptMentorRequest, rejectMentorRequest,
} = require("../controllers/mentorRequestController");


const {
  protect,
  authorize,
} = require("../middlewares/authMiddleware");

router.post(
  "/",
  protect,
  authorize("student"),
  createMentorRequest
);


router.get(
  "/",
  protect,
  authorize("mentor"),
  getMentorRequests
);


router.put(
  "/:id/accept",
  protect,
  authorize("mentor"),
  acceptMentorRequest
);

router.put(
  "/:id/reject",
  protect,
  authorize("mentor"),
  rejectMentorRequest
);


module.exports = router;