import * as colors from './Colors';

const check_false = (Value) => {
   return String(Value).toLowerCase() === "false";
}

const check_true = (Value) => {
    return String(Value).toLowerCase() === "true";
}

export const Bg_color = (state, Selected, item) => {

    // Empty Locations
    if (item.Remarks == "") {
        return colors.LockingBG;
    }

    // Selection of location 
    if (Selected == item.LocationNo) {
        return colors.SelectedHighlight;
    }

    // Compartment 5 background colors with LoadCompletion == Loading
    else if ((item.CompartmentNo == 5 || state.FlightDetail.AircraftModel == 'Narrow Body') && check_true(item.NoFitConfirm)) {
        return colors.Locking_SeatBG;
    }
    else if ((item.CompartmentNo == 5 || state.FlightDetail.AircraftModel == 'Narrow Body') && check_true(item.IsLoaded) && check_true(item.IsOperationClose)) {
        return colors.Locking_SeatBG;
    }
    else if ((item.CompartmentNo == 5 || state.FlightDetail.AircraftModel == 'Narrow Body') && check_true(item.IsLoaded) && check_false(item.IsOperationClose)) {
        return colors.Light_Yellow;
    }

    // background colors with LoadCompletion == ImageApprove
    else if ((check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && Number(item.LocationImage) == 0 && state.FlightDetail.LoadCompletion == "ImageApprove") {
        return colors.Light_Yellow;
    }
    else if ((check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && Number(item.PendingImages) != 0 && state.FlightDetail.LoadCompletion == "ImageApprove") {
        return colors.Light_Yellow;
    }
    else if ((check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && Number(item.RejectedImages) > 0 && state.FlightDetail.LoadCompletion == "ImageApprove") {
        return colors.Light_Red;
    }
    else if ((check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && Number(item.ApprovedImages) > 0 && state.FlightDetail.LoadCompletion == "ImageApprove") {
        return colors.Locking_SeatBG;
    }


    // Compartment 1 to 4 background colors
    else if (item.CompartmentNo != 5 && check_true(item.IsLoaded) && state.FlightDetail.LoadCompletion == "Loading") {
        return colors.Locking_SeatBG;
    }
    else if (item.CompartmentNo != 5 && check_true(item.NoFitConfirm) && state.FlightDetail.LoadCompletion == "Loading") {
        return colors.Locking_SeatBG;
    }

    // default 
    else {
        return colors.LockingBG;
    }

}