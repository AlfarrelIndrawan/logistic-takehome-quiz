const dayjs = require("dayjs");
const customParseFormat = require("dayjs/plugin/customParseFormat");

dayjs.extend(customParseFormat);

const test = dayjs("23 Oct 2024", "DD MMM YYYY", true)
console.log(test)
console.log(test.isValid())