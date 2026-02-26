import DeviceInfo from 'react-native-device-info';
import AsyncStorage from '@react-native-async-storage/async-storage';

import SQLite from 'react-native-sqlite-2';
import moment from 'moment';
let db = SQLite.openDatabase({ name: 'EreadbackDatabase.db' })

export default class StoreData {

    static async Download_LandingFlightLIR(item) {

        let FlightLIROBJ = "('" +
            item.FlightID + "','" +
            item.AirlineLogo + "','" +
            item.AirlineName + "','" +
            item.Origin + "','" +
            item.Gate + "','" +
            item.Destination + "','" +
            item.FlightNo + "','" +
            item.RegNo + "','" +
            item.FlightDate + "','" +
            item.FlightStd + "','" +
            item.FlightEtd + "','" +
            item.IsNarrowBody + "','" +
            item.LirVersion + "','" +
            item.PreparedBy + "','" +
            item.PreparedTime + "','" +
            item.PreparedTimeSent + "','" +
            item.PhoneNo + "','" +
            item.AircraftType + "','" +
            item.Deck + "','" +
            item.SpecalInstructions + "','" +
            item.LoadingInstructions + "','" +
            item.Declarations + "','" +
            item.PrintBy + "','" +
            item.AircraftModel + "','" +
            item.BrsValidation + "','" +
            item.Signature + "','" +
            item.LirSource + "','" +
            item.IsAIEnableOn + "','" +
            (item.IsNotificationAlert ? true : false) + "','" +
            (item.IsAssistantScanMandatory ? true : false) + "','" +
            (item.IsRejectionRemarkMandatory ? true : false) + "','" +
            item.LockingInstrunctionImage + "','" +
            item.MaxImage + "','" +
            (item.ImageApproveReject ? true : false) + "','" +
            (item.LockIcon ? true : false) + "','" +
            (item.ImageIcon ? true : false) + "','" +
            (item.IsCpt5Iamge ? true : false) + "','" +
            item.LoadCompletion + "')";

        db.transaction(function (tx) {

            // Insert new record into landing table
            tx.executeSql(
                'INSERT INTO LandingFlightLIR (FlightId, AirlineLogo, AirlineName, Origin, Gate, Destination, FlightNo, RegNo, FlightDate, FlightStd, FlightEtd, IsNarrowBody, LirVersion, PreparedBy, PreparedTime, PreparedTimeSent, PhoneNo, AircraftType, Deck, SpecalInstructions, LoadingInstructions, Declarations, PrintBy, AircraftModel, BrsValidation, Signature, LirSource, IsAIEnableOn, IsNotificationAlert, IsAssistantScanMandatory, IsRejectionRemarkMandatory, LockingInstrunctionImage, MaxImage, ImageApproveReject, LockIcon, ImageIcon, IsCpt5Iamge, LoadCompletion) VALUES ' + FlightLIROBJ,
                [],
                (tx, results) => {

                    if (results.rowsAffected > 0) {


                        let Update_query = `INSERT INTO FlightLIR SELECT * FROM LandingFlightLIR WHERE TRUE
                        ON CONFLICT(FlightId) DO UPDATE SET 
                         FlightId = excluded.FlightId,
                         AirlineLogo = excluded.AirlineLogo,
                         AirlineName = excluded.AirlineName,
                         Origin = excluded.Origin,
                         Gate = excluded.Gate,
                         Destination = excluded.Destination,
                         FlightNo = excluded.FlightNo,
                         RegNo = excluded.RegNo,
                         FlightDate = excluded.FlightDate,
                         FlightStd = excluded.FlightStd,
                         FlightEtd = excluded.FlightEtd,
                         IsNarrowBody = excluded.IsNarrowBody,
                         LirVersion = excluded.LirVersion,
                         PreparedBy = excluded.PreparedBy,
                         PreparedTime = excluded.PreparedTime,
                         PreparedTimeSent = excluded.PreparedTimeSent,
                         PhoneNo = excluded.PhoneNo,
                         AircraftType = excluded.AircraftType,
                         Deck = excluded.Deck,
                         SpecalInstructions = excluded.SpecalInstructions,
                         LoadingInstructions = excluded.LoadingInstructions,
                         Declarations = excluded.Declarations,
                         PrintBy = excluded.PrintBy,
                         AircraftModel = excluded.AircraftModel,
                         BrsValidation = excluded.BrsValidation,
                         Signature = excluded.Signature,
                         LirSource = excluded.LirSource,
                         IsAIEnableOn = excluded.IsAIEnableOn,
                         IsNotificationAlert = excluded.IsNotificationAlert,
                         IsAssistantScanMandatory = excluded.IsAssistantScanMandatory,
                         IsRejectionRemarkMandatory = excluded.IsRejectionRemarkMandatory,
                         LockingInstrunctionImage = excluded.LockingInstrunctionImage,
                         MaxImage = excluded.MaxImage,
                         ImageApproveReject = excluded.ImageApproveReject,
                         LockIcon = excluded.LockIcon,
                         ImageIcon = excluded.ImageIcon,
                         IsCpt5Iamge = excluded.IsCpt5Iamge,
                         LoadCompletion = excluded.LoadCompletion`;

                        tx.executeSql(
                            Update_query,
                            [],
                            (tx, results) => {

                            },
                            (tx, error) => {
                                console.log('update from l to F error == ', error.message);
                            }
                        );

                    } else {
                        console.log('LF inserted Failed');
                    }
                },
                (tx, error) => {
                    console.log('LF error == ', error.message);
                }
            );

        });

    }

    static async Download_LandingCompartments(Compartments, FlightId) {

        if (Compartments.length == 0) {
            return;
        }

        let compartment = Compartments.map(item => "('" +
            FlightId + "','" +
            item.CompartmentNo + "','" +
            item.MaxWeight + "','" +
            item.LoadingPercentage + "','" +
            item.IsShowDoor + "','" +
            item.PositionOfDoor + "','" +
            item.NoOfColumns + "','" +
            item.VAlign + "','" +
            item.LeftMargin + "','" +
            item.DoorWidth + "')").join(',');

        db.transaction(function (tx) {

            // Insert new record into landing table
            tx.executeSql(
                'INSERT INTO LandingCompartments (FlightId, CompartmentNo, MaxWeight, LoadingPercentage, IsShowDoor, PositionOfDoor, NoOfColumns, VAlign, LeftMargin, DoorWidth) VALUES ' + compartment,
                [],
                (tx, results) => {

                    if (results.rowsAffected > 0) {


                        let Update_query = `INSERT INTO Compartments SELECT * FROM LandingCompartments WHERE TRUE
                        ON CONFLICT(FlightId, CompartmentNo) DO UPDATE SET
                        FlightId = excluded.FlightId,
                            CompartmentNo = excluded.CompartmentNo,
                            MaxWeight = excluded.MaxWeight,
                            LoadingPercentage = excluded.LoadingPercentage,
                            IsShowDoor = excluded.IsShowDoor,
                            PositionOfDoor = excluded.PositionOfDoor,
                            NoOfColumns = excluded.NoOfColumns,
                            VAlign = excluded.VAlign,
                            LeftMargin = excluded.LeftMargin,
                            DoorWidth = excluded.DoorWidth`;

                        tx.executeSql(
                            Update_query,
                            [],
                            (tx, results) => {

                            },
                            (tx, error) => {
                                console.log('update from l to C error == ', error.message);
                            }
                        );

                    } else {
                        console.log('LC inserted Failed');
                    }
                },
                (tx, error) => {
                    console.log('LC error == ', error.message);
                }
            );

        });

    }

    static async Download_LandingLocations(Compartments, FlightId) {

        let locationArray = [];

        let SpecialTagsArray = [];

        Compartments.forEach((items) => {
            items.Locations.map((item) => {
                locationArray.push({ ...item, ...{ CompartmentNo: items.CompartmentNo } });

                if (item?.SpecialTags != undefined && item?.SpecialTags?.length != 0) {
                    item.SpecialTags.map((tag) => {
                        SpecialTagsArray.push({
                            FlightId: FlightId,
                            CompartmentNo: items.CompartmentNo,
                            LocationNo: item.LocationNo,
                            TagName: tag.TagName,
                            TagColor: tag.TagColor
                        });
                    })
                }
            })
        })

        if (locationArray.length == 0) {
            return;
        }

        let InProgresslocation = await AsyncStorage.getItem("InProgresslocation");

        if (DeviceInfo.isTablet() && InProgresslocation != null) {
            locationArray = locationArray.filter(item => item.LocationNo != InProgresslocation);
        }

        await StoreData.Delete_Extra_Locations(locationArray, FlightId);

        await StoreData.Download_LandingSpecialTags(FlightId, SpecialTagsArray);

        let Locations = locationArray.map(item => "('" +
            FlightId + "','" +
            item.CompartmentNo + "','" +
            item.LocationID + "','" +
            item.LocationNo + "','" +
            item.LoadingStatus + "','" +
            item.OldValue + "','" +
            item.FinalStatusBy + "','" +
            item.FinalStatusOn + "','" +
            item.LocationImage + "','" +
            (item.IsLoaded ? true : false) + "','" +
            (item.IsLocked ? true : false) + "','" +
            (item.IsBroken ? true : false) + "','" +
            (item.IsDoor ? true : false) + "','" +
            (item.IsManualLoading ? true : false) + "','" +
            item.ContainerNo + "','" +
            item.Destination + "','" +
            item.Type + "','" +
            item.Weight + "','" +
            item.Pieces + "','" +
            item.Remarks + "','" +
            item.PendingImages + "','" +
            item.ApprovedImages + "','" +
            item.RejectedImages + "','" +
            0 + "','" +
            item.NoFitConfirm + "','" +
            (String(item.LoadSequence).length == 1 ? "0" + item.LoadSequence : item.LoadSequence) + "','" +
            (item.UpdatedOn != "" ? moment(item.UpdatedOn, "DD-MMM-YYYY HH:mm:ss").format("YYYY-MM-DD HH:mm:ss") : moment().utc().format("YYYY-MM-DD HH:mm:ss")) + "','" +
            (item.IsOperationClose ? true : false) + "','" +
            item.BOverride + "','" +
            item.IsCheckFlag + "')").join(',');

        db.transaction(function (tx) {

            // Insert new record into landing table
            tx.executeSql(
                'INSERT INTO LandingLocations (FlightId, CompartmentNo, LocationID, LocationNo, LoadingStatus, OldValue, FinalStatusBy, FinalStatusOn, LocationImage, IsLoaded, IsLocked, IsBroken, IsDoor, IsManualLoading, ContainerNo, Destination, Type, Weight, Pieces, Remarks, PendingImages, ApprovedImages, RejectedImages, LoadedBagCount, NoFitConfirm, LoadSequence, UpdatedOn, IsOperationClose, BOverride, IsCheckFlag) VALUES ' + Locations,
                [],
                (tx, results) => {

                    if (results.rowsAffected > 0) {


                        let Update_query = `INSERT INTO Locations SELECT * FROM LandingLocations WHERE TRUE
                        ON CONFLICT(FlightId, CompartmentNo, LocationNo) DO UPDATE SET
                        FlightId = excluded.FlightId,
                            CompartmentNo = excluded.CompartmentNo,
                            LocationID = excluded.LocationID,
                            LocationNo = excluded.LocationNo,
                            LoadingStatus = excluded.LoadingStatus,
                            OldValue = excluded.OldValue,
                            FinalStatusBy = excluded.FinalStatusBy,
                            FinalStatusOn = excluded.FinalStatusOn,

                            IsLoaded = excluded.IsLoaded,
                            IsLocked = excluded.IsLocked,
                            IsBroken = excluded.IsBroken,
                            IsDoor = excluded.IsDoor,
                            IsManualLoading = excluded.IsManualLoading,
                            ContainerNo = excluded.ContainerNo,
                            Destination = excluded.Destination,
                            Type = excluded.Type,
                            Weight = excluded.Weight,
                            Pieces = excluded.Pieces,
                            Remarks = excluded.Remarks,
                            LocationImage = excluded.LocationImage,
                            PendingImages = excluded.PendingImages,
                            ApprovedImages = excluded.ApprovedImages,
                            RejectedImages = excluded.RejectedImages,
                            LoadedBagCount = excluded.LoadedBagCount,
                            NoFitConfirm = excluded.NoFitConfirm,
                            LoadSequence = excluded.LoadSequence,
                            UpdatedOn = excluded.UpdatedOn,
                            IsOperationClose = excluded.IsOperationClose,
                            BOverride = excluded.BOverride,
                            IsCheckFlag = excluded.IsCheckFlag
                         WHERE Locations.UpdatedOn < excluded.UpdatedOn`;


                        tx.executeSql(
                            Update_query,
                            [],
                            (tx, results) => {

                            },
                            (tx, error) => {
                                console.log('update from l to L error == ', error.message);
                            }
                        );

                    } else {
                        console.log('LL inserted Failed');
                    }
                },
                (tx, error) => {
                    console.log('LL error == ', error.message);
                }
            );

        });

    }

    static async Delete_Extra_Locations(Locations, FlightId) {

        let Location = Locations.map(item => "'" + item.LocationNo + "'").join(',');

        let Delete_query = 'DELETE FROM Locations WHERE FlightId = "' + FlightId + '" AND LocationNo NOT IN (' + Location + ')';

        db.transaction(function (tx) {
            tx.executeSql(
                Delete_query,
                [],
                (tx, results) => {

                },
                (tx, error) => {
                    console.log('Delete from L error == ', error.message);
                }
            );

        });
    }

    static async Download_LandingPallets(Compartments, FlightId) {

        let palletsArray = [];

        Compartments.forEach((items) => {
            items.Pallets.map((item) => {
                palletsArray.push({ ...item, ...{ CompartmentNo: items.CompartmentNo } })
            })
        })

        if (palletsArray.length == 0) {
            return;
        }

        let InProgresslocation = await AsyncStorage.getItem("InProgresslocation");

        if (DeviceInfo.isTablet() && InProgresslocation != null) {
            palletsArray = palletsArray.filter(item => item.LocationNo != InProgresslocation);
        }

        let Pallets = palletsArray.map(item => "('" +
            FlightId + "','" +
            item.CompartmentNo + "','" +
            item.LocationID + "','" +
            item.LocationNo + "','" +
            item.LoadingStatus + "','" +
            item.OldValue + "','" +
            item.FinalStatusBy + "','" +
            item.FinalStatusOn + "','" +
            item.LocationImage + "','" +
            (item.IsLoaded ? true : false) + "','" +
            (item.IsLocked ? true : false) + "','" +
            (item.IsBroken ? true : false) + "','" +
            (item.IsDoor ? true : false) + "','" +
            (item.IsManualLoading ? true : false) + "','" +
            item.ContainerNo + "','" +
            item.Destination + "','" +
            item.Type + "','" +
            item.Weight + "','" +
            item.Pieces + "','" +
            item.Remarks + "','" +
            item.PendingImages + "','" +
            item.ApprovedImages + "','" +
            item.RejectedImages + "','" +
            item.NoFitConfirm + "','" +
            (String(item.LoadSequence).length == 1 ? "0" + item.LoadSequence : item.LoadSequence) + "','" +
            (item.UpdatedOn != "" ? moment(item.UpdatedOn, "DD-MMM-YYYY HH:mm:ss").format("YYYY-MM-DD HH:mm:ss") : moment().utc().format("YYYY-MM-DD HH:mm:ss")) + "','" +
            (item.IsOperationClose ? true : false) + "','" +
            item.BOverride + "','" +
            item.IsCheckFlag + "')").join(',');

        db.transaction(function (tx) {

            // Insert new record into landing table
            tx.executeSql(
                'INSERT INTO LandingPallets (FlightId, CompartmentNo, LocationID, LocationNo, LoadingStatus, OldValue, FinalStatusBy, FinalStatusOn, LocationImage, IsLoaded, IsLocked, IsBroken, IsDoor, IsManualLoading, ContainerNo, Destination, Type, Weight, Pieces, Remarks, PendingImages, ApprovedImages, RejectedImages, NoFitConfirm, LoadSequence, UpdatedOn, IsOperationClose, BOverride, IsCheckFlag) VALUES ' + Pallets,
                [],
                (tx, results) => {

                    if (results.rowsAffected > 0) {


                        let Update_query = `INSERT INTO Pallets SELECT * FROM LandingPallets WHERE TRUE
                        ON CONFLICT(FlightId, CompartmentNo, LocationNo) DO UPDATE SET
                        FlightId = excluded.FlightId,
                            CompartmentNo = excluded.CompartmentNo,
                            LocationID = excluded.LocationID,
                            LocationNo = excluded.LocationNo,
                            LoadingStatus = excluded.LoadingStatus,
                            OldValue = excluded.OldValue,
                            FinalStatusBy = excluded.FinalStatusBy,
                            FinalStatusOn = excluded.FinalStatusOn,

                            IsLoaded = excluded.IsLoaded,
                            IsLocked = excluded.IsLocked,
                            IsBroken = excluded.IsBroken,
                            IsDoor = excluded.IsDoor,
                            IsManualLoading = excluded.IsManualLoading,
                            ContainerNo = excluded.ContainerNo,
                            Destination = excluded.Destination,
                            Type = excluded.Type,
                            Weight = excluded.Weight,
                            Pieces = excluded.Pieces,
                            Remarks = excluded.Remarks,
                            LocationImage = excluded.LocationImage,
                            PendingImages = excluded.PendingImages,
                            ApprovedImages = excluded.ApprovedImages,
                            RejectedImages = excluded.RejectedImages,
                            NoFitConfirm = excluded.NoFitConfirm,
                            LoadSequence = excluded.LoadSequence,
                            UpdatedOn = excluded.UpdatedOn,
                            IsOperationClose = excluded.IsOperationClose,
                            BOverride = excluded.BOverride,
                            IsCheckFlag = excluded.IsCheckFlag
                         WHERE Pallets.UpdatedOn < excluded.UpdatedOn`;

                        tx.executeSql(
                            Update_query,
                            [],
                            (tx, results) => {

                            },
                            (tx, error) => {
                                console.log('update from l to P error == ', error.message);
                            }
                        );

                    } else {
                        console.log('LP inserted Failed');
                    }
                },
                (tx, error) => {
                    console.log('LP error == ', error.message);
                }
            );

        });

    }

    static async Download_LandingBaggages(Baggages, FlightId, Deck) {

        if (Baggages.length == 0) {
            return;
        }

        let baggagess = Baggages.map(item => "('" +
            FlightId + "','" +
            item.ContainerNo + "','" +
            item.Destination + "','" +
            (item.Location == "" ? item.Remarks : item.Location) + "','" +
            item.CompartmentNo + "','" +
            item.Type + "','" +
            item.Weight + "','" +
            item.Pieces + "','" +
            item.Remarks + "','" +
            Deck + "','" +
            item.TrolleySource + "')").join(',');

        // console.log("Baggages => ", Baggages)

        db.transaction(function (tx) {

            // Insert new record into landing table
            tx.executeSql(
                'INSERT INTO LandingBaggages (FlightId, ContainerNo, Destination, Location, CompartmentNo, Type, Weight, Pieces, Remarks, Deck, TrolleySource) VALUES ' + baggagess,
                [],
                (tx, results) => {

                    if (results.rowsAffected > 0) {


                        let Update_query = `INSERT INTO Baggages SELECT * FROM LandingBaggages WHERE TRUE
                        ON CONFLICT(FlightId, Location) DO UPDATE SET
                        FlightId = excluded.FlightId,
                            ContainerNo = excluded.ContainerNo,
                            Destination = excluded.Destination,
                            Location = excluded.Location,
                            CompartmentNo = excluded.CompartmentNo,
                            Type = excluded.Type,
                            Weight = excluded.Weight,
                            Pieces = excluded.Pieces,
                            Remarks = excluded.Remarks,
                            Deck = excluded.Deck,
                            TrolleySource = excluded.TrolleySource`;

                        tx.executeSql(
                            Update_query,
                            [],
                            (tx, results) => {

                            },
                            (tx, error) => {
                                console.log('update from l to B error == ', error.message);
                            }
                        );

                    } else {
                        console.log('LB inserted Failed');
                    }
                },
                (tx, error) => {
                    console.log('LB error == ', error.message);
                }
            );

        });

    }

    static async Delete_Extra_Record(Baggages, FlightId, Deck) {

        let Delete_query = '';

        if (Baggages.length == 0) {
            // return;
            Delete_query = `DELETE FROM Baggages WHERE FlightId = '${FlightId}' AND Deck = '${Deck}'`;
        }
        else {
            let baggagess = Baggages.map(item => "'" + (item.Location == "" ? item.Remarks : item.Location) + "'").join(',');
            Delete_query = `DELETE FROM Baggages WHERE Location NOT IN(${baggagess}) AND FlightId = '${FlightId}' AND Deck = '${Deck}'`;
        }

        db.transaction(function (tx) {

            tx.executeSql(
                Delete_query,
                [],
                (tx, results) => {

                },
                (tx, error) => {
                    console.log('Delete from B error == ', error.message);
                }
            );

        });

    }

    static async Download_LandingBagTag(BagTag, FlightId, Callback) {

        if (BagTag.length == 0) {
            return;
        }

        let bagTag = BagTag.map(item => "('" +
            FlightId + "','" +
            item.CompartmentNo + "','" +
            item.LocationNo + "','" +
            item.BagTagNo + "','" +
            item.Destination + "','" +
            item.Type + "','" +
            item.BaggageClass + "','" +
            item.Weight + "')").join(',');

        db.transaction(function (tx) {

            // Insert new record into landing table
            tx.executeSql(
                'INSERT INTO LandingBagTag (FlightId, CompartmentNo, LocationNo, BagTagNo, Destination, Type, BaggageClass, Weight) VALUES ' + bagTag,
                [],
                (tx, results) => {

                    if (results.rowsAffected > 0) {

                        let Update_query = `INSERT INTO BagTag SELECT * FROM LandingBagTag WHERE TRUE
                        ON CONFLICT(BagTagNo) DO UPDATE SET
                        FlightId = excluded.FlightId,
                            CompartmentNo = excluded.CompartmentNo,
                            LocationNo = excluded.LocationNo,
                            BagTagNo = excluded.BagTagNo,
                            Destination = excluded.Destination,
                            Type = excluded.Type,
                            BaggageClass = excluded.BaggageClass,
                            Weight = excluded.Weight`;

                        tx.executeSql(
                            Update_query,
                            [],
                            (tx, results) => {

                                if (results.rowsAffected > 0) {
                                    console.log('update from l to BT.');
                                    Callback("Loading");
                                }
                                else {
                                    console.log('update from l to BT Failed');
                                }
                            },
                            (tx, error) => {
                                console.log('update from l to BT error == ', error.message);
                            }
                        );

                    } else {
                        console.log('LBT inserted Failed');
                    }
                },
                (tx, error) => {
                    console.log('LBT error == ', error.message);
                }
            );

        });

    }

    static async Delete_Extra_BagTag(BagTag, FlightId) {

        let Delete_query = '';

        if (BagTag.length == 0) {
            Delete_query = `DELETE FROM BagTag WHERE FlightId = '${FlightId}'`;
        }
        else {
            let bagTag = BagTag.map(item => "'" + item.BagTagNo + "'").join(',');
            Delete_query = `DELETE FROM BagTag WHERE BagTagNo NOT IN(${bagTag}) AND FlightId = '${FlightId}'`;
        }

        db.transaction(function (tx) {
            tx.executeSql(
                Delete_query,
                [],
                (tx, results) => {

                },
                (tx, error) => {
                    console.log('Delete from BT error == ', error.message);
                }
            );

        });

    }

    static async Download_LandingSpecialTags(FlightId, SpecialTagslist) {

        if (SpecialTagslist.length == 0) {
            return;
        }

        await StoreData.Delete_SpecialTags(FlightId);

        let SpecialTags = SpecialTagslist.map(item => "('" +
            FlightId + "','" +
            item.CompartmentNo + "','" +
            item.LocationNo + "','" +
            item.TagName + "','" +
            item.TagColor + "')").join(',');

        db.transaction(function (tx) {

            // Insert new record into landing table
            tx.executeSql(
                'INSERT INTO LandingSpecialTags (FlightId, CompartmentNo, LocationNo, TagName, TagColor) VALUES ' + SpecialTags,
                [],
                async (tx, results) => {

                    if (results.rowsAffected > 0) {

                        let Update_query = `INSERT INTO SpecialTags SELECT * FROM LandingSpecialTags WHERE TRUE
                        ON CONFLICT(FlightId, CompartmentNo, LocationNo, TagName) DO UPDATE SET
                        FlightId = excluded.FlightId,
                            CompartmentNo = excluded.CompartmentNo,
                            LocationNo = excluded.LocationNo,
                            TagName = excluded.TagName,
                            TagColor = excluded.TagColor`;

                        tx.executeSql(
                            Update_query,
                            [],
                            (tx, results) => {

                                if (results.rowsAffected == 0) {
                                    console.log('update from l to SP Failed');
                                }
                            },
                            (tx, error) => {
                                console.log('update from l to SP error == ', error.message);
                            }
                        );

                    } else {
                        console.log('LSP inserted Failed');
                    }
                },
                (tx, error) => {
                    console.log('LSP error == ', error.message);
                }
            );

        });

    }

    static async Delete_SpecialTags(FlightId) {

        let Delete_query = `DELETE FROM SpecialTags WHERE FlightId = '${FlightId}'`;

        db.transaction(function (tx) {
            tx.executeSql(
                Delete_query,
                [],
                (tx, results) => {

                },
                (tx, error) => {
                    console.log('Delete from SP error == ', error.message);
                }
            );

        });
    }

}