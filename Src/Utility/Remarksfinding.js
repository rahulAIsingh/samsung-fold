// helper: normalize remark string for comparison
const normalizeRemark = (str) => {
    return str
        .replace(/\\"/g, "")
        .replace(/["']/g, "")      // remove quotes
        .replace(/\s+/g, " ")       // collapse spaces/newlines
        .trim()
        .toLowerCase();
};


export const checkRemarkExists = (data, newRemark) => {
    if (!data) return { exists: false };

    // normalize new remark once
    const normalizedNew = normalizeRemark(newRemark);

    for (const deckKey of ["LowerDeckInfo", "TopDeckInfo"]) {
        const Compartments = data[deckKey]?.Compartments || [];
        for (const comp of Compartments) {
            for (const loc of comp.Locations || []) {
                if (loc.Remarks) {
                    const normalizedExisting = normalizeRemark(loc.Remarks);
                    if (normalizedExisting === normalizedNew) {
                        return {
                            exists: true,
                            compartment: comp.CompartmentNo,
                            location: loc.LocationNo,
                            remark: loc.Remarks,
                        };
                    }
                }
            }
        }
    }

    return { exists: false };
};