const express = require("express");
const router = express.Router();
const { allocateToken, cancelToken } = require("../services/allocationService");

router.post("/allocate", (req, res) => {
  const { doctorId, hour, source } = req.body;
  const result = allocateToken(doctorId, hour, source);
  res.json(result);
});

router.post("/cancel", (req, res) => {
  const { doctorId, hour, tokenId } = req.body;
  cancelToken(doctorId, hour, tokenId);
  res.json({ status: "Cancelled" });
});

module.exports = router;
