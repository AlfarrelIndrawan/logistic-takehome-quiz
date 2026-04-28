const dayjs = require("dayjs");
const customParseFormat = require("dayjs/plugin/customParseFormat");

dayjs.extend(customParseFormat);

// Function for cleansing
function cleanLine(line) {
  return line
    .replace(/[*_`~]/g, "")
    .replace(/\r?\n/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Normalize date
function normalizeDateText(text) {
  let value = cleanLine(text).toLowerCase();

  // delete day
  value = value.replace(
    /^(senin|selasa|rabu|kamis|jumat|jum'at|sabtu|minggu),?\s*/i,
    ""
  );

  // delete comma
  value = value.replace(/,/g, " ");

  // clean multiple spaces
  value = value.replace(/\s+/g, " ").trim();

  // normalize indonesia month name to english month name
  const monthMap = {
    januari: "jan",
    jan: "jan",
    februari: "feb",
    feb: "feb",
    maret: "mar",
    mar: "mar",
    april: "apr",
    apr: "apr",
    mei: "may",
    juni: "jun",
    jun: "jun",
    juli: "jul",
    jul: "jul",
    agustus: "aug",
    agu: "aug",
    ags: "aug",
    aug: "aug",
    september: "sep",
    sep: "sep",
    oktober: "oct",
    okt: "oct",
    october: "oct",
    november: "nov",
    nov: "nov",
    desember: "dec",
    des: "dec",
    december: "dec",
    dec: "dec",
  };

  Object.keys(monthMap).forEach((month) => {
    const regex = new RegExp(`\\b${month}\\b`, "gi");
    value = value.replace(regex, monthMap[month]);
  });

  return value;
}

function capitalizeMonth(text) {
  return text.replace(
    /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\b/,
    (m) => m.charAt(0).toUpperCase() + m.slice(1)
  );
}

// date parsing with multiple possible format
function parseDate(rawDate) {
  if (!rawDate) return null;

  const normalizedValue = normalizeDateText(rawDate);
  const value = capitalizeMonth(normalizedValue);

  const formats = [
    "DD MMM YYYY",
    "D MMM YYYY",
    "DD MMM YY",
    "D MMM YY",
    "DD MM YYYY",
    "D M YYYY",
    "DD MM YY",
    "D M YY",
    "DD M YYYY",
    "D MM YYYY",
  ];

  for (const format of formats) {
    const parsed = dayjs(value, format, true);

    if (parsed.isValid()) {
      return parsed.format("YYYY-MM-DD");
    }
  }

  return null;
}

// get origin
function extractOrigin(line) {
  const cleaned = cleanLine(line);

  if (!cleaned.toLowerCase().includes("origin")) {
    return null;
  }

  return cleaned.replace(/^origin\s*/i, "").trim();
}

function parseCargoLine(line) {
  const cleaned = cleanLine(line);
  const lower = cleaned.toLowerCase();

  if (!cleaned) return null;

  // skip header/footer
  const skipWords = [
    "dear team transporter",
    "remind order",
    "planning loading",
    "origin",
    "terima kasih",
    "pastikan driver",
  ];

  if (skipWords.some((word) => lower.includes(word))) {
    return null;
  }

  // notes
  let notes = null;
  const notesMatch = cleaned.match(/\((.*?)\)/);

  if (notesMatch) {
    notes = `(${notesMatch[1].trim()})`;
  }

  // po date
  let poDate = null;
  const poMatch = cleaned.match(
    /po(?:\s*tgl)?\s*([a-zA-Z0-9\s,]+)/i
  );

  if (poMatch) {
    poDate = parseDate(poMatch[1]);
  }

  // volume cbm
  const volumeMatch = cleaned.match(/(\d+(?:\.\d+)?)\s*cbm/i);
  const volumeCbm = volumeMatch ? Number(volumeMatch[1]) : null;

  // unit count
  const unitMatch = cleaned.match(/(\d+)\s*unit/i);
  const unitCount = unitMatch ? Number(unitMatch[1]) : null;

  if (!volumeCbm && !unitCount) {
    return null;
  }

  // clean and get destination
  let destinationPart = cleaned
    .replace(/\((.*?)\)/g, "")
    .replace(
      /po(?:\s*tgl)?\s*\d{1,2}\s+[A-Za-z]+\s+\d{2,4}.*$/i,
      ""
    )
    .replace(/\d+(?:\.\d+)?\s*cbm/i, "")
    .replace(/\d+\s*unit/i, "")
    .trim();

  const destinations = destinationPart
    .split("+")
    .map((item) => item.trim())
    .filter(Boolean);

  return {
    destinations,
    volumeCbm,
    unitCount,
    poDate,
    notes,
  };
}

exports.parseWhatsappMessage = (rawText) => {
  const lines = rawText
    .split("\n")
    .map(cleanLine)
    .filter(Boolean);

  let date = null;
  let origin = null;
  let safetyNote = null;
  const items = [];

  for (const line of lines) {
    const lower = line.toLowerCase();

    // get date
    if (!date) {
      const parsedDate = parseDate(line);

      if (parsedDate) {
        date = parsedDate;
        continue;
      }
    }

    // get origin
    if (!origin && lower.includes("origin")) {
      origin = extractOrigin(line);
      continue;
    }

    // safety note
    if (lower.includes("pastikan driver")) {
      safetyNote = line;
      continue;
    }

    // cargo lines
    const cargo = parseCargoLine(line);

    if (cargo) {
      items.push(cargo);
    }
  }

  return {
    date,
    origin,
    items,
    safetyNote,
  };
};