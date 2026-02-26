import {
    ImageBackground, BackHandler, Text, TouchableOpacity, Vibration,
    View, Platform, SafeAreaView, StatusBar, Dimensions, Image,
    ScrollView,
    RefreshControl,
, useWindowDimensions} from 'react-native'
import { useEffect, useState, useRef, useCallback } from 'react'
import images from '../../Utility/Images';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import NetInfo from "@react-native-community/netinfo";

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

import * as Action from '../../Utility/Redux/actions';
import * as Auth from '../../Utility/Apis/auth';

const {width: screenWidth} = useWindowDimensions();
const {height: screenHeight} = useWindowDimensions();

import AsyncStorage from '@react-native-async-storage/async-storage';

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { connect, useDispatch, useSelector } from 'react-redux';

import { ProgressBar } from 'react-native-paper';

import Const from '../../Utility/Const';
import Loader from '../Component/Loader';
import moment from 'moment';
import StoreData from '../../Utility/DB/StoreData';
import TableCreation from '../../Utility/DB/TableCreation';

import SQLite from 'react-native-sqlite-2';
let db = SQLite.openDatabase({ name: 'EreadbackDatabase.db' });

import NotificationPopup from '../Component/NotificationPopup';
import CustomAlertpopup from '../Component/CustomAlertpopup';
import Alertpopup from '../Component/Alertpopup';

import A350900 from './Component/A350-900';
import A350941PAX from './Component/A350-941-PAX';
import A330300 from './Component/A330-300';
import E777300ER from './Component/E777-300ER';
import ComanView from './Component/ComanView';
import B777_200ERA from './Component/B777_200ERA';
import A321_231 from './Component/A321_231';
import A321_271N from './Component/A321_271N';
import B777_200EA from './Component/B777_200EA';
import B777_200ERB from './Component/B777_200ERB';

import ImageNotificationPopup from '../Component/ImageNotificationPopup';
import SignalRManager from '../../Utility/SignalRManager';
import { Decryptions, Encryptions } from '../../Utility/Encryption';
import { Rolls } from '../../Utility/Rollids';

const FlightView = (props) => {
    const state = useSelector(state => state);
    const dispatch = useDispatch();

    const [ShowLoader, setShowLoader] = useState(false);
    const [CPT1Progress, setCPT1Progress] = useState(0);
    const [CPT2Progress, setCPT2Progress] = useState(0);
    const [CPT3Progress, setCPT3Progress] = useState(0);
    const [CPT4Progress, setCPT4Progress] = useState(0);
    const [CPT5Progress, setCPT5Progress] = useState(0);
    const [ShowCustomAlertPopup, setShowCustomAlertPopup] = useState(false);
    const [alerttitle, setAlertTitle] = useState(false);

    const [ShowAlert, setShowAlert] = useState(false);
    const [ShowAlertTitle, setShowAlertTitle] = useState("");

    const [ShowView, setShowView] = useState(false);

    const SelectedCompartmentIndex = 0;

    const [DynamicJsonData, setDynamicJsonData] = useState({});
    const [RefreshOnChange, setRefreshOnChange] = useState(0);
    const [RefreshProgress, setRefreshProgress] = useState(0);

    const [NotificationList, setNotificationList] = useState([]);

    const [refreshingapi, setRefreshingapi] = useState(false);

    const Notifications = useRef(false);

    const myinterval = useRef(null);

    const [refreshing, setRefreshing] = useState(false);

    const removeLastChar = (value) => {

        return value.length > 2 ? value.endsWith("P") ? value : value.slice(0, 2) : value;

    }

    useEffect(() => {
        setShowLoader(true);
        Get_Flight_List(false);
        return () => {
        }
    }, [state.Refresh_LIR_Api])

    const Controller_Get_Flight_List = async (IsBackground) => {

        let Id = await Encryptions(state.FlightId);

        let request = {
            "EFlightID": Id,
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "T",
            "AppVersion": Const.Appversion,
            "IsBackground": IsBackground
        };

        let responseJson = await props.dispatch(Auth.Get_FlightSats_LIR(request, props, setShowLoader))

        if (responseJson.IsSuccess) {

            if (responseJson.LowerDeckInfo.Compartments != null) {

                let compartmentsArray = [];

                props.dispatch(Action.SetFlightDetail(responseJson))

                let OldLIRVersion = await AsyncStorage.getItem("LirVersion");

                if (parseInt(OldLIRVersion) != responseJson.LirVersion) {
                    props.dispatch(Action.SetShow_Notification(true));
                }

                AsyncStorage.getItem("Edit_LIR").then((value) => {

                    if (value != "true") {

                        responseJson.LowerDeckInfo.Compartments.forEach((items, index) => {
                            let newDirectory = Object.values(responseJson.LowerDeckInfo.Compartments[index].Locations.reduce((acc, item) => {

                                const key = removeLastChar(item.LocationNo);

                                let suffix = 1;

                                while (acc[`${key}${suffix}`]) {
                                    suffix++;
                                }

                                let newKey = `${key}${suffix}`;

                                if (item.LocationNo.endsWith("L") || item.LocationNo.endsWith("R") || item.LocationNo.length <= 2) {
                                    newKey = `${key}L${suffix}`
                                }

                                if (!acc[newKey]) {
                                    acc[newKey] = {
                                        name: item.LocationNo, // Assign LocationNo as name
                                        Locations: [],         // Initialize Locations array
                                    };
                                }

                                if (item.LocationNo.length <= 2 || item.LocationNo.endsWith("P")) {
                                    acc[newKey].LocationNo = item;  // Assign item to LocationNo
                                } else {
                                    // Otherwise, push to Locations array
                                    acc[newKey].Locations.push(item);
                                }


                                return acc;
                            }, {}))

                            let array = newDirectory.map((item) => { return item.Locations.length == 0 ? item.LocationNo : { "RowArray": item.Locations } });

                            // Move reverse() to separate statements (Sonar recommended)
                            const reversedPallets = [...items.Pallets].reverse();
                            const reversedLocations = [...array].reverse();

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
                                Pallets: reversedPallets,
                                Locations: reversedLocations
                            }

                            compartmentsArray.push(Obj);
                        })

                        setDynamicJsonData(compartmentsArray[SelectedCompartmentIndex])
                        props.dispatch(Action.SetSelectedFlight(compartmentsArray))
                        props.dispatch(Action.SetRefresh_all_screen(new Date().getTime()));

                        setRefreshOnChange(new Date().getTime())

                    }
                })
            }
            AsyncStorage.getItem("Edit_LIR").then((value) => {
                if (value != "true") {

                    TableCreation.Delete_LandingFlightLIR_data();
                    TableCreation.Delete_LandingCompartments_data();
                    TableCreation.Delete_LandingSpecialTags_data();
                    TableCreation.Delete_LandingLocations_data();
                    TableCreation.Delete_LandingPallets_data();
                    TableCreation.Delete_LandingBaggages_data();

                    StoreData.Download_LandingFlightLIR(responseJson);
                    StoreData.Download_LandingCompartments(responseJson.LowerDeckInfo.Compartments, responseJson.FlightID);
                    StoreData.Download_LandingLocations(responseJson.LowerDeckInfo.Compartments, responseJson.FlightID);
                    StoreData.Download_LandingPallets(responseJson.LowerDeckInfo.Compartments, responseJson.FlightID);
                    StoreData.Download_LandingBaggages(responseJson.LowerDeckInfo.Baggages, responseJson.FlightID, "Lower");

                    StoreData.Delete_Extra_Record(responseJson.LowerDeckInfo.Baggages, responseJson.FlightID, "Lower")
                }
            })
            setShowLoader(false);
        }
        else {
            setShowLoader(false);
            setShowAlertTitle(responseJson.ResponseMessage != null ? responseJson.ResponseMessage : "LIR not found")
            setShowAlert(true);
        }
    }

    const Get_Flight_List = async (IsBackground) => {

        try {

            let Id = await Encryptions(state.FlightId);

            let request = {
                "EFlightID": Id,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "T",
                "AppVersion": Const.Appversion,
                "IsBackground": IsBackground
            };

            let responseJson = await props.dispatch(Auth.Get_FlightSats_LIR(request, props, setShowLoader))

            if (responseJson.IsSuccess) {

                if (responseJson.LowerDeckInfo.Compartments != null) {

                    let compartmentsArray = [];

                    const flightdetails = JSON.parse(JSON.stringify(responseJson));

                    delete flightdetails.TempValues;
                    delete flightdetails.LirLocationImages;
                    delete flightdetails.LowerDeckInfo.Baggages;

                    if (flightdetails.TopDeckInfo != null) {
                        delete flightdetails.TopDeckInfo.Baggages;
                        delete flightdetails.TopDeckInfo.BagTagList;
                    }

                    props.dispatch(Action.SetFlightDetail(flightdetails));
                    props.dispatch(Action.Set_ShowNotificationImage(responseJson.IsNotificationAlert));

                    Notifications.current = responseJson.IsNotificationAlert;

                    AsyncStorage.getItem("RoleName").then((value) => {

                        if (Rolls[value] == "Master") {
                            AsyncStorage.getItem("UpdatedOn").then((val) => {
                                if (val != null) {
                                    if (val != responseJson.UpdatedOn) {
                                        props.dispatch(Action.SetNotification_Date("CONTROLLER"));
                                        props.dispatch(Action.SetShow_Notification(true));
                                    }
                                }
                                else {
                                    AsyncStorage.setItem("UpdatedOn", responseJson.UpdatedOn)
                                }
                            })
                        }

                    })


                    let OldLIRVersion = await AsyncStorage.getItem("LirVersion");

                    if (parseInt(OldLIRVersion) != responseJson.LirVersion) {
                        props.dispatch(Action.SetNotification_Date("LIR"));
                        props.dispatch(Action.SetShow_Notification(true));
                    }

                    AsyncStorage.getItem("Edit_LIR").then((value) => {

                        if (value != "true") {

                            responseJson.LowerDeckInfo.Compartments.forEach((items, index) => {
                                let newDirectory = Object.values(responseJson.LowerDeckInfo.Compartments[index].Locations.reduce((acc, item) => {

                                    const key = removeLastChar(item.LocationNo);

                                    let suffix = 1;

                                    while (acc[`${key}${suffix}`]) {
                                        suffix++;
                                    }

                                    let newKey = `${key}${suffix}`;

                                    if (item.LocationNo.endsWith("L") || item.LocationNo.endsWith("R") || item.LocationNo.length <= 2) {
                                        newKey = `${key}L${suffix}`
                                    }

                                    if (!acc[newKey]) {
                                        acc[newKey] = {
                                            name: item.LocationNo, // Assign LocationNo as name
                                            Locations: [],         // Initialize Locations array
                                        };
                                    }

                                    if (item.LocationNo.length <= 2 || item.LocationNo.endsWith("P")) {
                                        acc[newKey].LocationNo = item;  // Assign item to LocationNo
                                    } else {
                                        // Otherwise, push to Locations array
                                        acc[newKey].Locations.push(item);
                                    }

                                    return acc;
                                }, {}))

                                let array = newDirectory.map((item, index) => { return item.Locations.length == 0 ? item.LocationNo : { "RowArray": item.Locations } });

                                // Move reverse() to separate statements (Sonar recommended)
                                const reversedPallets = [...items.Pallets].reverse();
                                const reversedLocations = [...array].reverse();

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
                                    Pallets: reversedPallets,
                                    Locations: reversedLocations
                                }

                                compartmentsArray.push(Obj);
                            })

                            setDynamicJsonData(compartmentsArray[SelectedCompartmentIndex])
                            props.dispatch(Action.SetSelectedFlight(compartmentsArray))

                            setShowView(true)
                            setRefreshOnChange(new Date().getTime())

                        }
                    })
                }

                AsyncStorage.getItem("Edit_LIR").then((value) => {
                    if (value != "true") {
                        TableCreation.Delete_LandingFlightLIR_data();
                        TableCreation.Delete_LandingCompartments_data();
                        TableCreation.Delete_LandingSpecialTags_data();
                        TableCreation.Delete_LandingLocations_data();
                        TableCreation.Delete_LandingPallets_data();
                        TableCreation.Delete_LandingBaggages_data();

                        if (Platform.OS == 'android') {
                            StoreData.Download_LandingBaggages(responseJson.LowerDeckInfo.Baggages, responseJson.FlightID, "Lower");
                            StoreData.Delete_Extra_Record(responseJson.LowerDeckInfo.Baggages, responseJson.FlightID, "Lower");

                            StoreData.Download_LandingFlightLIR(responseJson);
                            StoreData.Download_LandingCompartments(responseJson.LowerDeckInfo.Compartments, responseJson.FlightID);
                            StoreData.Download_LandingLocations(responseJson.LowerDeckInfo.Compartments, responseJson.FlightID);
                            StoreData.Download_LandingPallets(responseJson.LowerDeckInfo.Compartments, responseJson.FlightID);

                            props.dispatch(Action.SetRefresh_all_screen(new Date().getTime()));
                        }
                        else {

                            setTimeout(() => {
                                StoreData.Download_LandingFlightLIR(responseJson);
                            }, 0);

                            setTimeout(() => {
                                StoreData.Download_LandingCompartments(responseJson.LowerDeckInfo.Compartments, responseJson.FlightID);
                            }, 1000);

                            setTimeout(() => {
                                StoreData.Download_LandingLocations(responseJson.LowerDeckInfo.Compartments, responseJson.FlightID);
                            }, 3000);

                            setTimeout(() => {
                                StoreData.Download_LandingPallets(responseJson.LowerDeckInfo.Compartments, responseJson.FlightID);
                            }, 5000);

                            setTimeout(() => {
                                StoreData.Download_LandingBaggages(responseJson.LowerDeckInfo.Baggages, responseJson.FlightID, "Lower");
                            }, 7000);

                            setTimeout(() => {
                                StoreData.Delete_Extra_Record(responseJson.LowerDeckInfo.Baggages, responseJson.FlightID, "Lower")
                            }, 9000);

                        }
                    }
                })
                setShowLoader(false);
            }
            else {
                setShowLoader(false);
                setShowAlertTitle(responseJson.ResponseMessage != null ? responseJson.ResponseMessage : "LIR not found")
                setShowAlert(true);

            }
        } catch (error) {
            setShowLoader(false);
        }
        finally {
            setShowLoader(false);
        }
    }

    const Get_Compartments_db = async () => {

        db.transaction((tx) => {
            tx.executeSql(
                `SELECT * FROM FlightLIR WHERE FlightId = ${state.FlightId}`,
                [],
                async (tx, results) => {

                    const FlightLIR = results.rows.length ? results.rows.item(0) : {};

                    tx.executeSql(
                        `SELECT * FROM Compartments where FlightId = ${state.FlightId}`,
                        [],
                        async (tx, results) => {
                            let compartmentsArray = [];
                            let Compartments = [];
                            for (let i = 0; i < results.rows.length; i++) {
                                let element = results.rows.item(i);

                                let location_Promise = new Promise((resolve, reject) => {
                                    tx.executeSql(
                                        `SELECT * FROM Locations where FlightId = ${state.FlightId} and CompartmentNo = ${element.CompartmentNo} `,
                                        [],
                                        (tx, results) => {
                                            let LocationArray = [];
                                            for (let i = 0; i < results.rows.length; i++) {
                                                let location = results.rows.item(i);

                                                let SpecialTags_Promise = new Promise((resolve, reject) => {
                                                    tx.executeSql(
                                                        `SELECT * FROM SpecialTags where FlightId = '${state.FlightId}' and CompartmentNo = '${element.CompartmentNo}' and LocationNo = '${location.LocationNo}'`,

                                                        [],
                                                        (tx, results) => {
                                                            let SpecialTags = [];
                                                            for (let i = 0; i < results.rows.length; i++) {
                                                                SpecialTags.push(results.rows.item(i))
                                                            }

                                                            location.SpecialTags = SpecialTags;

                                                            resolve(true);

                                                        },
                                                        (tx, error) => {
                                                            reject(true)
                                                        }
                                                    );
                                                });

                                                if (SpecialTags_Promise) {
                                                    LocationArray.push(location)
                                                }
                                            }

                                            element.Locations = LocationArray

                                            resolve(true);

                                        },
                                        (tx, error) => {
                                            reject(false)
                                        }
                                    );
                                });

                                let pallets_Promise = new Promise((resolve, reject) => {
                                    tx.executeSql(
                                        `SELECT * FROM Pallets where FlightId = ${state.FlightId} and CompartmentNo = ${element.CompartmentNo} `,
                                        [],
                                        (tx, results) => {
                                            let PalletArray = [];
                                            for (let i = 0; i < results.rows.length; i++) {
                                                PalletArray.push(results.rows.item(i))
                                            }

                                            element.Pallets = PalletArray

                                            resolve(true);

                                        },
                                        (tx, error) => {
                                            reject(false)
                                        }
                                    );
                                });

                                if (location_Promise && pallets_Promise) {
                                    Compartments.push(element)
                                }

                            }

                            setTimeout(() => {

                                let LowerDeckInfo = { Compartments: Compartments };

                                FlightLIR.LowerDeckInfo = LowerDeckInfo;

                                Compartments.forEach((items) => {
                                    let newDirectory = Object.values(items.Locations.reduce((acc, item) => {

                                        const key = removeLastChar(item.LocationNo);

                                        let suffix = 1;

                                        while (acc[`${key}${suffix}`]) {
                                            suffix++;
                                        }

                                        let newKey = `${key}${suffix}`;

                                        if (item.LocationNo.endsWith("L") || item.LocationNo.endsWith("R") || item.LocationNo.length <= 2) {
                                            newKey = `${key}L${suffix}`
                                        }

                                        if (!acc[newKey]) {
                                            acc[newKey] = {
                                                name: item.LocationNo, // Assign LocationNo as name
                                                Locations: [],         // Initialize Locations array
                                            };
                                        }

                                        if (item.LocationNo.length <= 2 || item.LocationNo.endsWith("P")) {
                                            acc[newKey].LocationNo = item;  // Assign item to LocationNo
                                        } else {
                                            // Otherwise, push to Locations array
                                            acc[newKey].Locations.push(item);
                                        }

                                        return acc;
                                    }, {}))

                                    let array = newDirectory.map((item) => { return item.Locations.length == 0 ? item.LocationNo : { "RowArray": item.Locations } });

                                    // Move reverse() to separate statements (Sonar recommended)
                                    const reversedPallets = [...items.Pallets].reverse();
                                    const reversedLocations = [...array].reverse();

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
                                        Pallets: reversedPallets,
                                        Locations: reversedLocations
                                    }

                                    compartmentsArray.push(Obj);

                                })

                                setDynamicJsonData(compartmentsArray[SelectedCompartmentIndex])
                                props.dispatch(Action.SetSelectedFlight(compartmentsArray))
                                props.dispatch(Action.SetFlightDetail(FlightLIR))
                                props.dispatch(Action.SetRefresh_all_screen(new Date().getTime()));

                            }, 500);

                        },
                        (tx, error) => console.log(error.message)
                    );

                });

        });
    }

    useEffect(() => {
        const handleIncomingMessage = async (message) => {
            // console.log('Message received in component:', message);
            // Handle the message as needed

            let EFlightID = await Decryptions(message.EFlightID);

            if ((message.App == "W" || message.App == "M") && state.FlightId == EFlightID) {

                AsyncStorage.setItem("InProgresslocation", message.LocationNo);

                if (message.CompartmentNo == 5) {
                    props.dispatch(Action.SetRefreshInterval(new Date().getTime()));
                }
                else {
                    // Update Images
                    UpdateImages(message);
                }

                // Image Notification
                if (Notifications.current && message.LocationImage.length != 0) {

                    const id = message.LocationNo;

                    if (id && message.CompartmentNo != 5) {
                        dispatch(Action.triggerBlink(id));
                    }

                    dispatch(Action.Set_ShowNotificationDot(true));
                    setTimeout(() => {
                        Vibration.vibrate(5000); // Vibrates for 1 second
                    }, 200);
                }

            }

        };

        const connectWithRestart = async () => {
            try {
                await SignalRManager.connect(handleIncomingMessage);
            } catch (error) {

                SignalRManager.disconnect();
                setTimeout(() => {
                    SignalRManager.connect(handleIncomingMessage)
                }, 2000); // Retry after 2 seconds
            }
        };

        setTimeout(() => {
            connectWithRestart()
        }, 5000);

        // Disconnect SignalR on unmount
        return () => {
            SignalRManager.disconnect();
        };
    }, []);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            props.dispatch(Action.NetworkConnection(state.isConnected));
        });
        BackHandler.addEventListener('hardwareBackPress', handleBackButton);
        return () => {
            unsubscribe();
            BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
        }
    }, []);

    useEffect(() => {
        if (state.Refresh_local_data_array != 0) {
            Get_Compartments_db()
        }
        return () => {

        }
    }, [state.Refresh_local_data_array])

    useEffect(() => {
        setRefreshOnChange(new Date().getTime())
        return () => {

        }
    }, [state.Refresh_all_screen])

    useEffect(() => {

        if (state.refreshInterval != 1) {
            Get_Flight_List(true);
        }

        if (myinterval.current != null) {
            clearInterval(myinterval.current);
        }

        AsyncStorage.getItem("RoleName").then((value) => {

            if (Rolls[value] == "Master") {
                myinterval.current = setInterval(function () {
                    Get_Flight_List(true);
                }, (1000 * 60) * 1);
            }
            else {
                myinterval.current = setInterval(function () {
                    Controller_Get_Flight_List(true);
                }, (1000 * 60) * 1);
            }

        })

        return () => {
            clearInterval(myinterval.current);
        }

    }, [state.refreshInterval]);

    const handleBackButton = () => {
        return true;
    }

    useEffect(() => {
        setDynamicJsonData(state.SelectedFlight[SelectedCompartmentIndex])

        if (ShowView) {
            setCPT1Progress(parseFloat(Calculate_Percent(Get_Total_Location(0), Get_Loaded_Location(0))))
            setCPT2Progress(parseFloat(Calculate_Percent(Get_Total_Location(1), Get_Loaded_Location(1))))
            setCPT3Progress(parseFloat(Calculate_Percent(Get_Total_Location(2), Get_Loaded_Location(2))))
            setCPT4Progress(parseFloat(Calculate_Percent(Get_Total_Location(3), Get_Loaded_Location(3))))
            setCPT5Progress(parseFloat(Calculate_Percent(Get_Total_Location(4), Get_Loaded_Location(4))))

            setRefreshProgress(new Date().getTime());
        }
        return () => {
        }
    }, [RefreshOnChange])

    const Get_Total_Location = (cpt) => {
        try {
            const compartment =
                state.FlightDetail?.LowerDeckInfo?.Compartments?.find(
                    (c) => c.CompartmentNo === cpt + 1
                );

            if (!compartment) return 0;

            const filter_location =
                compartment.Locations?.filter(
                    (item) => item.Remarks?.length > 1
                ) || [];

            const filter_pallets =
                compartment.Pallets?.filter(
                    (item) => item.Remarks?.length > 1
                ) || [];

            const NoFitComfirm_location =
                compartment.Locations?.filter(
                    (item) =>
                        item.Remarks &&
                        (item.Remarks.toUpperCase() === "N" ||
                            item.Remarks.toUpperCase() === "X")
                ) || [];

            const NoFitComfirm_pallets =
                compartment.Pallets?.filter(
                    (item) =>
                        item.Remarks &&
                        (item.Remarks.toUpperCase() === "N" ||
                            item.Remarks.toUpperCase() === "X")
                ) || [];

            return (
                filter_location.length +
                filter_pallets.length +
                NoFitComfirm_location.length +
                NoFitComfirm_pallets.length
            );
        } catch (error) {
            // console.log(error);
            return 0;
        }
    };

    // const Get_Total_Location = (index) => {

    //     let filter_location = [];
    //     let filter_pallets = [];
    //     let NoFitComfirm_location = [];
    //     let NoFitComfirm_pallets = [];
    //     try {

    //         filter_location = state.FlightDetail.LowerDeckInfo?.Compartments[index].Locations.filter((item) => item.Remarks.length > 1);

    //         filter_pallets = state.FlightDetail.LowerDeckInfo?.Compartments[index].Pallets.filter((item) => item.Remarks.length > 1);

    //         NoFitComfirm_location = state.FlightDetail.LowerDeckInfo?.Compartments[index].Locations.filter((item) => (item.Remarks.toUpperCase() === "N" || item.Remarks.toUpperCase() === "X"));

    //         NoFitComfirm_pallets = state.FlightDetail.LowerDeckInfo?.Compartments[index].Pallets.filter((item) => (item.Remarks.toUpperCase() === "N" || item.Remarks.toUpperCase() === "X"));

    //     } catch (error) {
    //         console.log(error)
    //     }

    //     if (filter_location == undefined || filter_pallets == undefined || NoFitComfirm_location == undefined || NoFitComfirm_pallets == undefined) {
    //         return 0;
    //     }

    //     return filter_location.length + filter_pallets.length + NoFitComfirm_location.length + NoFitComfirm_pallets.length;
    // }

    // const Get_Loaded_Location = (index) => {

    //     let filter_location = [];
    //     let filter_pallets = [];
    //     let NoFitComfirm_location = [];
    //     let NoFitComfirm_pallets = [];
    //     try {

    //         filter_location = state.FlightDetail.LowerDeckInfo?.Compartments[index].Locations.filter((item) => check_true(item.IsLoaded));

    //         filter_pallets = state.FlightDetail.LowerDeckInfo?.Compartments[index].Pallets.filter((item) => check_true(item.IsLoaded));

    //         NoFitComfirm_location = state.FlightDetail.LowerDeckInfo?.Compartments[index].Locations.filter((item) => check_true(item.NoFitConfirm) && (item.Remarks.toUpperCase() === "N" || item.Remarks.toUpperCase() === "X"));

    //         NoFitComfirm_pallets = state.FlightDetail.LowerDeckInfo?.Compartments[index].Pallets.filter((item) => check_true(item.NoFitConfirm) && (item.Remarks.toUpperCase() === "N" || item.Remarks.toUpperCase() === "X"));

    //     } catch (error) {
    //         console.log(error)
    //     }

    //     if (filter_location == undefined || filter_pallets == undefined || NoFitComfirm_location == undefined || NoFitComfirm_pallets == undefined) {
    //         return 0;
    //     }

    //     return filter_location.length + filter_pallets.length + NoFitComfirm_location.length + NoFitComfirm_pallets.length;
    // }

    const Get_Loaded_Location = (cpt) => {
        try {
            const compartment =
                state.FlightDetail?.LowerDeckInfo?.Compartments?.find(
                    (c) => c.CompartmentNo === cpt + 1
                );

            if (!compartment) return 0;

            const filter_location =
                compartment.Locations?.filter(
                    (item) => check_true(item.IsLoaded)
                ) || [];

            const filter_pallets =
                compartment.Pallets?.filter(
                    (item) => check_true(item.IsLoaded)
                ) || [];

            const NoFitComfirm_location =
                compartment.Locations?.filter(
                    (item) =>
                        check_true(item.NoFitConfirm) &&
                        item.Remarks &&
                        (item.Remarks.toUpperCase() === "N" ||
                            item.Remarks.toUpperCase() === "X")
                ) || [];

            const NoFitComfirm_pallets =
                compartment.Pallets?.filter(
                    (item) =>
                        check_true(item.NoFitConfirm) &&
                        item.Remarks &&
                        (item.Remarks.toUpperCase() === "N" ||
                            item.Remarks.toUpperCase() === "X")
                ) || [];

            return (
                filter_location.length +
                filter_pallets.length +
                NoFitComfirm_location.length +
                NoFitComfirm_pallets.length
            );
        } catch (error) {
            console.log(error);
            return 0;
        }
    };

    const GotoDashboard = () => {
        props.dispatch(Action.SetRefresh_local_data_array(0));
        AsyncStorage.removeItem("UpdatedOn");
        props.navigation.reset({
            index: 0,
            routes: [{ name: 'Dashboard' }],
        });
    }

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    const Calculate_Percent = (total, loaded) => {

        let calculate = (loaded / total) * 100;

        let finalPer = 0;

        if (calculate == 100) {
            finalPer = 1;
        }
        else if (calculate < 100) {
            finalPer = "0." + parseInt(calculate);
        }

        return finalPer;
    }

    // Compartment Progress images
    const Set_image_for_cpt_1 = () => {
        let image = "";

        let calculate = (Get_Loaded_Location(0) / Get_Total_Location(0)) * 100;


        image = images.W_Comp_1_0blue;
        if (calculate > 0 && calculate <= 25) {
            image = images.W_Comp_1_25blue;
        }
        else if (calculate > 25 && calculate <= 50) {
            image = images.W_Comp_1_50blue;
        }
        else if (calculate > 50 && calculate <= 75) {
            image = images.W_Comp_1_75blue;
        }
        else if (calculate > 75 && calculate <= 100) {
            image = images.W_Comp_1_100blue;
        }
        return image;
    }

    const Set_image_for_cpt_2 = () => {
        let image = "";

        let calculate = (Get_Loaded_Location(1) / Get_Total_Location(1)) * 100;


        image = images.W_Comp_2_0blue;
        if (calculate > 0 && calculate <= 25) {
            image = images.W_Comp_2_25blue;
        }
        else if (calculate > 25 && calculate <= 50) {
            image = images.W_Comp_2_50blue;
        }
        else if (calculate > 50 && calculate <= 75) {
            image = images.W_Comp_2_75blue;
        }
        else if (calculate > 75 && calculate <= 100) {
            image = images.W_Comp_2_100blue;
        }
        return image;
    }

    const Set_image_for_cpt_3 = () => {
        let image = "";

        let calculate = (Get_Loaded_Location(2) / Get_Total_Location(2)) * 100;


        image = images.W_Comp_3_0blue;
        if (calculate > 0 && calculate <= 25) {
            image = images.W_Comp_3_25blue;
        }
        else if (calculate > 25 && calculate <= 50) {
            image = images.W_Comp_3_50blue;
        }
        else if (calculate > 50 && calculate <= 75) {
            image = images.W_Comp_3_75blue;
        }
        else if (calculate > 75 && calculate <= 100) {
            image = images.W_Comp_3_100blue;
        }
        return image;
    }

    const Set_image_for_cpt_4 = () => {
        let image = "";

        let calculate = (Get_Loaded_Location(3) / Get_Total_Location(3)) * 100;


        image = images.W_Comp_4_0blue;
        if (calculate > 0 && calculate <= 25) {
            image = images.W_Comp_4_25blue;
        }
        else if (calculate > 25 && calculate <= 50) {
            image = images.W_Comp_4_50blue;
        }
        else if (calculate > 50 && calculate <= 75) {
            image = images.W_Comp_4_75blue;
        }
        else if (calculate > 75 && calculate <= 100) {
            image = images.W_Comp_4_100blue;
        }
        return image;
    }

    const Set_image_for_cpt_5 = () => {
        let image = "";

        let calculate = (Get_Loaded_Location(4) / Get_Total_Location(4)) * 100;

        image = images.W_Comp_5_0blue;
        if (calculate > 0 && calculate <= 25) {
            image = images.W_Comp_5_25blue;
        }
        else if (calculate > 25 && calculate <= 50) {
            image = images.W_Comp_5_50blue;
        }
        else if (calculate > 50 && calculate <= 75) {
            image = images.W_Comp_5_75blue;
        }
        else if (calculate > 75 && calculate <= 100) {
            image = images.W_Comp_5_100blue;
        }
        return image;
    }

    const Navigate_To_Single_Compartment = async () => {

        let RoleName = await AsyncStorage.getItem("RoleName")

        if (Rolls[RoleName] != "Controller") {
            props.navigation.navigate("SingleCompartment")
        }
    }

    const clearChanges = () => {

        db.transaction((tx) => {
            tx.executeSql(
                "Delete from Baggages where FlightId=?",
                [state.FlightId],
                (_, resultSet1) => {
                    // Update the next row
                    tx.executeSql(
                        "Delete from Compartments where FlightId=?",
                        [state.FlightId],
                        (_, resultSet2) => {

                            // Update the next row
                            tx.executeSql(
                                "Delete from Locations where FlightId=?",
                                [state.FlightId],
                                (_, resultSet2) => {
                                    // Update the next row
                                    tx.executeSql(
                                        "Delete from Pallets where FlightId=?",
                                        [state.FlightId],
                                        (_, resultSet2) => {
                                            // Update the next row
                                            tx.executeSql(
                                                "Delete from LandingBaggages where FlightId=?",
                                                [state.FlightId],
                                                (_, resultSet2) => {
                                                    tx.executeSql(
                                                        "Delete from LandingCompartments where FlightId=?",
                                                        [state.FlightId],
                                                        (_, resultSet2) => {
                                                            tx.executeSql(
                                                                "Delete from LandingPallets where FlightId=?",
                                                                [state.FlightId],
                                                                (_, resultSet2) => {
                                                                    tx.executeSql(
                                                                        "Delete from LandingLocations where FlightId=?",
                                                                        [state.FlightId],
                                                                        (_, resultSet2) => {
                                                                            // Handle success or error if necessary

                                                                            props.dispatch(Action.SetSubmitFlag(true))
                                                                            setShowCustomAlertPopup(false);
                                                                            setAlertTitle("")

                                                                        },
                                                                        error => {
                                                                            console.log('Error updating second row');
                                                                        }
                                                                    );
                                                                },
                                                                error => {
                                                                    console.log('Error updating second row');
                                                                }
                                                            );
                                                        },
                                                        error => {
                                                            console.log('Error updating second row');
                                                        }
                                                    );
                                                },
                                                error => {
                                                    console.log('Error updating second row');
                                                }
                                            );
                                        },
                                        error => {
                                            console.log('Error updating second row');
                                        }
                                    );
                                },
                                error => {
                                    console.log('Error updating second row');
                                }
                            );

                        },
                        error => {
                            console.log('Error updating second row');
                        }
                    );
                },
                error => {
                    console.log('Error updating first row');
                }
            );
        });


    }

    const RollbackChanges = async () => {

        let Id = await Encryptions(state.FlightId);
        let LR = await Encryptions(state.FlightDetail.LirVersion);
        let Fnumber = await Encryptions(state.FlightDetail.FlightNo);
        let Fdate = await Encryptions(state.FlightDetail.FlightDate);

        let request = {
            "Action": "RollBack",
            "FlightNo": Fnumber,
            "FlightDate": Fdate,
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "T",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LR
        };

        setShowLoader(true)
        props.dispatch(Auth.ControllerOperationSubmit(request, props, setShowLoader, onSuccess, setAlertTitle, setShowAlert, setShowAlertTitle));
    }

    const onSuccess = () => {
        props.dispatch(Action.SetSubmitFlag(true))
        clearChanges()
    }

    const UpdateImages = async (EmployeID, bypass) => {

        const { FlightID, CompartmentNo, LocationImage, LocationNo } = EmployeID;

        let PendingImages = EmployeID.LocationImage.filter((item) => item.ImageStatus == 1);
        let ApprovedImages = EmployeID.LocationImage.filter((item) => item.ImageStatus == 3);
        let RejectedImages = EmployeID.LocationImage.filter((item) => item.ImageStatus == 2);

        let query = ``;

        if (LocationNo.slice(-1) == "P" && state.FlightDetail.LirSource != "TXT" && bypass == undefined) {
            query = `UPDATE Pallets SET IsLoaded = CASE WHEN LENGTH(Remarks) > 1 THEN '${true}' ELSE IsLoaded END, IsLocked = '${LocationImage.length == 0 ? false : PendingImages.length > 0 ? false : true}', UpdatedOn = '${moment().utc().format("YYYY-MM-DD HH:mm:ss")}', NoFitConfirm = CASE WHEN LENGTH(Remarks) = 1 THEN '${true}' ELSE NoFitConfirm END, LocationImage = '${LocationImage.length}', PendingImages = '${PendingImages.length}', IsManualLoading = 'true', ApprovedImages = '${ApprovedImages.length}', RejectedImages = '${RejectedImages.length}' WHERE LocationNo = '${LocationNo}' AND FlightId = '${FlightID}' AND CompartmentNo = '${CompartmentNo}'`;
        }
        else {
            query = `UPDATE Locations SET IsLoaded = CASE WHEN LENGTH(Remarks) > 1 THEN '${true}' ELSE IsLoaded END, IsLocked = '${LocationImage.length == 0 ? false : PendingImages.length > 0 ? false : true}', UpdatedOn = '${moment().utc().format("YYYY-MM-DD HH:mm:ss")}', NoFitConfirm = CASE WHEN LENGTH(Remarks) = 1 THEN '${true}' ELSE NoFitConfirm END, LocationImage = '${LocationImage.length}', PendingImages = '${PendingImages.length}', IsManualLoading = 'true', ApprovedImages = '${ApprovedImages.length}', RejectedImages = '${RejectedImages.length}' WHERE LocationNo = '${LocationNo}' AND FlightID = '${FlightID}' AND CompartmentNo = '${CompartmentNo}'`;
        }

        db.transaction(function (tx) {

            tx.executeSql(
                query,
                [],
                (tx, results) => {

                    if (results.rowsAffected > 0) {

                        AsyncStorage.removeItem("InProgresslocation")
                        Get_Compartments_db();

                    }
                    else {

                        if (LocationNo.slice(-1) == "P") {
                            UpdateImages(EmployeID, true);
                        }
                    }
                },
                (tx, error) => {
                    console.log('Updation UpdateImages error');
                }
            );

        });

    }

    const GetNotificationList = async (setloader) => {
        setloader(true)

        let Id = await Encryptions(state.FlightId);
        let LR = await Encryptions(state.FlightDetail.LirVersion);

        let request = {
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "T",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LR
        };

        let responseJson = await props.dispatch(Auth.GetFlightUserNotifications(request, props, setloader));

        if (responseJson.IsSuccess && responseJson.ObjFlightUserNotifications != null) {
            setloader(false);
            setNotificationList(responseJson.ObjFlightUserNotifications);
            dispatch(Action.Set_ImageNotificationMessage("Notification"));
        }
        else {
            setloader(false);
            setShowAlertTitle("Not found notification");
            setShowAlert(true);
        }

    }

    const ReadNotification = async (item) => {

        dispatch(Action.Set_ImageNotificationMessage(""));
        dispatch(Action.Set_ShowNotificationDot(false));

        if (item.IsRead) {
            NavigateOnNotification(item);
            return;
        }

        setShowLoader(true)

        let Id = await Encryptions(state.FlightId);
        let LR = await Encryptions(state.FlightDetail.LirVersion);

        let request = {
            "NotificationID": item.NotificationID,
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "T",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LR
        };

        let responseJson = await props.dispatch(Auth.UpdateFlightUserNotifications(request, props, setShowLoader));

        if (responseJson.IsSuccess) {
            setShowLoader(false);
            NavigateOnNotification(item)

        }
        else {
            setShowLoader(false);
            setShowAlertTitle(responseJson.ResponseMessage);
            setShowAlert(true);
        }
    }

    const NavigateOnNotification = (item) => {
        dispatch(Action.SetSelectedCompartment(item.CompartmentNo - 1));
        props.navigation.push("SingleCompartment");
    }

    const onRefresh = () => {
        GetNotificationList(setRefreshing);
    }

    const onRefreshapi = useCallback(() => {
        setRefreshingapi(true);

        props.dispatch(Action.SetRefreshInterval(new Date().getTime()));

        // Simulate API or data reload
        setTimeout(() => {
            setRefreshingapi(false);
        }, 3000);
    }, []);

    return (
        <View style={{ flex: 1, backgroundColor: colors.white }} >

            <View style={{ height: Platform.OS == 'android' ? 0 : STATUSBAR_HEIGHT, }}>
                <SafeAreaView >
                    <StatusBar hidden={true} barStyle='dark-content' backgroundColor={colors.white} animated={true} />
                </SafeAreaView>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false} contentContainerStyle={{ flex: 1, justifyContent: 'center', alignItems: 'center', }}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshingapi}
                        onRefresh={onRefreshapi}
                        colors={[colors.DotActive]} // optional: Android spinner color
                        tintColor={colors.DotActive}  // optional: iOS spinner color
                        title="Refreshing..." // optional
                    />
                }
            >

                <ImageBackground
                    // source={images.login_bg} 
                    resizeMode='stretch' style={{ height: screenHeight, width: screenWidth, }} >

                    {ShowView ?

                        <View style={{ flex: 1, width: "100%" }} >

                            <View style={{ overflow: 'hidden', flexDirection: 'row', justifyContent: 'space-between', borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 10, }}>

                                <View style={{ backgroundColor: colors.primaryopacity77, justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 7 }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>{state.FlightDetail.AirlineName}</Text>

                                    <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.white, }}>Loading Instruction Report</Text>

                                </View>

                                <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{state.FlightDetail.FlightNo}</Text>

                                </View>

                                <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{state.FlightDetail.RegNo}</Text>

                                </View>

                                <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("DD MMM, YYYY").toString()}</Text>

                                </View>

                                <View style={{ paddingHorizontal: 8, paddingVertical: 7, alignItems: 'center' }}>

                                    <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.primary, }}>EX</Text>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{state.FlightDetail.Origin}</Text>

                                </View>

                                <View style={{ paddingHorizontal: 8, paddingVertical: 7, alignItems: 'center' }}>

                                    <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.primary, }}>EDNO</Text>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{state.FlightDetail.LirVersion}</Text>

                                </View>

                                <View style={{ paddingHorizontal: 8, paddingVertical: 7, }}>

                                    <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.primary, }}>Prepared by</Text>

                                    <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', color: colors.primary, }}>{Decryptions(state.FlightDetail.PreparedBy)}</Text>

                                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                            <Text style={{ fontSize: FontSize.Size11, fontWeight: '300', color: colors.primary, }}>Time:</Text>

                                            <Text style={{ fontSize: FontSize.Size11, fontWeight: '700', color: colors.primary, }}> {state.FlightDetail.PreparedTime}</Text>

                                        </View>

                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                            <Text style={{ fontSize: FontSize.Size11, fontWeight: '300', color: colors.primary, }}>Time Sent:</Text>

                                            <Text style={{ fontSize: FontSize.Size11, fontWeight: '700', color: colors.primary, }}> {state.FlightDetail.PreparedTimeSent}</Text>

                                        </View>

                                    </View>

                                </View>

                                <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{state.FlightDetail.AircraftType}</Text>

                                </View>

                                <View style={{ paddingHorizontal: 8, paddingVertical: 7, marginRight: 15 }}>

                                    <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.primary, }}>DECK</Text>

                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.primary, }}>{state.FlightDetail.Deck}</Text>

                                </View>

                            </View>

                            <View style={{ flexDirection: 'row', zIndex: 1, paddingHorizontal: 16, marginTop: 5, justifyContent: 'space-between', alignItems: 'center' }}>

                                <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                    <TouchableOpacity activeOpacity={0.8} onPress={() => {
                                        if (state.SubmitFlag) {
                                            dispatch(Action.Set_ShowNotificationDot(false));
                                            GotoDashboard()
                                        }
                                        else {
                                            setAlertTitle("You Have Unsubmitted Changes, Do You Still Want To Go Back?\n(going Back will clear all the current changes)")
                                            setShowCustomAlertPopup(true)
                                        }


                                    }} style={{ flexDirection: 'row', alignItems: 'center', zIndex: 1 }} >

                                        <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, marginRight: 5 }} />

                                        <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.primary, marginTop: -1.5 }}>Flight Selection</Text>

                                    </TouchableOpacity>

                                    {state.ShowNotificationImage &&
                                        <TouchableOpacity activeOpacity={1} onPress={() => { GetNotificationList(setShowLoader) }} style={{ padding: 6, marginLeft: 8, zIndex: 0 }}>

                                            <MaterialCommunityIcons name='bell' size={FontSize.Size20} color={colors.RED} />

                                            {state.ShownotificationDot && <View style={{ height: 10, width: 10, borderRadius: 5, backgroundColor: colors.PartialReadback, position: 'absolute', top: 5, right: 5, zIndex: 2 }} />}

                                        </TouchableOpacity>
                                    }
                                </View>


                                <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: '24%' }}>

                                    <TouchableOpacity activeOpacity={1} onPress={() => { props.navigation.navigate("AllCompartment") }} style={{ marginLeft: 10, paddingVertical: 5 }}>

                                        <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', textDecorationLine: 'underline', color: colors.RED, }}>All Compartments</Text>

                                    </TouchableOpacity>

                                </View>

                            </View>

                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

                                <View style={{ width: '75%' }}>

                                    <ImageBackground source={images.EmptyPlane} resizeMode='contain' style={{ marginTop: -32, height: screenHeight - 156, width: '100%', justifyContent: 'center', alignItems: 'center', }}>

                                        <View style={{ height: "12%", marginTop: Platform.OS == "ios" ? '7.7%' : '6%', marginLeft: Platform.OS == "ios" ? '17.6%' : '14.5%', transform: [{ rotate: Platform.OS == 'android' ? "30deg" : "29.5deg" }], width: Platform.OS == "ios" ? screenWidth / 2.02 : "53%", backgroundColor: 'rgba(0,0,0,0)', overflow: 'hidden', }}>

                                            <View style={{ height: "100%", marginLeft: Platform.OS == 'android' ? '-2.6%' : '-0.8%', width: "100%", flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', transform: [{ rotate: "0deg" }], backgroundColor: 'rgba(0, 0, 0, 0)', }}>

                                                <TouchableOpacity activeOpacity={0.9} disabled={Get_Total_Location(4) == 0} onPress={() => {
                                                    props.dispatch(Action.SetSelectedCompartment(4));
                                                    Navigate_To_Single_Compartment()
                                                }} style={{ height: '100%', width: '20%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "0.7%" }}>

                                                    <Image key={RefreshProgress} source={Set_image_for_cpt_5()} style={{ height: "100%", width: "130%", resizeMode: 'contain', transform: [{ rotate: "-3deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                                </TouchableOpacity>

                                                <TouchableOpacity activeOpacity={0.9} disabled={Get_Total_Location(3) == 0} onPress={() => {
                                                    props.dispatch(Action.SetSelectedCompartment(3));
                                                    Navigate_To_Single_Compartment()
                                                }} style={{ height: '100%', width: '20%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "0.7%" }}>

                                                    <Image key={RefreshProgress} source={Set_image_for_cpt_4()} style={{ height: "100%", width: "130%", resizeMode: 'contain', transform: [{ rotate: "-3deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                                </TouchableOpacity>

                                                <TouchableOpacity activeOpacity={0.9} disabled={Get_Total_Location(2) == 0} onPress={() => {
                                                    props.dispatch(Action.SetSelectedCompartment(2));
                                                    Navigate_To_Single_Compartment()
                                                }} style={{ height: '100%', width: '20%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "0.7%" }}>

                                                    <Image key={RefreshProgress} source={Set_image_for_cpt_3()} style={{ height: "100%", width: "130%", resizeMode: 'contain', transform: [{ rotate: "-3deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                                </TouchableOpacity>

                                                <TouchableOpacity activeOpacity={0.9} disabled={Get_Total_Location(1) == 0} onPress={() => {
                                                    props.dispatch(Action.SetSelectedCompartment(1));
                                                    Navigate_To_Single_Compartment()
                                                }} style={{ height: '100%', width: '20%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "0.7%" }}>

                                                    <Image key={RefreshProgress} source={Set_image_for_cpt_2()} style={{ height: "100%", width: "130%", resizeMode: 'contain', transform: [{ rotate: "-3deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                                </TouchableOpacity>

                                                <TouchableOpacity activeOpacity={0.9} disabled={Get_Total_Location(0) == 0} onPress={() => {
                                                    props.dispatch(Action.SetSelectedCompartment(0));
                                                    Navigate_To_Single_Compartment()
                                                }} style={{ height: '120%', width: '20%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "0.7%" }}>

                                                    <Image key={RefreshProgress} source={Set_image_for_cpt_1()} style={{ height: "100%", width: "130%", resizeMode: 'contain', transform: [{ rotate: "-3deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                                </TouchableOpacity>

                                            </View>

                                        </View>

                                    </ImageBackground>

                                </View>

                                <View style={{ width: '20%', marginTop: -23, marginRight: '2.4%' }}>

                                    <View style={{ width: '100%', borderRadius: 10, borderColor: colors.InputBorder, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 8, alignItems: 'center', backgroundColor: colors.grayopacity3 }}>

                                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, marginTop: 0 }}>Loading Progress</Text>

                                        <View style={{ width: '100%', marginTop: 6, }}>

                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '700', color: colors.primary, }}>Compartment 1</Text>

                                                <ProgressBar key={RefreshProgress} style={{ height: 4, width: 40, borderRadius: 10, backgroundColor: colors.InputBorder }} progress={CPT1Progress} color={colors.ProgressGreen} />

                                            </View>

                                            <View style={{ marginTop: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 2.5 }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>Loading Location</Text>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{Get_Total_Location(0)}</Text>

                                            </View>

                                            <View style={{ marginTop: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 2.5 }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>Loaded Location</Text>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{Get_Loaded_Location(0)}</Text>

                                            </View>

                                        </View>

                                        <View style={{ height: 1, borderRadius: 3, backgroundColor: colors.InputBorder, width: '104%', marginTop: 5, }} />

                                        <View style={{ width: '100%', marginTop: 3, }}>

                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '700', color: colors.primary, }}>Compartment 2</Text>

                                                <ProgressBar key={RefreshProgress} style={{ height: 4, width: 40, borderRadius: 10, backgroundColor: colors.InputBorder }} progress={CPT2Progress} color={colors.ProgressGreen} />

                                            </View>

                                            <View style={{ marginTop: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 2.5 }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>Loading Location</Text>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{Get_Total_Location(1)}</Text>

                                            </View>

                                            <View style={{ marginTop: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 2.5 }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>Loaded Location</Text>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{Get_Loaded_Location(1)}</Text>

                                            </View>

                                        </View>

                                        <View style={{ height: 1, borderRadius: 3, backgroundColor: colors.InputBorder, width: '104%', marginTop: 5, }} />

                                        <View style={{ width: '100%', marginTop: 3, }}>

                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '700', color: colors.primary, }}>Compartment 3</Text>

                                                <ProgressBar key={RefreshProgress} style={{ height: 4, width: 40, borderRadius: 10, backgroundColor: colors.InputBorder }} progress={CPT3Progress} color={colors.ProgressGreen} />

                                            </View>

                                            <View style={{ marginTop: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 2.5 }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>Loading Location</Text>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{Get_Total_Location(2)}</Text>

                                            </View>

                                            <View style={{ marginTop: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 2.5 }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>Loaded Location</Text>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{Get_Loaded_Location(2)}</Text>

                                            </View>

                                        </View>

                                        <View style={{ height: 1, borderRadius: 3, backgroundColor: colors.InputBorder, width: '104%', marginTop: 5, }} />

                                        <View style={{ width: '100%', marginTop: 3, }}>

                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '700', color: colors.primary, }}>Compartment 4</Text>

                                                <ProgressBar key={RefreshProgress} style={{ height: 4, width: 40, borderRadius: 10, backgroundColor: colors.InputBorder }} progress={CPT4Progress} color={colors.ProgressGreen} />

                                            </View>

                                            <View style={{ marginTop: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 2.5 }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>Loading Location</Text>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{Get_Total_Location(3)}</Text>

                                            </View>

                                            <View style={{ marginTop: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 2.5 }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>Loaded Location</Text>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{Get_Loaded_Location(3)}</Text>

                                            </View>

                                        </View>

                                        <View style={{ height: 1, borderRadius: 3, backgroundColor: colors.InputBorder, width: '104%', marginTop: 5, }} />

                                        <View style={{ width: '100%', marginTop: 3, }}>

                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '700', color: colors.primary, }}>Compartment 5</Text>

                                                <ProgressBar key={RefreshProgress} style={{ height: 4, width: 40, borderRadius: 10, backgroundColor: colors.InputBorder }} progress={CPT5Progress} color={colors.ProgressGreen} />

                                            </View>

                                            <View style={{ marginTop: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 2.5 }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>Loading Location</Text>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{Get_Total_Location(4)}</Text>

                                            </View>

                                            <View style={{ marginTop: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 2.5 }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>Loaded Location</Text>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{Get_Loaded_Location(4)}</Text>

                                            </View>

                                        </View>

                                    </View>

                                </View>

                            </View>

                            <View style={{ marginHorizontal: 20, marginTop: -20, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 10, backgroundColor: colors.grayopacity3 }}>

                                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: -1, justifyContent: 'space-between' }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, marginLeft: 12, paddingVertical: 5 }}>Locking Status</Text>

                                </View>

                                <View style={{ marginTop: -1, width: '100%', height: 1, backgroundColor: colors.InputBorder }} />

                                <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 5 }}>

                                    <View style={{}}>

                                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', alignSelf: 'flex-start', color: colors.primary, marginLeft: 12, marginRight: 15 }}>L</Text>

                                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', alignSelf: 'flex-end', color: colors.primary, marginLeft: 12, marginRight: 15, marginTop: 10 }}>R</Text>

                                    </View>

                                    {state.FlightDetail.AircraftType == "A321-231C" ?
                                        <A321_231
                                            navigation={props.navigation}
                                            DynamicJsonData={DynamicJsonData}
                                            RefreshOnChange={RefreshOnChange}
                                            SelectedCompartmentIndex={SelectedCompartmentIndex} />
                                        :
                                        state.FlightDetail.AircraftType == "A321-231E" ?
                                            <A321_231
                                                navigation={props.navigation}
                                                DynamicJsonData={DynamicJsonData}
                                                RefreshOnChange={RefreshOnChange}
                                                SelectedCompartmentIndex={SelectedCompartmentIndex} />
                                            :
                                            state.FlightDetail.AircraftType == "A350-900" ?
                                                <A350900
                                                    navigation={props.navigation}
                                                    DynamicJsonData={DynamicJsonData}
                                                    RefreshOnChange={RefreshOnChange}
                                                    SelectedCompartmentIndex={SelectedCompartmentIndex} />
                                                :
                                                state.FlightDetail.AircraftType == "A350 941 PAX" ?
                                                    <A350941PAX
                                                        navigation={props.navigation}
                                                        DynamicJsonData={DynamicJsonData}
                                                        RefreshOnChange={RefreshOnChange}
                                                        SelectedCompartmentIndex={SelectedCompartmentIndex} />
                                                    :
                                                    state.FlightDetail.AircraftType == "A330-300" ?
                                                        <A330300
                                                            navigation={props.navigation}
                                                            DynamicJsonData={DynamicJsonData}
                                                            RefreshOnChange={RefreshOnChange}
                                                            SelectedCompartmentIndex={SelectedCompartmentIndex} />
                                                        :
                                                        state.FlightDetail.AircraftType == "777-300ER" ?
                                                            <E777300ER
                                                                navigation={props.navigation}
                                                                DynamicJsonData={DynamicJsonData}
                                                                RefreshOnChange={RefreshOnChange}
                                                                SelectedCompartmentIndex={SelectedCompartmentIndex} />
                                                            :
                                                            state.FlightDetail.AircraftType == "B777-200ERA" ?
                                                                <B777_200ERA
                                                                    navigation={props.navigation}
                                                                    DynamicJsonData={DynamicJsonData}
                                                                    RefreshOnChange={RefreshOnChange}
                                                                    SelectedCompartmentIndex={SelectedCompartmentIndex} />
                                                                :
                                                                state.FlightDetail.AircraftType == "B777-200ERB" ?
                                                                    <B777_200ERB
                                                                        navigation={props.navigation}
                                                                        DynamicJsonData={DynamicJsonData}
                                                                        RefreshOnChange={RefreshOnChange}
                                                                        SelectedCompartmentIndex={SelectedCompartmentIndex} />
                                                                    :
                                                                    state.FlightDetail.AircraftType == "B777 200EA" ?
                                                                        <B777_200EA
                                                                            navigation={props.navigation}
                                                                            DynamicJsonData={DynamicJsonData}
                                                                            RefreshOnChange={RefreshOnChange}
                                                                            SelectedCompartmentIndex={SelectedCompartmentIndex} />
                                                                        :
                                                                        state.FlightDetail.AircraftType == "A321-231" ?
                                                                            <A321_231
                                                                                navigation={props.navigation}
                                                                                DynamicJsonData={DynamicJsonData}
                                                                                RefreshOnChange={RefreshOnChange}
                                                                                SelectedCompartmentIndex={SelectedCompartmentIndex} />
                                                                            :
                                                                            state.FlightDetail.AircraftType == "A321-271N" ?
                                                                                <A321_271N
                                                                                    navigation={props.navigation}
                                                                                    DynamicJsonData={DynamicJsonData}
                                                                                    RefreshOnChange={RefreshOnChange}
                                                                                    SelectedCompartmentIndex={SelectedCompartmentIndex} />
                                                                                :
                                                                                <ComanView
                                                                                    navigation={props.navigation}
                                                                                    DynamicJsonData={DynamicJsonData}
                                                                                    RefreshOnChange={RefreshOnChange}
                                                                                    SelectedCompartmentIndex={SelectedCompartmentIndex} />
                                    }

                                </View>

                            </View>

                        </View>
                        :
                        <View style={{ flex: 1, width: "100%" }} >

                            <View style={{ overflow: 'hidden', flexDirection: 'row', justifyContent: 'space-between', borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 10, }}>

                                <View style={{ backgroundColor: colors.primaryopacity77, justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 7 }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}></Text>

                                    <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.white, }}>Loading Instruction Report</Text>

                                </View>

                                <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.black, }}></Text>

                                </View>

                                <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.black, }}></Text>

                                </View>

                                <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.black, }}></Text>

                                </View>

                                <View style={{ paddingHorizontal: 8, paddingVertical: 7, alignItems: 'center' }}>

                                    <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.black, }}>EX</Text>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.black, }}></Text>

                                </View>

                                <View style={{ paddingHorizontal: 8, paddingVertical: 7, alignItems: 'center' }}>

                                    <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.black, }}>EDNO</Text>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.black, }}></Text>

                                </View>

                                <View style={{ paddingHorizontal: 8, paddingVertical: 7, }}>

                                    <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.black, }}>Prepared by</Text>

                                    <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', color: colors.black, }}></Text>

                                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                            <Text style={{ fontSize: FontSize.Size11, fontWeight: '300', color: colors.black, }}>Time:</Text>

                                            <Text style={{ fontSize: FontSize.Size11, fontWeight: '700', color: colors.black, }}></Text>

                                        </View>

                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                            <Text style={{ fontSize: FontSize.Size11, fontWeight: '300', color: colors.black, }}>Time Sent:</Text>

                                            <Text style={{ fontSize: FontSize.Size11, fontWeight: '700', color: colors.black, }}></Text>

                                        </View>

                                    </View>

                                </View>

                                <View style={{ paddingHorizontal: 8, paddingVertical: 7, }}>

                                    <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.black, }}></Text>

                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.black, }}></Text>

                                    <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.black, }}></Text>

                                </View>

                                <View style={{ paddingHorizontal: 8, paddingVertical: 7, marginRight: 15 }}>

                                    <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.black, }}>DECK</Text>

                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.black, }}></Text>

                                </View>

                            </View>

                            <View style={{ flexDirection: 'row', zIndex: 1, paddingHorizontal: 16, marginTop: 5, justifyContent: 'space-between', alignItems: 'center' }}>

                                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                                    if (state.SubmitFlag)
                                        GotoDashboard()
                                    else {
                                        setAlertTitle("You Have Unsubmitted Changes, Do You Still Want To Go Back?\n(going Back will clear all the current changes)")
                                        setShowCustomAlertPopup(true)
                                    }

                                }} style={{ flexDirection: 'row', alignItems: 'center', zIndex: 1 }} >

                                    <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, marginRight: 5 }} />

                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.primary, marginTop: -1.5 }}>Flight Selection</Text>

                                </TouchableOpacity>

                                <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: '26.5%' }}>

                                </View>

                            </View>

                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

                                <View style={{ width: '75%', }}>

                                </View>

                                <View style={{ width: '20%', marginTop: -23, marginRight: '2.4%' }}>

                                </View>

                            </View>

                        </View>
                    }

                </ImageBackground>

            </ScrollView >


            {state.ImageNotificationMessage != "" &&
                <ImageNotificationPopup
                    data={NotificationList}
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    onPress={(item) => { ReadNotification(item) }}
                />}

            {state.Show_Notification && <NotificationPopup />}

            {ShowCustomAlertPopup &&
                <CustomAlertpopup
                    Title={alerttitle == "" ? "alerttitle FV" : alerttitle}
                    ongoBackPress={() => {
                        RollbackChanges()

                    }}
                    type="unsubback"
                    Close={() => {
                        setShowCustomAlertPopup(false);
                        setAlertTitle("")
                    }}
                    onPress={() => {
                        setShowCustomAlertPopup(false);
                        setAlertTitle("")
                    }} />
            }

            {(ShowAlert && ShowAlertTitle !== "") &&
                <Alertpopup
                    Title={ShowAlertTitle}
                    ShowOk={true}
                    Close={() => {
                        setShowAlertTitle("")
                        setShowAlert(false)
                    }}
                    onPress={() => {
                        setShowAlertTitle("")
                        setShowAlert(false)
                    }} />
            }

            {ShowLoader && <Loader visible={ShowLoader} />}

        </View >
    )
}

export default connect()(FlightView);
