const { tokenize } = require("./tokenizer")
const { parse } = require("./parser")

  const emptyWeek = {
    monday: null,
    tuesday: null,
    wednesday: null,
    thursday: null,
    friday: null,
    saturday: null,
    sunday: null,
    holidays: null
  };

function parseOpeningHours(text) {
  const tokens = tokenize(text) 
  return emptyWeek
}

module.exports = { parseOpeningHours };
