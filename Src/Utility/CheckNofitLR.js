import SQLite from 'react-native-sqlite-2';
let db = SQLite.openDatabase({ name: 'EreadbackDatabase.db' });
import { Rolls } from './Rollids';
import DeviceInfo from 'react-native-device-info';

const check_false = (Value) => {
    return String(Value).toLowerCase() === "false";
}

const CheckNofitLR = (state, value) => {

    return new Promise((resolve, reject) => {
        try {

            if (Rolls[state.RoleName] != "Assistant" && state.FlightDetail.AircraftModel != "Narrow Body" && DeviceInfo.isTablet()) {

                let locationNo = "";

                if (value.endsWith("L")) {
                    locationNo = value.replace("L", "R");
                }
                else if (value.endsWith("R")) {
                    locationNo = value.replace("R", "L");
                }
                else {
                    resolve(false);
                    return;
                }

                db.transaction((tx) => {
                    tx.executeSql(
                        `SELECT * FROM Locations WHERE FlightId = '${state.FlightId}' AND LocationNo IN ('${value}','${locationNo}')`,
                        [],
                        (txObj, results) => {
                            let LocationsArray = [];
                            for (let i = 0; i < results.rows.length; i++) {
                                LocationsArray.push(results.rows.item(i))
                            }
 
                            if (LocationsArray.length === 0) {
                                resolve(false);
                                return;
                            }
 
                            const current = LocationsArray.find((loc) => loc.LocationNo === value);
                            const opposite = LocationsArray.find((loc) => loc.LocationNo === locationNo);

                            if (current == undefined || opposite == undefined) {
                                resolve(false);
                                return;
                            }
 
                            // ✅ Condition 1: Opposite NoFitConfirm is false
                            // ✅ Condition 2: Current LocationImage == 0
                            // ✅ Condition 3: Opposite Remarks length == 1
                            if (current.LocationImage == 0 && check_false(opposite.NoFitConfirm) && opposite.Remarks && opposite.Remarks.length == 1) {
                                 
                                resolve(true);
                            } else {
                                
                                resolve(false);
                            }
 

                        },
                        (txObj, error) => {
                            console.error('Error fetching => ', error.message);
                            resolve(false);
                        }
                    );
                });

            }
            else if (state.FlightDetail.AircraftModel != "Narrow Body" && (Rolls[state.RoleName] == "Master" || Rolls[state.RoleName] == "Assistant")) {
 
                let locationNo = "";

                if (value.endsWith("L")) {
                    locationNo = value.replace("L", "R");
                }
                else if (value.endsWith("R")) {
                    locationNo = value.replace("R", "L");
                }
                else {
                    resolve(false);
                    return;
                }

                let findingOriginal = null;
                let finding = null;

                if (state.Deck == "LOWER") {

                    findingOriginal = state.FlightDetail?.LowerDeckInfo?.Compartments[state.SelectedCompartmentIndex]?.Locations.find((item) => item.LocationNo == value);

                    finding = state.FlightDetail?.LowerDeckInfo?.Compartments[state.SelectedCompartmentIndex]?.Locations.find((item) => item.LocationNo == locationNo);

                }
                else if (state.Deck == "TOP") {
                    findingOriginal = state.TopDeck_Info?.Compartments[0]?.Locations.find((item) => item.LocationNo == value);

                    finding = state.TopDeck_Info?.Compartments[0]?.Locations.find((item) => item.LocationNo == locationNo);
                }
 
                if (findingOriginal != undefined && findingOriginal?.LocationImage == 0 && finding != undefined && finding?.Remarks && finding?.Remarks.length == 1) {
                    if (check_false(finding?.NoFitConfirm)) {
                        resolve(true);
                    }
                    else {
                        resolve(false);
                    }
                }
                else {
                    resolve(false);

                }

            }
            else {
                resolve(false);

            }

        } catch (err) {
            console.log('Unexpected error:', err);
            resolve(false);
        }
    });
}

export default CheckNofitLR;