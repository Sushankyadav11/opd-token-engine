const { allocateToken } = require("./services/allocationService");

console.log("---- OPD DAY SIMULATION ----");

allocateToken("D1", 9, "ONLINE");
allocateToken("D1", 9, "WALKIN");
allocateToken("D1", 9, "PAID");
allocateToken("D1", 9, "FOLLOWUP");
allocateToken("D1", 9, "WALKIN");

console.log("Emergency arrives");
console.log(allocateToken("D1", 9, "EMERGENCY"));
