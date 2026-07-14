const express = require("express");
const router = express.Router();
const { computePath } = require("../controllers/computeController");

router.post("/compute-path", computePath);

module.exports = router;