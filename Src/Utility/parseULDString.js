
export function parseULDString(input) {
    if (!input) return null;

    // 🔥 Normalize: uppercase + remove ALL whitespace
    const clean = input.toUpperCase().replace(/\s+/g, "").trim();

    // 1) Prefix: exactly 3 letters at start
    const prefixMatch = clean.match(/^([A-Z]{3})/);
    if (!prefixMatch) return null;
    const prefix = prefixMatch[1];

    const rest = clean.slice(prefix.length);

    // 2) Airline code: scan for any valid 2-char IATA code
    let airlineCode = null;
    for (let i = 0; i <= rest.length - 2; i++) {
        const pair = rest.slice(i, i + 2);
        if (IATA_SET.has(pair)) {
            airlineCode = pair;
            break;
        }
    }

    // 3) Serial number: prefer 5-digit runs, else longest numeric run
    const numberCandidates = rest.match(/\d+/g) || [];
    let number = null;

    const five = numberCandidates.find(n => n.length === 5);
    if (five) {
        number = five;
    } else if (numberCandidates.length) {
        number = numberCandidates.reduce((a, b) =>
            b.length > a.length ? b : a
        );
    }
 
    return prefix + airlineCode + number;
}

export function parseULD(inputText) {
    if (inputText.length > 5) return null;

    // Clean input: remove unwanted chars, uppercase
    const cleanText = inputText.replace(/[^A-Z0-9]/gi, '').toUpperCase();

    // Pattern 1: PREFIX (3 letters) + number (1-5) + airline code
    // Example: AKE123R9, PMC45SQ
    const prefixNumAirlineRegex = /^([A-Z]{3})(\d{1,5})([A-Z0-9]{2})$/;

    // Pattern 2: PREFIX (3 letters) + airline code + number (1-5)
    // Example: AKE6E1234, PMCR9123
    const prefixAirlineNumRegex = /^([A-Z]{3})([A-Z0-9]{2})(\d{1,5})$/;

    // Pattern 3: Airline code + number (1-5)
    // Example: R9123, 6E567, SQ9
    const airlineNumRegex = /^([A-Z0-9]{2})(\d{1,5})$/;

    let match;

    // Check pattern 1
    match = cleanText.match(prefixNumAirlineRegex);
    if (match && IATA_SET.has(match[3])) {
        console.log("match 1 == >> ", `${match[1]}${match[2]}${match[3]}`)
        return `${match[1]}${match[2]}${match[3]}`; // AKE123R9
    }

    // Check pattern 2
    match = cleanText.match(prefixAirlineNumRegex);
    if (match && IATA_SET.has(match[2])) {
        console.log("match 2 == >> ", `${match[1]}${match[2]}${match[3]}`)
        return `${match[1]}${match[2]}${match[3]}`; // AKE6E1234
    }

    // Check pattern 3
    match = cleanText.match(airlineNumRegex);
    if (match && IATA_SET.has(match[1])) {
        console.log("match 3 == >> ", `${match[1]}${match[2]}}`)
        return `${match[1]}${match[2]}`; // R9123
    }

    return ""; // No valid format found
}

export function validateULD(rawInput, barcodeInput) {
    if (!rawInput || !barcodeInput) return false;

    const clean = (str) => {
        let text = str.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
        text = text.replace(/0([A-Z])/g, "O$1");
        return text;
    };

    const cleanedRaw = clean(rawInput);
    const cleanedBarcode = clean(barcodeInput);

    const prefix = "[A-Z]{3}";
    const airlineCode = "[A-Z0-9]{2}";
    const uldNumber = "[0-9]{1,5}";

    const regex1 = new RegExp(`^(${prefix})(${airlineCode})(${uldNumber})$`);
    const regex2 = new RegExp(`^(${prefix})(${uldNumber})(${airlineCode})$`);

    let match1 = cleanedBarcode.match(regex1);
    let match2 = cleanedBarcode.match(regex2);

    if (!match1 && !match2) return false;

    // Extract structured info from barcode
    let parts = match1 || match2;
    const [, prefixVal, midVal, lastVal] = parts;

    let possible1 = prefixVal + midVal + lastVal;
    let possible2 = prefixVal + lastVal + midVal;
 
    // Only check raw string starts with valid form (not strict equality)
    return (
        cleanedRaw.startsWith(possible1) ||
        cleanedRaw.startsWith(possible2)
    );
}
