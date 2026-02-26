import {
    ImageBackground, BackHandler, Text, TouchableOpacity,
    View, Platform, SafeAreaView, StatusBar, Dimensions, Image,
    Vibration,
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
import Alertpopup from '../Component/Alertpopup';
import ImageNotificationPopup from '../Component/ImageNotificationPopup';
import SignalRManager from '../../Utility/SignalRManager';
import { Rolls } from '../../Utility/Rollids';
import { Decryptions, Encryptions } from '../../Utility/Encryption';

const NarrowBody_FlightView = (props) => {
    const state = useSelector(state => state);
    const dispatch = useDispatch();

    const [ShowLoader, setShowLoader] = useState(false);
    const [CPT1Progress, setCPT1Progress] = useState(0);
    const [CPT2Progress, setCPT2Progress] = useState(0);
    const [CPT3Progress, setCPT3Progress] = useState(0);
    const [CPT4Progress, setCPT4Progress] = useState(0);

    const [ShowAlert, setShowAlert] = useState(false);
    const [ShowAlertTitle, setShowAlertTitle] = useState("");

    const [ShowView, setShowView] = useState(false);

    const [RefreshOnChange, setRefreshOnChange] = useState(0);
    const [RefreshProgress, setRefreshProgress] = useState(0);

    const [NotificationList, setNotificationList] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const Notifications = useRef(false);

    const myinterval = useRef(null);

    const [refreshingapi, setRefreshingapi] = useState(false);

    const removeLastChar = (value) => {

        return value.length > 2 ? value.slice(0, 2) : value;

    }

    const UpdateImages = async (EmployeID) => {

        const { EFlightID, ECompartmentNo, LocationImage, LocationNo } = EmployeID;

        let LocationsNo = await Decryptions(LocationNo);
        let EFID = await Decryptions(EFlightID);
        let ECNo = await Decryptions(ECompartmentNo);

        let PendingImages = EmployeID.LocationImage.filter((item) => item.ImageStatus == 1);
        let ApprovedImages = EmployeID.LocationImage.filter((item) => item.ImageStatus == 3);
        let RejectedImages = EmployeID.LocationImage.filter((item) => item.ImageStatus == 2);

        let query = `UPDATE Locations SET IsLoaded = CASE WHEN LENGTH(Remarks) > 1 THEN '${true}' ELSE IsLoaded END, UpdatedOn = '${moment().utc().format("YYYY-MM-DD HH:mm:ss")}', NoFitConfirm = CASE WHEN LENGTH(Remarks) = 1 THEN '${true}' ELSE NoFitConfirm END, LocationImage = '${LocationImage.length}', PendingImages = '${PendingImages.length}', ApprovedImages = '${ApprovedImages.length}', RejectedImages = '${RejectedImages.length}' WHERE LocationNo = '${LocationsNo}' AND FlightID = '${EFID}' AND CompartmentNo = '${ECNo}'`;

        db.transaction(function (tx) {

            tx.executeSql(
                query,
                [],
                (tx, results) => {
                    if (results.rowsAffected > 0) {
                        Get_Compartments_db();
                    }
                    else {
                        console.log('Failed UpdateImages Updation.');
                    }
                },
                (tx, error) => {
                    console.log('Updation UpdateImages error');
                }
            );

        });

    }

    const Get_Flight_List = async (IsBackground) => {

        let Id = await Encryptions(state.FlightId);

        let request = {
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "T",
            "EFlightID": Id,
            "AppVersion": Const.Appversion,
            "IsBackground": IsBackground
        };

        let responseJson = await props.dispatch(Auth.Get_FlightSats_LIR(request, props, setShowLoader))

        if (responseJson.IsSuccess) {

            if (responseJson.LowerDeckInfo.Compartments != null) {

                let compartmentsArray = [];

                props.dispatch(Action.SetFlightDetail(responseJson));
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
                                if (!acc[removeLastChar(item.LocationNo)]) acc[removeLastChar(item.LocationNo)] = {
                                    name: item.LocationNo,
                                    Locations: [],
                                };
                                if (item.LocationNo.length <= 2) {
                                    acc[removeLastChar(item.LocationNo)].LocationNo = item;
                                }
                                else
                                    acc[removeLastChar(item.LocationNo)].Locations.push(item);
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

                        props.dispatch(Action.SetSelectedFlight(compartmentsArray))

                        setShowView(true)
                        setRefreshOnChange(new Date().getTime())
                    }
                })
            }

            AsyncStorage.getItem("Edit_LIR").then((value) => {
                if (value != "true") {
                    StoreData.Delete_Extra_Record(responseJson.LowerDeckInfo.Baggages, responseJson.FlightID, "Lower")
                    StoreData.Download_LandingBaggages(responseJson.LowerDeckInfo.Baggages, responseJson.FlightID, "Lower");

                    props.dispatch(Action.SetRefresh_all_screen(new Date().getTime()));

                    TableCreation.Delete_LandingFlightLIR_data();
                    TableCreation.Delete_LandingCompartments_data();
                    TableCreation.Delete_LandingSpecialTags_data();
                    TableCreation.Delete_LandingLocations_data();
                    TableCreation.Delete_LandingBaggages_data();

                    TableCreation.Delete_LandingBagTag_data();

                    StoreData.Download_LandingFlightLIR(responseJson);
                    StoreData.Download_LandingCompartments(responseJson.LowerDeckInfo.Compartments, responseJson.FlightID);
                    StoreData.Download_LandingLocations(responseJson.LowerDeckInfo.Compartments, responseJson.FlightID);
                }
            })
            setShowLoader(false);
        }
        else {
            setShowLoader(false);
            setShowAlertTitle(responseJson.ResponseMessage)
            setShowAlert(true)

        }
    }

    const Get_Compartments_db = async () => {
        db.transaction((tx) => {
            tx.executeSql(
                `SELECT * FROM FlightLIR WHERE FlightId = ${state.FlightId}`,
                [],
                async (tx, results) => {
                    let FlightLIR = {};
                    for (let i = 0; i < results.rows.length; i++) {
                        FlightLIR = results.rows.item(i);
                    }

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
                                                LocationArray.push(results.rows.item(i))
                                            }

                                            element.Locations = LocationArray

                                            resolve(true);

                                        },
                                        (tx, error) => {
                                            reject(false);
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
                                            reject(false);
                                        }
                                    );
                                });

                                if (location_Promise && pallets_Promise) {
                                    Compartments.push(element)
                                }

                            }

                            setTimeout(() => {

                                let LowerDeckInfo = { Compartments: Compartments, BagTagList: [] };

                                FlightLIR.LowerDeckInfo = LowerDeckInfo;

                                props.dispatch(Action.SetFlightDetail(FlightLIR))

                                Compartments.forEach((items) => {
                                    let newDirectory = Object.values(items.Locations.reduce((acc, item) => {
                                        if (!acc[removeLastChar(item.LocationNo)]) acc[removeLastChar(item.LocationNo)] = {
                                            name: item.LocationNo,
                                            Locations: [],
                                        };

                                        if (item.LocationNo.length <= 2) {
                                            acc[removeLastChar(item.LocationNo)].LocationNo = item;
                                        }
                                        else
                                            acc[removeLastChar(item.LocationNo)].Locations.push(item);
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

                                props.dispatch(Action.SetSelectedFlight(compartmentsArray))
                                props.dispatch(Action.SetRefresh_all_screen(new Date().getTime()));

                            }, 1000);

                        },
                        (tx, error) => console.log("error")
                    );

                });


        });
    }

    useEffect(() => {
        const handleIncomingMessage = async (message) => {
            // Handle the message as needed

            let EFlightID = await Decryptions(message.EFlightID);

            if ((message.App == "W" || message.App == "M") && state.FlightId == EFlightID) {

                let LNo = await Decryptions(message.LocationNo);

                props.dispatch(Action.SetRefreshInterval(new Date().getTime()));

                AsyncStorage.setItem("InProgresslocation", LNo);
                UpdateImages(message);

                // Image Notification
                if (Notifications.current && message.LocationImage.length != 0) {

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
                setTimeout(() => SignalRManager.connect(handleIncomingMessage), 2000); // Retry after 2 seconds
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
        setShowLoader(true);
        Get_Flight_List(false);
        return () => {
        }
    }, [state.Refresh_LIR_Api])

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

        myinterval.current = setInterval(function () {
            Get_Flight_List(true);
        }, (1000 * 60) * 1);

        return () => {
            clearInterval(myinterval.current);
        }

    }, [state.refreshInterval]);

    const handleBackButton = () => {
        return true;
    }

    useEffect(() => {

        if (ShowView) {
            setCPT1Progress(parseFloat(Calculate_Percent(Get_Total_Location(0), Get_Loaded_Location(0))))
            setCPT2Progress(parseFloat(Calculate_Percent(Get_Total_Location(1), Get_Loaded_Location(1))))
            setCPT3Progress(parseFloat(Calculate_Percent(Get_Total_Location(2), Get_Loaded_Location(2))))
            setCPT4Progress(parseFloat(Calculate_Percent(Get_Total_Location(3), Get_Loaded_Location(3))))

            setRefreshProgress(new Date().getTime());
        }
        return () => {
        }
    }, [RefreshOnChange])

    const Get_Total_Location = (index) => {

        let filter_location = [];
        let NoFitComfirm_location = [];
        try {

            filter_location = state.SelectedFlight[index].Locations.filter((item) => item.Remarks.length > 1);

            NoFitComfirm_location = state.SelectedFlight[index].Locations.filter((item) => ["N", "X"].includes(item.Remarks.toUpperCase()));

        } catch (error) {
            console.log(error)
        }

        if (filter_location == undefined && NoFitComfirm_location == undefined) {
            return 0;
        }

        return filter_location.length + NoFitComfirm_location.length;
    }

    const Get_Loaded_Location = (index) => {

        let filter_location = [];
        let NoFitComfirm_location = [];
        try {

            filter_location = state.SelectedFlight[index]?.Locations.filter((item) => check_true(item.IsLoaded));

            NoFitComfirm_location = state.SelectedFlight[index]?.Locations.filter((item) => check_true(item.NoFitConfirm) && ["N", "X"].includes(item.Remarks.toUpperCase()));

        } catch (error) {
            console.log("error")
        }

        if (filter_location == undefined && NoFitComfirm_location == undefined) {
            return 0;
        }

        return filter_location.length + NoFitComfirm_location.length;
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


        image = images.N_Comp_1_0blue;
        if (calculate > 0 && calculate <= 25) {
            image = images.N_Comp_1_25blue;
        }
        else if (calculate > 25 && calculate <= 50) {
            image = images.N_Comp_1_50blue;
        }
        else if (calculate > 50 && calculate <= 75) {
            image = images.N_Comp_1_75blue;
        }
        else if (calculate > 75 && calculate <= 100) {
            image = images.N_Comp_1_100blue;
        }
        return image;
    }

    const Set_image_for_cpt_2 = () => {
        let image = "";

        let calculate = (Get_Loaded_Location(1) / Get_Total_Location(1)) * 100;


        image = images.N_Comp_2_0blue;
        if (calculate > 0 && calculate <= 25) {
            image = images.N_Comp_2_25blue;
        }
        else if (calculate > 25 && calculate <= 50) {
            image = images.N_Comp_2_50blue;
        }
        else if (calculate > 50 && calculate <= 75) {
            image = images.N_Comp_2_75blue;
        }
        else if (calculate > 75 && calculate <= 100) {
            image = images.N_Comp_2_100blue;
        }
        return image;
    }

    const Set_image_for_cpt_3 = () => {
        let image = "";

        let calculate = (Get_Loaded_Location(2) / Get_Total_Location(2)) * 100;


        image = images.N_Comp_3_0blue;
        if (calculate > 0 && calculate <= 25) {
            image = images.N_Comp_3_25blue;
        }
        else if (calculate > 25 && calculate <= 50) {
            image = images.N_Comp_3_50blue;
        }
        else if (calculate > 50 && calculate <= 75) {
            image = images.N_Comp_3_75blue;
        }
        else if (calculate > 75 && calculate <= 100) {
            image = images.N_Comp_3_100blue;
        }
        return image;
    }

    const Set_image_for_cpt_4 = () => {
        let image = "";

        let calculate = (Get_Loaded_Location(3) / Get_Total_Location(3)) * 100;


        image = images.N_Comp_4_0blue;
        if (calculate > 0 && calculate <= 25) {
            image = images.N_Comp_4_25blue;
        }
        else if (calculate > 25 && calculate <= 50) {
            image = images.N_Comp_4_50blue;
        }
        else if (calculate > 50 && calculate <= 75) {
            image = images.N_Comp_4_75blue;
        }
        else if (calculate > 75 && calculate <= 100) {
            image = images.N_Comp_4_100blue;
        }
        return image;
    }

    const Navigate_To_Single_Compartment = async (cpt) => {
        props.dispatch(Action.SetSelectedCompartment(cpt))
        props.navigation.navigate("NarrowBody_SingleCompartment")
    }

    const GetNotificationList = async (setloader) => {

        setloader(true);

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
        if (responseJson.IsSuccess && (responseJson.ObjFlightUserNotifications != null || responseJson.ObjFlightUserNotifications.length != 0)) {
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

        setShowLoader(true);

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
            NavigateOnNotification(item);
        }
        else {
            setShowLoader(false);
            setShowAlertTitle(responseJson.ResponseMessage);
            setShowAlert(true);
        }
    }

    const NavigateOnNotification = (item) => {
        dispatch(Action.SetSelectedCompartment(item.CompartmentNo - 1));
        props.navigation.push("NarrowBody_SingleCompartment");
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

                                    <TouchableOpacity activeOpacity={0.8} onPress={() => { props.navigation.reset({ index: 0, routes: [{ name: 'Dashboard' }], }) }} style={{ flexDirection: 'row', alignItems: 'center', zIndex: 1, }} >

                                        <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, marginRight: 5 }} />

                                        <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.primary, marginTop: -1.5 }}>Flight Selection</Text>

                                    </TouchableOpacity>

                                    {state.ShowNotificationImage &&
                                        <TouchableOpacity activeOpacity={1} onPress={() => { GetNotificationList(setShowLoader) }} style={{ padding: 6, marginLeft: 8, zIndex: 0 }}>

                                            <MaterialCommunityIcons name='bell' size={FontSize.Size20} color={colors.DotActive} />

                                            {state.ShownotificationDot && <View style={{ height: 10, width: 10, borderRadius: 5, backgroundColor: colors.PartialReadback, position: 'absolute', top: 5, right: 5, zIndex: 2 }} />}

                                        </TouchableOpacity>
                                    }

                                </View>

                                <TouchableOpacity activeOpacity={1} onPress={() => { props.navigation.navigate("NarrowBody_AllCompartment") }} style={{ marginLeft: 10, paddingVertical: 5 }}>

                                    <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', textDecorationLine: 'underline', color: colors.DotActive, }}>All HOLDS</Text>

                                </TouchableOpacity>

                            </View>

                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

                                <View style={{ width: '75%', }}>

                                    <ImageBackground source={images.NarrowEmptyPlane} resizeMode='contain' style={{ marginTop: 32, height: screenHeight / 1.5, width: '100%', justifyContent: 'center', alignItems: 'center' }}>

                                        <View style={{ height: "12%", marginTop: Platform.OS == "ios" ? '7.7%' : '6%', marginLeft: Platform.OS == "ios" ? '17.6%' : '14.5%', transform: [{ rotate: Platform.OS == 'android' ? "30deg" : "29.5deg" }], width: Platform.OS == "ios" ? screenWidth / 2.02 : "50%", backgroundColor: 'rgba(0,0,0,0)', overflow: 'hidden', }}>

                                            <View style={{ height: "100%", marginLeft: Platform.OS == 'android' ? '1%' : '-0.8%', width: "100%", flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', transform: [{ rotate: "0deg" }], backgroundColor: 'rgba(0, 0, 0, 0)', }}>

                                                <TouchableOpacity activeOpacity={0.9} onPress={() => { Navigate_To_Single_Compartment(3) }} style={{ height: '120%', width: '22%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "-5.5%" }}>

                                                    <Image key={RefreshProgress} source={Set_image_for_cpt_4()} style={{ height: "100%", width: "100%", resizeMode: 'contain', transform: [{ rotate: "-3deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />
                                                </TouchableOpacity>

                                                <TouchableOpacity activeOpacity={0.9} onPress={() => { Navigate_To_Single_Compartment(2) }} style={{ height: '120%', width: '32%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "-5.5%" }}>

                                                    <Image key={RefreshProgress} source={Set_image_for_cpt_3()} style={{ height: "100%", width: "100%", resizeMode: 'contain', transform: [{ rotate: "0deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                                </TouchableOpacity>

                                                <TouchableOpacity activeOpacity={0.9} onPress={() => { Navigate_To_Single_Compartment(1) }} style={{ height: '120%', width: '32%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "-5.5%" }}>

                                                    <Image key={RefreshProgress} source={Set_image_for_cpt_2()} style={{ height: "100%", width: "100%", resizeMode: 'contain', transform: [{ rotate: "0deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                                </TouchableOpacity>

                                                <TouchableOpacity activeOpacity={0.9} onPress={() => { Navigate_To_Single_Compartment(0) }} style={{ height: '120%', width: '32%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "0%" }}>

                                                    <Image key={RefreshProgress} source={Set_image_for_cpt_1()} style={{ height: "100%", width: "100%", resizeMode: 'contain', transform: [{ rotate: "0deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                                </TouchableOpacity>

                                            </View>

                                        </View>

                                    </ImageBackground>

                                </View>

                                <View style={{ width: '20%', marginTop: 0, marginRight: '2.4%' }}>

                                    <View style={{ width: '100%', borderRadius: 10, borderColor: colors.InputBorder, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 8, alignItems: 'center', backgroundColor: colors.grayopacity3 }}>

                                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, marginTop: 0 }}>Loading Progress</Text>

                                        <View style={{ width: '100%', marginTop: 6, }}>

                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '700', color: colors.primary, }}>HOLD 1</Text>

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

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '700', color: colors.primary, }}>HOLD 2</Text>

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

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '700', color: colors.primary, }}>HOLD 3</Text>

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

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '700', color: colors.primary, }}>HOLD 4</Text>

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

                                    </View>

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

                                <TouchableOpacity activeOpacity={0.8} onPress={() => { props.navigation.reset({ index: 0, routes: [{ name: 'Dashboard' }], }) }} style={{ flexDirection: 'row', alignItems: 'center', zIndex: 1 }} >

                                    <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, marginRight: 5 }} />

                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.primary, marginTop: -1.5 }}>Flight Selection</Text>

                                </TouchableOpacity>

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

            {ShowLoader && <Loader visible={ShowLoader} ></Loader>}

        </View >
    )
}

export default connect()(NarrowBody_FlightView);
