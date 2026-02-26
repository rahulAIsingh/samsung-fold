const removeLastChar = (value) => {
    return value.length == 3 ? value : value.slice(0, 3);
}

export const Restructure = (items) => {
     
    let newDirectory = Object.values(items.Locations.reduce((acc, item) => {

        const key = removeLastChar(item.LocationNo);

        let suffix = 1;

        while (acc[`${key}${suffix}`]) {
            suffix++;
        }

        let newKey = `${key}${suffix}`;

        if (item.LocationNo.endsWith("L") || item.LocationNo.endsWith("R") || item.LocationNo.length <= 3) {
            newKey = `${key}L${suffix}`
        }

        if (!acc[newKey]) {
            acc[newKey] = {
                name: item.LocationNo, // Assign LocationNo as name
                Locations: [],         // Initialize Locations array
            };
        }

        if (item.LocationNo.length <= 3) {
            acc[newKey].LocationNo = item;  // Assign item to LocationNo
        } else {
            // Otherwise, push to Locations array
            acc[newKey].Locations.push(item);
        }

        return acc;
    }, {}))

    let array = newDirectory.map((item) => { return item.Locations.length == 0 ? item.LocationNo : { "RowArray": item.Locations.reverse() } });

    let Obj = {
        CompartmentNo: items.CompartmentNo,
        IsShowDoor: items.IsShowDoor,
        VAlign: items.VAlign,
        LeftMargin: items.LeftMargin,
        DoorWidth: items.DoorWidth,
        LoadingPercentage: items.LoadingPercentage,
        MaxWeight: items.MaxWeight,
        NoOfColumns: items.NoOfColumns,
        PositionOfDoor: items.PositionOfDoor,
        Locations: array,
        Pallets: []
    }
 
    return [Obj]
}