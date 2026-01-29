const doctors = {
  D1: { name: "Dr A" },
  D2: { name: "Dr B" },
  D3: { name: "Dr C" }
};

const slots = {
  "D1-9": { capacity: 5, tokens: [], waitlist: [] },
  "D1-10": { capacity: 5, tokens: [], waitlist: [] },

  "D2-9": { capacity: 4, tokens: [], waitlist: [] },
  "D2-10": { capacity: 4, tokens: [], waitlist: [] },

  "D3-10": { capacity: 6, tokens: [], waitlist: [] }
};

module.exports = { doctors, slots };
