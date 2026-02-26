import {
    ImageBackground, BackHandler, Text, TouchableOpacity, NativeModules,
    View, Platform, SafeAreaView, StatusBar, Dimensions, Image,
    RefreshControl,
, useWindowDimensions} from 'react-native'
import React, { useEffect, useState, useRef, useCallback } from 'react'
import images from '../../../Utility/Images';
import FontSize from '../../../Utility/FontSize';
import * as colors from '../../../Utility/Colors'

import NetInfo from "@react-native-community/netinfo";

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';

import * as Action from '../../../Utility/Redux/actions';
import * as Auth from '../../../Utility/Apis/auth';

import AsyncStorage from '@react-native-async-storage/async-storage';

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { connect, useSelector } from 'react-redux';

import { ProgressBar } from 'react-native-paper';

import Const from '../../../Utility/Const';
import Loader from '../../Component/Loader';
import moment from 'moment';

import NotificationPopup from '../../Component/NotificationPopup';
import CustomAlertpopup from '../../Component/CustomAlertpopup';
import Alertpopup from '../../Component/Alertpopup';
import { ScrollView } from 'react-native-gesture-handler';
import SignaturePopup from '../../Component/SignaturePopup';

import { Menu, MenuItem, MenuDivider } from 'react-native-material-menu';

import SignalRManager from '../../../Utility/SignalRManager';

import DeviceInfo from 'react-native-device-info';
import { Rolls } from '../../../Utility/Rollids';
import { Decryptions, Encryptions } from '../../../Utility/Encryption';

const { UIManager } = NativeModules;

UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);

const FlightView = React.memo((props) => {
    const state = useSelector(state => state);

    const [ShowLoader, setShowLoader] = useState(false);
    const [CPT1Progress, setCPT1Progress] = useState(0);
    const [ShowCustomAlertPopup, setShowCustomAlertPopup] = useState(false);
    const [alerttitle, setAlertTitle] = useState(false);

    const [ShowAlert, setShowAlert] = useState(false);
    const [ShowAlertTitle, setShowAlertTitle] = useState("");

    const [ShowView, setShowView] = useState(false);

    const [RefreshOnChange, setRefreshOnChange] = useState(0);
    const [RefreshProgress, setRefreshProgress] = useState(0);

    const [TopDeckTotal, setTopDeckTotal] = useState(0);
    const [TopDeckLoaded, setTopDeckLoaded] = useState(0);
    const [TopDeckProgress, setTopDeckProgress] = useState(0);

    const [ShowSignaturepopup, setShowSignaturepopup] = useState(false);

    const [StopMultipleTimeAPIHIT, setStopMultipleTimeAPIHIT] = useState(false);

    const myinterval = useRef(null);

    const [refreshingapi, setRefreshingapi] = useState(false);

    const SelectedCPTIndex = useRef(0);

    const [visible, setVisible] = useState(false);

    const hideMenu = () => setVisible(false);

    const showMenu = () => setVisible(true);

    const removeLastChar = (value) => {
        return value.length > 2 ? value.endsWith("P") ? value : value.slice(0, 2) : value;
    };

    const {width: screenWidth} = useWindowDimensions();
    const {height: screenHeight} = useWindowDimensions();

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

    const Get_Flight_List = async (IsBackground, val) => {

        let Id = await Encryptions(state.FlightId);

        let request = {
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "M",
            "EFlightID": Id,
            "AppVersion": Const.Appversion,
            "IsBackground": IsBackground
        };

        let responseJson = await props.dispatch(Auth.Get_FlightSats_LIR(request, props, setShowLoader))
        if (responseJson.IsSuccess) {
            let compartmentsArray = [];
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


            let Deck = await AsyncStorage.getItem("Deck");
            AsyncStorage.getItem("Edit_LIR").then((value) => {
                if (value != "true") {

                    props.dispatch(Action.SetFlightDetail(responseJson));
                    props.dispatch(Action.SetRefresh_all_screen(new Date().getTime()));

                    if (Deck == "" || Deck == null) {
                        if (responseJson?.TopDeckInfo == null) {
                            props.dispatch(Action.Set_Deck("LOWER"))
                            AsyncStorage.setItem("Deck", "LOWER");
                        }
                        else {
                            props.dispatch(Action.Set_Deck("TOP"))
                            AsyncStorage.setItem("Deck", "TOP");
                        }
                    }

                    responseJson.LowerDeckInfo.Compartments.forEach((items, index) => {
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
                        }, {}));

                        let array = newDirectory.map((item) => { return item.Locations.length == 0 ? item.LocationNo : { "RowArray": responseJson.AircraftModel == "Freighter" ? item.Locations.reverse() : item.Locations } });

                        // Move reverse() to separate statements (Sonar recommended)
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
                            Locations: responseJson.AircraftModel == "Freighter" ? array : reversedLocations
                        }

                        compartmentsArray.push(Obj);
                    })

                    props.dispatch(Action.SetSelectedFlight(compartmentsArray))
                    if (responseJson.TopDeckInfo != null) {
                        props.dispatch(Action.Set_TopDeck_Info(responseJson.TopDeckInfo));
                    }
                    props.dispatch(Action.SetRefresh_all_screen(new Date().getTime()));

                    setShowView(true)
                    setRefreshOnChange(new Date().getTime())

                    if (check_true(responseJson.BrsValidation)) {
                        Get_BRS_info(responseJson);
                    }

                    setStopMultipleTimeAPIHIT(false);
                }
            })

            setShowLoader(false);
        }
        else {
            setShowLoader(false);
            if (val != "bypass") {
                setShowAlertTitle(responseJson.ResponseMessage != null ? responseJson.ResponseMessage : "LIR not found")
                setShowAlert(true);
            }
        }
    }

    const Get_BRS_info = async (FlightDetail) => {

        try {

            let Id = await Encryptions(FlightDetail.FlightId);
            let LV = await Encryptions(FlightDetail.LirVersion);
            let FN = await Encryptions(FlightDetail.FlightNo);
            let FD = await Encryptions(moment(FlightDetail.FlightDate, "MM/DD/YYYY").format("YYYY-MM-DD").toString());
            let Cno = await Encryptions(0);

            let request = {
                "FlightNo": FN,
                "FlightDate": FD,
                "LocationNo": "",
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "M",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ELirVersion": LV,
                "ECompartmentNo": Cno
            };

            let responseJson = await props.dispatch(Auth.Get_FlightBRSData(request, props, setShowLoader));

            if (responseJson.IsSuccess) {
                setShowLoader(false);
                props.dispatch(Action.Set_BRS_TotalCheckedIn(responseJson.TotalCheckedIn))
                props.dispatch(Action.Set_BRS_TotalScanned(responseJson.TotalScanned))
            }
            else {
                setShowLoader(false);
            }

        } catch (error) {
            console.log(error)
        }

    }

    useEffect(() => {
        setShowLoader(true);
        Get_Flight_List(false);


        return () => {
        }
    }, [state.Refresh_LIR_Api])

    useEffect(() => {
        setRefreshOnChange(new Date().getTime())
        return () => {

        }
    }, [state.Refresh_all_screen])

    useEffect(() => {

        if (ShowView) {

            if (state.Deck == "TOP") {
                setTopDeckTotal(Get_Total_UpperLocation(0));
                setTopDeckLoaded(Get_Loaded_UpperLocation(0));
                setTopDeckProgress(parseFloat(Calculate_Percent(Get_Total_UpperLocation(0), Get_Loaded_UpperLocation(0))));
            }
            else if (state.Deck == "LOWER") {
                setCPT1Progress(parseFloat(Calculate_Percent(Get_Total_Location(SelectedCPTIndex.current), Get_Loaded_Location(SelectedCPTIndex.current))));
            }

            setRefreshProgress(new Date().getTime());
        }
        return () => {
        }
    }, [RefreshOnChange])

    useEffect(() => {

        if (state.refreshInterval != 1) {
            Get_Flight_List(true, "bypass");
        }

        if (myinterval.current != null) {
            clearInterval(myinterval.current);
        }

        myinterval.current = setInterval(function () {
            Get_Flight_List(true, "bypass");
        }, (1000 * 60) * 1);

        return () => {
            clearInterval(myinterval.current);
        }

    }, [state.refreshInterval]);


    useEffect(() => {
        const handleIncomingMessage = async (message) => {
            // Handle the message as needed
            let EFlightID = await Decryptions(message.EFlightID);

            if (message.IsAIResponse && message.App == "M" && state.FlightId == EFlightID) {
                Get_Flight_List(true, "bypass");
            }

            if ((message.App == "W" || message.App == "T") && state.FlightId == EFlightID && !StopMultipleTimeAPIHIT) {
                setStopMultipleTimeAPIHIT(true);
                Get_Flight_List(true, "bypass");
            }
        };

        // Connect to SignalR on mount
        SignalRManager.connect(handleIncomingMessage);

        // Disconnect SignalR on unmount
        return () => {
            SignalRManager.disconnect();
        };
    }, []);

    const handleBackButton = () => {
        return true;
    }

    const Calculate_Percent = (total, loaded) => {

        let calculate = (loaded / total);

        let finalPer = 0;

        if (calculate == 1) {
            finalPer = 1;
        }
        else {
            finalPer = parseFloat(calculate).toFixed(2);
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

    const Narrow_Set_image_for_cpt_1 = () => {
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

    const Narrow_Set_image_for_cpt_2 = () => {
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

    const Narrow_Set_image_for_cpt_3 = () => {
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

    const Narrow_Set_image_for_cpt_4 = () => {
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

    const Get_Total_Location = (cpt) => {
        try {
            const compartment =
                state.FlightDetail?.LowerDeckInfo?.Compartments?.find(
                    (c) => c.CompartmentNo == cpt + 1
                );

            if (!compartment) return 0;

            const filter_location =
                compartment.Locations?.filter(
                    (item) => item.Remarks && item.Remarks.length > 1
                ) || [];

            const NoFitComfirm_location =
                compartment.Locations?.filter(
                    (item) =>
                        item.Remarks &&
                        (item.Remarks.toLowerCase() === "x" ||
                            item.Remarks.toLowerCase() === "n")
                ) || [];

            return filter_location.length + NoFitComfirm_location.length;
        } catch (error) {
            console.log(error);
            return 0;
        }
    }

    // const Get_Total_Location = (index) => {

    //     let filter_location = [];
    //     let NoFitComfirm_location = [];
    //     try {

    //         filter_location = state.FlightDetail.LowerDeckInfo?.Compartments[index].Locations.filter((item) => item.Remarks.length > 1);

    //         NoFitComfirm_location = state.FlightDetail.LowerDeckInfo?.Compartments[index].Locations.filter((item) => (item.Remarks.toLowerCase() == "x" || item.Remarks.toLowerCase() === "n"));

    //     } catch (error) {

    //     }

    //     if (filter_location == undefined && NoFitComfirm_location == undefined) {
    //         return 0;
    //     }

    //     return filter_location.length + NoFitComfirm_location.length;
    // }

    // const Get_Loaded_Location = (index) => {

    //     let filter_location = [];
    //     let NoFitComfirm_location = [];
    //     try {

    //         filter_location = state.FlightDetail.LowerDeckInfo?.Compartments[index].Locations.filter((item) => check_true(item.IsLoaded));

    //         NoFitComfirm_location = state.FlightDetail.LowerDeckInfo?.Compartments[index].Locations.filter((item) => check_true(item.NoFitConfirm) && (item.Remarks.toLowerCase() == "x" || item.Remarks.toLowerCase() === "n" || item.Remarks == "NO FIT"));

    //     } catch (error) {

    //     }

    //     if (filter_location == undefined && NoFitComfirm_location == undefined) {
    //         return 0;
    //     }

    //     return filter_location.length + NoFitComfirm_location.length;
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

            const NoFitComfirm_location =
                compartment.Locations?.filter(
                    (item) =>
                        check_true(item.NoFitConfirm) &&
                        item.Remarks &&
                        (
                            item.Remarks.toLowerCase() === "x" ||
                            item.Remarks.toLowerCase() === "n" ||
                            item.Remarks.toUpperCase() === "NO FIT"
                        )
                ) || [];

            return filter_location.length + NoFitComfirm_location.length;
        } catch (error) {
            console.log(error);
            return 0;
        }
    }

    const Get_Total_UpperLocation = (index) => {

        let filter_location = [];
        let NoFitComfirm_location = [];
        try {

            filter_location = state.FlightDetail?.TopDeckInfo?.Compartments[index].Locations.filter((item) => item.Remarks.length > 1);

            NoFitComfirm_location = state.FlightDetail?.TopDeckInfo?.Compartments[index].Locations.filter((item) => (item.Remarks.toUpperCase() === "N" || item.Remarks.toUpperCase() === "X"));

        } catch (error) {

        }

        if (filter_location == undefined || NoFitComfirm_location == undefined) {
            return 0;
        }

        return filter_location.length + NoFitComfirm_location.length;
    }

    const Get_Loaded_UpperLocation = (index) => {

        let filter_location = [];
        let NoFitComfirm_location = [];
        try {

            filter_location = state.FlightDetail?.TopDeckInfo?.Compartments[index].Locations.filter((item) => check_true(item.IsLoaded));

            NoFitComfirm_location = state.FlightDetail?.TopDeckInfo?.Compartments[index].Locations.filter((item) => check_true(item.NoFitConfirm) && (item.Remarks.toUpperCase() === "N" || item.Remarks.toUpperCase() === "X"));

        } catch (error) {
        }

        if (filter_location == undefined || NoFitComfirm_location == undefined) {
            return 0;
        }

        return filter_location.length + NoFitComfirm_location.length;
    }

    const check_false = (Value) => {
        return String(Value).toLowerCase() === "false";
    }

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    const EreadbackComplete_validation = (image) => {

        if (image.trim() == "") {
            setShowAlert(true);
            setShowAlertTitle("Signature Required");
        }
        else {
            setShowSignaturepopup(false)
            EreadbackComplete_APi(image);
        }
    }

    const EreadbackComplete_APi = async (image) => {
        try {

            setShowLoader(true)

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);

            let signature = await Encryptions(image);

            let request = {
                "Signature": signature,
                "FlightNo": FN,
                "FlightDate": FD,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "M",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ELirVersion": LV
            };

            let responseJson = await props.dispatch(Auth.EReadbackFinal(request, props, setShowLoader));
            if (responseJson.IsSuccess) {
                setShowLoader(false);
                if (responseJson.IsEreadbackFinal) {
                    setShowAlert(true);
                    setShowAlertTitle(responseJson.ResponseMessage);
                    props.navigation.reset({
                        index: 0,
                        routes: [{ name: 'Mobile_Dashboard' }],
                    });
                }
                else {
                    setShowAlert(true);
                    setShowAlertTitle(responseJson.ResponseMessage)
                }
            }
            else {
                setShowLoader(false);
                setShowAlert(true);
                setShowAlertTitle(responseJson.ResponseMessage)
            }

        } catch (error) {
            console.log("error")
        }
    }

    const SingleScreen = (value) => {
        if (Rolls[state.RoleName] != "Controller") {
            props.navigation.navigate("Mobile_SingleCompartment", { FlightSelectedcpt: value })
        }
    }

    const onRefreshapi = useCallback(() => {
        setRefreshingapi(true);
        props.dispatch(Action.SetRefreshInterval(new Date().getTime()));

        // Simulate API or data reload
        setTimeout(() => {
            setRefreshingapi(false);
        }, 3000);
    }, []);

    const handleCompartmentClick = (cptNo) => {
        const compartmentIndexMap = state.SelectedFlight.reduce((acc, item, index) => {
            acc[item.CompartmentNo] = index;
            return acc;
        }, {});

        const index = compartmentIndexMap[cptNo];

        if (index === undefined) {
            // console.log("Compartment not found");
            return;
        }
        SingleScreen(index);

        // console.log("Clicked index:", index);
    };

    return (
        <View style={{ flex: 1, backgroundColor: colors.white }} >

            <View style={{ height: Platform.OS == 'android' ? 0 : STATUSBAR_HEIGHT, }}>
                <SafeAreaView >
                    <StatusBar hidden={false} barStyle='dark-content' backgroundColor={colors.white} animated={true} />
                </SafeAreaView>
            </View>

            {/* <Image source={images.login_bg} style={{ resizeMode: 'stretch', height: screenHeight, width: screenWidth * 2.5, justifyContent: 'center', alignItems: 'center', alignSelf: 'center', zIndex: -1, position: 'absolute' }} /> */}

            <View style={{ width: screenWidth, paddingTop: 3, paddingLeft: 5, paddingRight: 5, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: colors.white, borderBottomWidth: 1, borderBottomColor: colors.grayopacity7 }}>

                <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>

                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                        <TouchableOpacity activeOpacity={1} style={{ height: 45, width: 45, justifyContent: 'center', alignItems: 'center' }} onPress={() => {
                            props.dispatch(Action.Set_Deck(""));
                            AsyncStorage.setItem("Deck", "");
                            props.navigation.reset({
                                index: 0,
                                routes: [{ name: 'Mobile_Dashboard' }],
                            });
                        }}>

                            <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, marginRight: 5 }} />

                        </TouchableOpacity>

                        <Text style={{ fontSize: FontSize.Size18, marginLeft: 0, marginBottom: 2, fontWeight: '700', color: colors.primary, }}>Flight Selection</Text>

                    </View>

                    {ShowView &&
                        <View>

                            <TouchableOpacity onPress={() => { showMenu() }} activeOpacity={1} style={{ marginLeft: 0, height: 40, width: 40, justifyContent: 'center', alignItems: 'center' }}>

                                <Entypo name='dots-three-vertical' style={{ fontSize: FontSize.Size25, color: colors.primary }} />

                            </TouchableOpacity>

                            <Menu
                                style={{ marginLeft: 7, marginTop: -34 }}
                                visible={visible}
                                onRequestClose={hideMenu}>

                                <MenuItem style={{}} textStyle={{ fontSize: 16, color: colors.primary }} onPress={() => {
                                    hideMenu();
                                    props.navigation.navigate("Mobile_SpecialInstructions")
                                }}>Special Instructions</MenuItem>

                                <MenuDivider />

                                {Rolls[state.RoleName] == "Master" && state.FlightDetail.Signature.length < 5 &&
                                    <MenuItem style={{}} textStyle={{ fontSize: 16, color: colors.primary }} onPress={() => {
                                        hideMenu();
                                        setShowSignaturepopup(true)
                                    }}>eReadback Complete</MenuItem>}

                            </Menu>

                        </View>
                    }

                </View>

            </View>

            {ShowView &&
                <ScrollView showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false} contentContainerStyle={{ flex: 1, }}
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

                    <View resizeMode='contain' style={{ marginTop: 10, height: DeviceInfo.isTablet() ? 110 : 85, width: screenWidth - 30, alignSelf: 'center', borderTopLeftRadius: 25, borderTopRightRadius: 25, borderTopWidth: 1.5, borderRightWidth: 1.5, borderLeftWidth: 1.5, borderColor: colors.grayopacity7 }}>

                        <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', marginTop: DeviceInfo.isTablet() ? 5 : 2, color: colors.primary, alignSelf: 'center' }}>{state.FlightDetail.RegNo}</Text>

                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: DeviceInfo.isTablet() ? 9 : -5, alignSelf: 'center', width: screenWidth - 50, justifyContent: 'center' }}>

                            <Text style={{ fontSize: FontSize.Size18, fontWeight: '700', color: colors.primary, marginTop: DeviceInfo.isTablet() ? 44 : 30, marginRight: 10 }}>{state.FlightDetail.Origin}</Text>

                            <View style={{ width: DeviceInfo.isTablet() ? screenWidth / 1.5 : screenWidth - 150, alignItems: 'center' }}>

                                <Image source={images.PlanIcon} style={{ width: DeviceInfo.isTablet() ? screenWidth / 1.6 : screenWidth - 150, resizeMode: DeviceInfo.isTablet() ? 'stretch' : 'contain', marginTop: -8, tintColor: colors.grayopacity7 }} />

                                <View style={{ width: DeviceInfo.isTablet() ? screenWidth / 1.5 : screenWidth - 150, marginTop: -40 }}>

                                    <Text style={{ fontSize: FontSize.Size12, fontWeight: '600', marginTop: 2, color: colors.primary, alignSelf: 'center' }}>{state.FlightDetail.FlightNo}</Text>

                                    <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', marginTop: 2, color: colors.primary, alignSelf: 'center' }}>{moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("DD MMM, YYYY").toString()}</Text>

                                </View>

                            </View>

                            <Text style={{ fontSize: FontSize.Size18, fontWeight: '700', color: colors.primary, marginTop: DeviceInfo.isTablet() ? 44 : 30, marginLeft: 10 }}>{state.FlightSelected.Origin}</Text>

                        </View>

                    </View>

                    <ImageBackground source={images.Topbg} resizeMode='stretch' tintColor={colors.grayopacity7} style={{ height: DeviceInfo.isTablet() ? 30 : 26, marginVertical: -1, width: screenWidth - 30, alignSelf: 'center', justifyContent: 'center', }}>

                        <View style={{ borderTopWidth: 1.5, width: "87%", alignSelf: 'center', borderStyle: 'dashed', borderColor: colors.grayopacity7 }} />

                    </ImageBackground>

                    <View resizeMode='contain' style={{ height: DeviceInfo.isTablet() ? 60 : 55, width: screenWidth - 30, alignSelf: 'center', borderBottomLeftRadius: 25, borderBottomRightRadius: 25, borderBottomWidth: 1.5, borderRightWidth: 1.5, borderLeftWidth: 1.5, borderColor: colors.grayopacity7, marginBottom: 10, }}>

                        <View style={{ flexDirection: 'row', alignSelf: 'center', marginTop: DeviceInfo.isTablet() ? 10 : 3, width: screenWidth - 66, justifyContent: 'space-between' }}>

                            <Text style={{ fontSize: FontSize.Size12, fontWeight: '600', color: colors.primary, alignSelf: 'center' }}>{state.FlightDetail.AircraftType}</Text>

                            {
                                check_true(state.FlightDetail.BrsValidation) &&
                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '600', color: colors.primary, }}>{`${state.BRS_TotalScanned}/${state.BRS_TotalCheckedIn}`}</Text>
                            }

                            <Text style={{ fontSize: FontSize.Size12, fontWeight: '600', color: colors.primary, alignSelf: 'center' }}>ED {state.FlightDetail.LirVersion}</Text>

                        </View>

                        <View style={{ flexDirection: 'row', alignSelf: 'center', marginTop: 5, width: screenWidth - 66, justifyContent: 'space-between' }}>

                            <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.primary, alignSelf: 'center' }}>{Decryptions(state.FlightDetail.PreparedBy)}</Text>

                            <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.primary, alignSelf: 'center' }}>{state.Deck} DECK</Text>

                        </View>

                    </View>

                    {
                        state.FlightDetail.AircraftModel == "Wide Body" ?

                            <View style={{ marginTop: 10 }} >

                                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>

                                    <View style={{ height: 28, marginHorizontal: 5, justifyContent: 'center', alignItems: 'center', }}>

                                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>Compartment {state.FlightDetail?.LowerDeckInfo.Compartments[SelectedCPTIndex.current].CompartmentNo}</Text>

                                    </View>

                                    <TouchableOpacity activeOpacity={0.8} disabled={SelectedCPTIndex.current == (state.FlightDetail?.LowerDeckInfo.Compartments.length - 1) ? true : false} onPress={() => {
                                        (SelectedCPTIndex.current = SelectedCPTIndex.current + 1);
                                        setRefreshOnChange(new Date().getTime())
                                    }} style={{ height: 28, width: 28, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: SelectedCPTIndex.current == (state.FlightDetail?.LowerDeckInfo.Compartments.length - 1) ? colors.grayopacity3 : colors.DotActive, borderWidth: 0.7, borderColor: colors.InputBorder }}>

                                        <MaterialIcons name='arrow-back-ios' style={{ marginLeft: 5, fontSize: FontSize.Size14, color: SelectedCPTIndex.current == (state.FlightDetail?.LowerDeckInfo.Compartments.length - 1) ? colors.BackArrow : colors.white }} />

                                    </TouchableOpacity>

                                    <TouchableOpacity activeOpacity={0.8} disabled={SelectedCPTIndex.current == 0 ? true : false} onPress={() => {
                                        SelectedCPTIndex.current = SelectedCPTIndex.current - 1;
                                        setRefreshOnChange(new Date().getTime())
                                    }} style={{ height: 28, width: 28, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: SelectedCPTIndex.current == 0 ? colors.grayopacity3 : colors.DotActive, borderWidth: 0.7, borderColor: colors.InputBorder, marginLeft: 6 }}>

                                        <MaterialIcons name='arrow-back-ios' style={{ marginRight: 5, fontSize: FontSize.Size14, color: SelectedCPTIndex.current == 0 ? colors.BackArrow : colors.white, transform: [{ rotate: '180deg' }] }} />

                                    </TouchableOpacity>

                                </View>

                                <TouchableOpacity activeOpacity={1} onPress={() => { props.navigation.navigate("Mobile_AllCompartment") }} style={{ paddingVertical: 5, position: 'absolute', right: 6, top: -1 }}>

                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', textDecorationLine: 'underline', color: colors.DotActive, }}>All Compartments</Text>

                                </TouchableOpacity>

                                <View style={{ width: DeviceInfo.isTablet() ? (screenWidth / 3.5) : (screenWidth / 2.7), borderRadius: 5, borderColor: colors.InputBorder, borderWidth: 0.9, paddingHorizontal: 8, paddingTop: 5, paddingBottom: 5, alignItems: 'center', backgroundColor: colors.grayopacity3, marginLeft: 5 }}>

                                    <View style={{ width: '100%', marginTop: 0, }}>

                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                            <Text style={{ fontSize: FontSize.Size12, fontWeight: '700', color: colors.black, }}>Progress</Text>

                                            <ProgressBar key={RefreshProgress} style={{ height: 4, width: 40, borderRadius: 10, backgroundColor: colors.InputBorder }} progress={CPT1Progress} color={colors.ProgressGreen} />

                                        </View>

                                        <View style={{ marginTop: 5, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 2.5 }}>

                                            <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>Total</Text>

                                            <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{Get_Total_Location(SelectedCPTIndex.current)}</Text>

                                        </View>

                                        <View style={{ marginTop: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 2.5 }}>

                                            <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>Loaded</Text>

                                            <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{Get_Loaded_Location(SelectedCPTIndex.current)}</Text>

                                        </View>

                                    </View>

                                </View>

                                <ImageBackground source={images.EmptyPlane} resizeMode='contain' style={{ marginTop: 0, height: screenWidth / 1.2, width: screenWidth - 10, alignSelf: 'center', justifyContent: 'center', alignItems: 'center', }}>

                                    <View style={{ height: "10%", marginTop: Platform.OS == "ios" ? '7.7%' : '7.5%', marginLeft: Platform.OS == "ios" ? '17.6%' : '17.5%', transform: [{ rotate: Platform.OS == 'android' ? "30deg" : "29.5deg" }], width: Platform.OS == "ios" ? screenWidth / 2.02 : screenWidth / 1.57, backgroundColor: 'rgba(0,0,0,0)', overflow: 'hidden', }}>

                                        <TouchableOpacity activeOpacity={1} style={{ height: "100%", marginLeft: Platform.OS == 'android' ? '-2.6%' : '-0.8%', width: "100%", flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', transform: [{ rotate: "0deg" }], backgroundColor: 'rgba(0, 0, 0, 0)', }}>

                                            <TouchableOpacity activeOpacity={1} disabled={Get_Total_Location(4) == 0} onPress={() => { handleCompartmentClick(5) }} style={{ height: '100%', width: '20%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "0.7%" }}>

                                                <Image key={RefreshProgress} source={Set_image_for_cpt_5()} style={{ height: "100%", width: "130%", resizeMode: 'contain', transform: [{ rotate: "-3deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                            </TouchableOpacity>

                                            <TouchableOpacity activeOpacity={1} disabled={Get_Total_Location(3) == 0} onPress={() => { handleCompartmentClick(4) }} style={{ height: '100%', width: '20%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "0.7%" }}>

                                                <Image key={RefreshProgress} source={Set_image_for_cpt_4()} style={{ height: "100%", width: "130%", resizeMode: 'contain', transform: [{ rotate: "-3deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                            </TouchableOpacity>

                                            <TouchableOpacity activeOpacity={1} disabled={Get_Total_Location(2) == 0} onPress={() => { handleCompartmentClick(3) }} style={{ height: '100%', width: '20%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "0.7%" }}>

                                                <Image key={RefreshProgress} source={Set_image_for_cpt_3()} style={{ height: "100%", width: "130%", resizeMode: 'contain', transform: [{ rotate: "-3deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                            </TouchableOpacity>

                                            <TouchableOpacity activeOpacity={1} disabled={Get_Total_Location(1) == 0} onPress={() => { handleCompartmentClick(2) }} style={{ height: '100%', width: '20%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "0.7%" }}>

                                                <Image key={RefreshProgress} source={Set_image_for_cpt_2()} style={{ height: "100%", width: "130%", resizeMode: 'contain', transform: [{ rotate: "-3deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                            </TouchableOpacity>

                                            <TouchableOpacity activeOpacity={1} disabled={Get_Total_Location(0) == 0} onPress={() => { handleCompartmentClick(1) }} style={{ height: '120%', width: '20%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "0.7%" }}>

                                                <Image key={RefreshProgress} source={Set_image_for_cpt_1()} style={{ height: "100%", width: "130%", resizeMode: 'contain', transform: [{ rotate: "-3deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                            </TouchableOpacity>

                                        </TouchableOpacity>

                                    </View>

                                </ImageBackground>

                            </View>
                            :
                            state.FlightDetail.AircraftModel == "Narrow Body" ?
                                <View style={{ marginTop: 10, }} >

                                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>

                                        <View style={{ height: 28, marginHorizontal: 5, justifyContent: 'center', alignItems: 'center', }}>

                                            <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>HOLD  {SelectedCPTIndex.current + 1}       </Text>

                                        </View>

                                        <TouchableOpacity activeOpacity={0.8} disabled={SelectedCPTIndex.current == 3 ? true : false} onPress={() => {
                                            (SelectedCPTIndex.current = SelectedCPTIndex.current + 1);
                                            setRefreshOnChange(new Date().getTime())
                                        }} style={{ height: 28, width: 28, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: SelectedCPTIndex.current == 3 ? colors.grayopacity3 : colors.DotActive, borderWidth: 1, borderColor: colors.InputBorder }}>

                                            <MaterialIcons name='arrow-back-ios' style={{ marginLeft: 5, fontSize: FontSize.Size14, color: SelectedCPTIndex.current == 3 ? colors.BackArrow : colors.white }} />

                                        </TouchableOpacity>

                                        <TouchableOpacity activeOpacity={0.8} disabled={SelectedCPTIndex.current == 0 ? true : false} onPress={() => {
                                            SelectedCPTIndex.current = SelectedCPTIndex.current - 1;
                                            setRefreshOnChange(new Date().getTime())
                                        }} style={{ height: 28, width: 28, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: SelectedCPTIndex.current == 0 ? colors.grayopacity3 : colors.DotActive, borderWidth: 1, borderColor: colors.InputBorder, marginLeft: 6 }}>

                                            <MaterialIcons name='arrow-back-ios' style={{ marginRight: 5, fontSize: FontSize.Size14, color: SelectedCPTIndex.current == 0 ? colors.BackArrow : colors.white, transform: [{ rotate: '180deg' }] }} />

                                        </TouchableOpacity>

                                    </View>

                                    <TouchableOpacity activeOpacity={1} onPress={() => { props.navigation.navigate("Mobile_AllCompartment") }} style={{ paddingVertical: 5, position: 'absolute', right: 6, top: -1 }}>

                                        <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', textDecorationLine: 'underline', color: colors.DotActive, }}>All Compartments</Text>

                                    </TouchableOpacity>

                                    <View style={{ width: DeviceInfo.isTablet() ? (screenWidth / 3.5) : (screenWidth / 2.7), borderRadius: 5, borderColor: colors.InputBorder, borderWidth: 1.5, paddingHorizontal: 8, paddingTop: 5, paddingBottom: 5, alignItems: 'center', backgroundColor: colors.grayopacity3, marginLeft: 5 }}>

                                        <View style={{ width: '100%', marginTop: 0, }}>

                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '700', color: colors.black, }}>Progress</Text>

                                                <ProgressBar key={RefreshProgress} style={{ height: 4, width: 40, borderRadius: 10, backgroundColor: colors.InputBorder }} progress={CPT1Progress} color={colors.ProgressGreen} />

                                            </View>

                                            <View style={{ marginTop: 5, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 2.5 }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>Total</Text>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{Get_Total_Location(SelectedCPTIndex.current)}</Text>

                                            </View>

                                            <View style={{ marginTop: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 2.5 }}>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>Loaded</Text>

                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{Get_Loaded_Location(SelectedCPTIndex.current)}</Text>

                                            </View>

                                        </View>

                                    </View>

                                    <ImageBackground source={images.NarrowEmptyPlane} resizeMode='contain' style={{ marginTop: 0, height: screenWidth / 1.2, width: screenWidth - 10, alignSelf: 'center', justifyContent: 'center', alignItems: 'center', }}>

                                        <View style={{ height: "10%", marginTop: Platform.OS == "ios" ? '7.7%' : '8%', marginLeft: Platform.OS == "ios" ? '17.6%' : '19%', transform: [{ rotate: Platform.OS == 'android' ? "30deg" : "29.5deg" }], width: Platform.OS == "ios" ? screenWidth / 2.02 : screenWidth / 1.57, backgroundColor: 'rgba(0,0,0,0)', overflow: 'hidden', }}>

                                            <TouchableOpacity activeOpacity={1} style={{ height: "100%", marginLeft: Platform.OS == 'android' ? '0%' : '-0.8%', width: "100%", flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', transform: [{ rotate: "0deg" }], backgroundColor: 'rgba(0, 0, 0, 0)', }}>

                                                <TouchableOpacity activeOpacity={1} disabled={Get_Total_Location(3) == 0} onPress={() => { handleCompartmentClick(4) }} style={{ height: '120%', width: '22%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "-5.5%" }}>

                                                    <Image key={RefreshProgress} source={Narrow_Set_image_for_cpt_4()} style={{ height: "100%", width: "100%", resizeMode: 'contain', transform: [{ rotate: "-3deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                                </TouchableOpacity>

                                                <TouchableOpacity activeOpacity={1} disabled={Get_Total_Location(2) == 0} onPress={() => { handleCompartmentClick(3) }} style={{ height: '120%', width: '32%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "-5.5%" }}>

                                                    <Image key={RefreshProgress} source={Narrow_Set_image_for_cpt_3()} style={{ height: "100%", width: "100%", resizeMode: 'contain', transform: [{ rotate: "0deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                                </TouchableOpacity>

                                                <TouchableOpacity activeOpacity={1} disabled={Get_Total_Location(1) == 0} onPress={() => { handleCompartmentClick(2) }} style={{ height: '120%', width: '32%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "-5.5%" }}>

                                                    <Image key={RefreshProgress} source={Narrow_Set_image_for_cpt_2()} style={{ height: "100%", width: "100%", resizeMode: 'contain', transform: [{ rotate: "0deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                                </TouchableOpacity>

                                                <TouchableOpacity activeOpacity={1} disabled={Get_Total_Location(0) == 0} onPress={() => { handleCompartmentClick(1) }} style={{ height: '120%', width: '32%', backgroundColor: 'rgba(255, 255, 255, 0)', alignItems: 'center', marginRight: "-2%" }}>

                                                    <Image key={RefreshProgress} source={Narrow_Set_image_for_cpt_1()} style={{ height: "100%", width: "100%", resizeMode: 'contain', transform: [{ rotate: "0deg" }], backgroundColor: 'rgba(0, 0, 0, 0)' }} />

                                                </TouchableOpacity>

                                            </TouchableOpacity>

                                        </View>

                                    </ImageBackground>

                                </View>
                                :
                                <ScrollView showsVerticalScrollIndicator={false}>

                                    <View style={{ marginTop: 5, width: screenWidth }} >

                                        {
                                            state.Deck == "TOP" ?

                                                <ImageBackground source={images.Mobile_empty_topdeck} resizeMode='stretch' style={{ height: 760, width: 393 + 50, alignSelf: 'center', alignItems: 'center', marginTop: 40, }} >

                                                    <TouchableOpacity activeOpacity={1} onPress={() => { SingleScreen(0) }} style={{ backgroundColor: 'rgba(0, 0, 0, 0)', alignItems: 'center', zIndex: 1, marginTop: 50, height: screenHeight - 230, width: screenWidth, }}>

                                                        {
                                                            state.TopDeck_Info?.Compartments[0]?.Locations.map((items) => {
                                                                return (
                                                                    <View key={items.LocationNo} style={{}}>

                                                                        {
                                                                            items.rowarray == undefined && items.top == undefined && items.bottom == undefined &&
                                                                            <View key={items.LocationNo} style={{ width: 25, backgroundColor: check_false(items.IsLoaded) ? check_true(items.NoFitConfirm) ? colors.Locking_SeatBG : colors.white : colors.Locking_SeatBG, marginTop: 6, paddingVertical: 6, alignItems: 'center', justifyContent: 'center', marginLeft: 0 }}>

                                                                                <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{items.LocationNo}</Text>

                                                                            </View>
                                                                        }

                                                                        {
                                                                            items.rowarray != undefined && items.top == undefined && items.bottom == undefined &&
                                                                            <View style={{ marginTop: 6, flexDirection: 'row', alignItems: 'center' }}>
                                                                                {
                                                                                    items.rowarray.map((item, index) => {
                                                                                        return (
                                                                                            <View key={item.LocationNo} style={{ width: 25, backgroundColor: check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.white : colors.Locking_SeatBG, marginLeft: index == 1 ? 4 : 0, paddingVertical: 6, alignItems: 'center', justifyContent: 'center' }}>

                                                                                                <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                                                            </View>
                                                                                        )
                                                                                    })
                                                                                }
                                                                            </View>

                                                                        }

                                                                        {
                                                                            items.rowarray != undefined && items.top == undefined && items.bottom != undefined &&
                                                                            <View style={{ marginTop: 6, flexDirection: 'row', alignItems: 'center' }}>

                                                                                <View key={items.bottom.LocationNo} style={{ width: 25, backgroundColor: check_false(items.bottom.IsLoaded) ? check_true(items.bottom.NoFitConfirm) ? colors.Locking_SeatBG : colors.white : colors.Locking_SeatBG, paddingVertical: 20, alignItems: 'center', justifyContent: 'center' }}>

                                                                                    <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{items.bottom.LocationNo}</Text>

                                                                                </View>

                                                                                <View style={{ flexDirection: 'column', alignItems: 'center', marginLeft: 4, }}>
                                                                                    {
                                                                                        items.rowarray.map((item, index) => {
                                                                                            return (
                                                                                                <View key={item.LocationNo} style={{ width: 25, backgroundColor: check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.white : colors.Locking_SeatBG, marginTop: index == 1 ? 2 : 0, paddingVertical: 6, alignItems: 'center', justifyContent: 'center' }}>

                                                                                                    <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                                                                </View>
                                                                                            )
                                                                                        })
                                                                                    }
                                                                                </View>

                                                                            </View>
                                                                        }

                                                                        {
                                                                            items.rowarray != undefined && items.top != undefined && items.bottom == undefined &&
                                                                            <View style={{ marginTop: 6, flexDirection: 'row', alignItems: 'center' }}>

                                                                                <View style={{ flexDirection: 'column', }}>
                                                                                    {
                                                                                        items.rowarray.map((item, index) => {
                                                                                            return (
                                                                                                <View key={item.LocationNo} style={{ width: 25, backgroundColor: check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.white : colors.Locking_SeatBG, marginTop: index == 1 ? 2 : 0, paddingVertical: 6, alignItems: 'center', justifyContent: 'center' }}>

                                                                                                    <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                                                                </View>
                                                                                            )
                                                                                        })
                                                                                    }
                                                                                </View>

                                                                                <View key={items.top.LocationNo} style={{ width: 25, backgroundColor: check_false(items.top.IsLoaded) ? check_true(items.top.NoFitConfirm) ? colors.Locking_SeatBG : colors.white : colors.Locking_SeatBG, marginTop: 0, paddingVertical: 20, marginLeft: 4, alignItems: 'center', justifyContent: 'center' }}>

                                                                                    <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{items.top.LocationNo}</Text>

                                                                                </View>

                                                                            </View>
                                                                        }

                                                                    </View>
                                                                )
                                                            })
                                                        }

                                                    </TouchableOpacity>

                                                </ImageBackground>
                                                :
                                                <ImageBackground source={images.Mobile_empty_lowerdeck} resizeMode='stretch' style={{ height: 760, width: 393 + 50, alignSelf: 'center', alignItems: 'center', marginTop: 40, }} >

                                                    <TouchableOpacity disabled activeOpacity={1} onPress={() => { SingleScreen(0) }} style={{ backgroundColor: 'rgba(0, 0, 0, 0)', alignItems: 'center', zIndex: 1, marginTop: 55, height: screenHeight - 230, width: screenWidth }}>

                                                        {
                                                            state.SelectedFlight.map((items, index) => {
                                                                return (
                                                                    <TouchableOpacity key={index} activeOpacity={1} onPress={() => { SingleScreen(index) }} style={{ marginTop: items.CompartmentNo == 3 ? 70 : items.CompartmentNo == 4 ? 0 : 8, flexDirection: 'column', justifyContent: 'center', }}>
                                                                        {
                                                                            items.Locations.map((item) => {
                                                                                return (
                                                                                    item.RowArray != undefined ?
                                                                                        <View style={{ marginTop: 6, flexDirection: 'row', alignItems: 'center' }} >
                                                                                            {
                                                                                                item.RowArray.map((item, index) => {
                                                                                                    return (
                                                                                                        <View key={item.LocationNo} style={{ width: 25, backgroundColor: check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.white : colors.Locking_SeatBG, marginLeft: index == 1 ? 4 : 0, paddingVertical: 3, alignItems: 'center', justifyContent: 'center' }}>

                                                                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                                                                        </View>
                                                                                                    )
                                                                                                })
                                                                                            }
                                                                                        </View>
                                                                                        :

                                                                                        <View style={{ width: 55, backgroundColor: check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.white : colors.Locking_SeatBG, paddingVertical: 6, alignItems: 'center', justifyContent: 'center', marginTop: 6, }}>

                                                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                                                        </View>

                                                                                )
                                                                            })
                                                                        }

                                                                    </TouchableOpacity>
                                                                )
                                                            })
                                                        }

                                                    </TouchableOpacity>

                                                </ImageBackground>
                                        }

                                        <View style={{ position: 'absolute', zIndex: 1, top: 8, left: 0, }}>

                                            {state.Deck == "LOWER" ?
                                                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>

                                                    <View style={{ height: 28, marginHorizontal: 5, justifyContent: 'center', alignItems: 'center', }}>

                                                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>Compartment {SelectedCPTIndex.current + 1}</Text>

                                                    </View>

                                                    <TouchableOpacity activeOpacity={0.8} disabled={SelectedCPTIndex.current == 0 ? true : false} onPress={() => {
                                                        (SelectedCPTIndex.current = SelectedCPTIndex.current - 1);
                                                        setRefreshOnChange(new Date().getTime())
                                                    }} style={{ height: 28, width: 28, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: SelectedCPTIndex.current == 0 ? colors.grayopacity3 : colors.DotActive, borderWidth: 1, borderColor: colors.InputBorder }}>

                                                        <MaterialIcons name='arrow-back-ios' style={{ marginLeft: 5, fontSize: FontSize.Size14, color: SelectedCPTIndex.current == 0 ? colors.BackArrow : colors.white }} />

                                                    </TouchableOpacity>

                                                    <TouchableOpacity activeOpacity={0.8} disabled={SelectedCPTIndex.current == 4 ? true : false} onPress={() => {
                                                        SelectedCPTIndex.current = SelectedCPTIndex.current + 1;
                                                        setRefreshOnChange(new Date().getTime())
                                                    }} style={{ height: 28, width: 28, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: SelectedCPTIndex.current == 4 ? colors.grayopacity3 : colors.DotActive, borderWidth: 1, borderColor: colors.InputBorder, marginLeft: 6 }}>

                                                        <MaterialIcons name='arrow-back-ios' style={{ marginRight: 5, fontSize: FontSize.Size14, color: SelectedCPTIndex.current == 4 ? colors.BackArrow : colors.white, transform: [{ rotate: '180deg' }] }} />

                                                    </TouchableOpacity>

                                                </View>
                                                :
                                                <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                </View>
                                            }

                                            <View style={{ width: (screenWidth / 2.75), borderRadius: 5, borderColor: colors.InputBorder, borderWidth: 1, paddingHorizontal: 8, paddingTop: 5, paddingBottom: 5, alignItems: 'center', backgroundColor: colors.grayopacity3, marginLeft: 5 }}>

                                                <View style={{ width: '100%', marginTop: 0, }}>

                                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                                        <Text style={{ fontSize: FontSize.Size12, fontWeight: '700', color: colors.black, }}>Progress</Text>

                                                        {
                                                            state.Deck == "LOWER" ?
                                                                <ProgressBar key={RefreshProgress} style={{ height: 4, width: 40, borderRadius: 10, backgroundColor: colors.InputBorder }} progress={CPT1Progress} color={colors.ProgressGreen} />
                                                                :
                                                                <ProgressBar key={RefreshProgress} style={{ height: 4, width: 40, borderRadius: 10, backgroundColor: colors.InputBorder }} progress={TopDeckProgress} color={colors.ProgressGreen} />
                                                        }

                                                    </View>

                                                    <View style={{ marginTop: 5, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 2.5 }}>

                                                        <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>Total</Text>

                                                        {
                                                            state.Deck == "LOWER" ?
                                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{Get_Total_Location(SelectedCPTIndex.current)}</Text>
                                                                :
                                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{TopDeckTotal}</Text>
                                                        }

                                                    </View>

                                                    <View style={{ marginTop: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 2.5 }}>

                                                        <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>Loaded</Text>

                                                        {
                                                            state.Deck == "LOWER" ?
                                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{Get_Loaded_Location(SelectedCPTIndex.current)}</Text>
                                                                :
                                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.black, }}>{TopDeckLoaded}</Text>
                                                        }

                                                    </View>

                                                </View>

                                            </View>

                                        </View>

                                        <View style={{ position: 'absolute', zIndex: 1, top: 8, right: 5 }}>

                                            <TouchableOpacity activeOpacity={1} onPress={() => { props.navigation.navigate("Mobile_AllCompartment") }} style={{ paddingVertical: 10, marginTop: -15, zIndex: 4, }}>

                                                <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', textDecorationLine: 'underline', color: colors.DotActive, }}>All Compartments</Text>

                                            </TouchableOpacity>

                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                props.dispatch(Action.Set_Deck("TOP"));
                                                setRefreshOnChange(new Date().getTime())
                                            }} style={{ borderWidth: 1, borderColor: colors.InputBorder, padding: 10, borderRadius: 8, backgroundColor: state.Deck == "TOP" ? colors.DotActive : colors.WhiteOpacity5 }}>

                                                <Image source={images.FlightIcon} style={{ tintColor: state.Deck == "TOP" ? colors.white : colors.primary, height: 23, width: 23, resizeMode: 'stretch' }} />

                                                <Text style={{ fontSize: FontSize.Size14, marginTop: 4, color: state.Deck == "TOP" ? colors.white : colors.primary, fontWeight: '600' }}>Top Deck</Text>

                                            </TouchableOpacity>

                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                props.dispatch(Action.Set_Deck("LOWER"));
                                                setRefreshOnChange(new Date().getTime())
                                            }} style={{ marginTop: 10, borderWidth: 1, borderColor: colors.InputBorder, padding: 10, borderRadius: 8, backgroundColor: state.Deck == "LOWER" ? colors.DotActive : colors.WhiteOpacity5 }}>

                                                <Image source={images.FlightIcon} style={{ tintColor: state.Deck == "LOWER" ? colors.white : colors.primary, height: 23, width: 23, resizeMode: 'stretch' }} />

                                                <Text style={{ fontSize: FontSize.Size14, marginTop: 4, color: state.Deck == "LOWER" ? colors.white : colors.primary, fontWeight: '600' }}>Lower Deck</Text>

                                            </TouchableOpacity>

                                        </View>

                                    </View>

                                </ScrollView>
                    }

                </ScrollView>
            }

            {ShowLoader && <Loader visible={ShowLoader} />}

            {state.Show_Notification && <NotificationPopup />}

            {
                ShowCustomAlertPopup &&
                <CustomAlertpopup
                    Title={alerttitle == "" ? "alerttitle FV" : alerttitle}
                    ongoBackPress={() => {
                        RollbackChanges();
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

            {
                ShowSignaturepopup &&
                <SignaturePopup
                    Close={() => { setShowSignaturepopup(false) }}
                    onPress={(image) => {
                        EreadbackComplete_validation(image)
                    }}
                />
            }

            {
                (ShowAlert && ShowAlertTitle !== "") &&
                <Alertpopup
                    Title={ShowAlertTitle}
                    Screen={"MasterSingle"}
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

        </View >
    )
})

export default connect()(FlightView);
