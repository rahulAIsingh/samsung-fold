import {
    ImageBackground, BackHandler, Text, TouchableOpacity,
    View, Platform, SafeAreaView, StatusBar, Dimensions, Image, ScrollView,
    RefreshControl,
, useWindowDimensions} from 'react-native'
import { useCallback, useEffect, useState } from 'react'
import images from '../../Utility/Images';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import NetInfo from "@react-native-community/netinfo";

import AsyncStorage from '@react-native-async-storage/async-storage';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';

import * as Action from '../../Utility/Redux/actions';
import * as Auth from '../../Utility/Apis/auth';

const {width: screenWidth} = useWindowDimensions();
const {height: screenHeight} = useWindowDimensions();

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { connect, useDispatch, useSelector } from 'react-redux';

import Loader from '../Component/Loader';
import Special_Instructions_popup from '../Component/Special_Instructions_popup';
import SignaturePopup from '../Component/SignaturePopup';
import moment from 'moment';
import NotificationPopup from '../Component/NotificationPopup';

import SQLite from 'react-native-sqlite-2';
import Alertpopup from '../Component/Alertpopup';
import ImageNotificationPopup from '../Component/ImageNotificationPopup';
import BRSSearchPopup from '../Component/BRSSearchPopup';
import { Rolls } from '../../Utility/Rollids';
import { Decryptions, Encryptions } from '../../Utility/Encryption';
import BlinkBox from '../Component/BlinkBox';
import Const from '../../Utility/Const';
let db = SQLite.openDatabase({ name: 'EreadbackDatabase.db' });

const NarrowBody_AllCompartment = (props) => {
    const state = useSelector(state => state);
    const dispatch = useDispatch();

    const [ShowLoader, setShowLoader] = useState(false);

    const [ShowSpecialInstruction, setShowSpecialInstruction] = useState(false);
    const [Special_Instructions_text, setSpecial_Instructions_text] = useState(state.FlightDetail.SpecalInstructions);

    const [ShowSignaturepopup, setShowSignaturepopup] = useState(false);
    const [SignatureImage, setSignatureImage] = useState(Decryptions(state.FlightDetail.Signature));

    const [ShowAlert, setShowAlert] = useState(false);
    const [ShowAlertTitle, setShowAlertTitle] = useState("");

    const [RefreshView, setRefreshView] = useState(0);

    const [ShowBRSSearchPopup, setShowBRSSearchPopup] = useState(false);

    const [TotalCheckedIn, setTotalCheckedIn] = useState("");
    const [TotalScanned, setTotalScanned] = useState("");

    const [NotificationList, setNotificationList] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const [refreshingapi, setRefreshingapi] = useState(false);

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

    // Refresh screen after api call
    useEffect(() => {
        setSignatureImage(Decryptions(state.FlightDetail.Signature));
        setSpecial_Instructions_text(state.FlightDetail.SpecalInstructions);
        setRefreshView(new Date().getTime())
        setShowLoader(false)

        if (check_true(state.FlightDetail.BrsValidation)) {
            Get_BRS_info();
        }

        return () => {

        }
    }, [state.Refresh_all_screen])

    const Get_BRS_info = async () => {

        try {

            let Id = await Encryptions(state.FlightId);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("YYYY-MM-DD").toString());
            let LR = await Encryptions(state.FlightDetail.LirVersion);
            let CNo = await Encryptions(0);

            let request = {
                "FlightNo": FN,
                "FlightDate": FD,
                "LocationNo": "",
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "T",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ELirVersion": LR,
                "ECompartmentNo": CNo
            };

            let responseJson = await props.dispatch(Auth.Get_FlightBRSData(request, props, setShowLoader));

            if (responseJson.IsSuccess) {
                setShowLoader(false);
                setTotalCheckedIn(responseJson.TotalCheckedIn)
                setTotalScanned(responseJson.TotalScanned)
            }
            else {
                setShowLoader(false);
            }
        } catch (error) {

        }
    }

    const handleBackButton = () => {
        return true;
    }

    // Api call for SpecialLoadingInstruction
    const SpecialLoadingInstruction_Apicall = async (SpecalInstructions) => {

        setShowLoader(true);

        let Id = await Encryptions(state.FlightId);
        let FN = await Encryptions(state.FlightDetail.FlightNo);
        let FD = await Encryptions(state.FlightDetail.FlightDate);
        let LR = await Encryptions(state.FlightDetail.LirVersion);

        let request = {
            "SpecalInstructions": SpecalInstructions,
            "FlightNo": FN,
            "FlightDate": FD,
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "T",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LR
        };

        let responseJson = await props.dispatch(Auth.Get_SpecialLoadingInstruction(request, props, setShowLoader));

        if (responseJson.IsSuccess) {
            setShowLoader(false);
            Update_SpecialLoadingInstruction(state.FlightId, SpecalInstructions)
        }
        else {
            setShowLoader(false);
            alert(responseJson.ResponseMessage);
        }

    }

    // Update local db for SpecialLoadingInstruction
    const Update_SpecialLoadingInstruction = async (FlightId, SpecialLoadingInstruction) => {

        let query = `UPDATE FlightLIR SET SpecalInstructions = '${SpecialLoadingInstruction}' WHERE FlightId = '${FlightId}'`;

        db.transaction(function (tx) {

            tx.executeSql(
                query,
                [],
                (tx, results) => {

                    if (results.rowsAffected > 0) {
                        console.log('Successfully FlightLIR Updation.');

                    }
                    else {
                        console.log('Failed FlightLIR Updation.');
                    }
                },
                (tx, error) => {
                    console.log('Updation FlightLIR error');
                }
            );

        });

    }

    // Validation for Signature
    const EreadbackComplete_validation = (image) => {

        if (image.trim() == "") {
            alert("Signature Required");
        }
        else {
            setShowSignaturepopup(false)
            EreadbackComplete_APi(image);
        }

    }

    // Api call for EReadback Complete
    const EreadbackComplete_APi = async (image) => {

        try {
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);
            let LR = await Encryptions(state.FlightDetail.LirVersion);

            let signature = await Encryptions(image);

            let request = {
                "Signature": signature,
                "FlightNo": FN,
                "FlightDate": FD,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "T",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ELirVersion": LR
            };

            let responseJson = await props.dispatch(Auth.EReadbackFinal(request, props, setShowLoader));
            if (responseJson.IsSuccess) {
                setShowLoader(false);
                if (responseJson.IsEreadbackFinal) {
                    setShowAlert(true);
                    setShowAlertTitle(responseJson.ResponseMessage)
                    props.dispatch(Action.SetRefresh_local_data_array(0));
                    props.navigation.reset({
                        index: 0,
                        routes: [{ name: 'Dashboard' }],
                    });
                }
                else {
                    setSignatureImage(Decryptions(state.FlightDetail.Signature));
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

        }
    }

    // Get container data from Compartment 4
    const Get_CPT4_Data = () => {
        return state.SelectedFlight[3];
    }

    // Get container data from Compartment 3
    const Get_CPT3_Data = () => {
        return state.SelectedFlight[2];
    }

    // Get container data from Compartment 2
    const Get_CPT2_Data = () => {
        return state.SelectedFlight[1];
    }

    // Get container data from Compartment 1
    const Get_CPT1_Data = () => {
        return state.SelectedFlight[0];
    }

    // Validation for false
    const check_false = (Value) => {
        return String(Value).toLowerCase() === "false";
    }

    // Validation for true
    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    // Navigation
    const Navigate_To_Single_Compartment = async (Selected) => {
        let RoleName = await AsyncStorage.getItem("RoleName")

        if (Rolls[RoleName] != "Controller") {
            props.dispatch(Action.SetSelectedCompartment(Selected));
            props.navigation.push("NarrowBody_SingleCompartment");
        }
    }

    // Check oldValue
    const OldValue = (item) => {

        let flag = false;

        if (item.OldValue != null && item.OldValue != "" && item.OldValue != item.Remarks) {
            flag = true;
        }

        return flag;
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
        props.navigation.push("NarrowBody_SingleCompartment");
    }

    const onRefresh = () => {
        GetNotificationList(setRefreshing);
    }

    const Checklist_Api = async (item) => {

        try {
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LNo = await Encryptions(item.LocationNo);
            let CNo = await Encryptions(item.CompartmentNo);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);
            let LV = await Encryptions(state.FlightDetail.LirVersion);

            const request = {
                "UserName": await AsyncStorage.getItem("UserId"),
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "T",
                "AppVersion": Const.Appversion,
                "FlightNo": FN,
                "FlightDate": FD,
                "LocationNo": LNo,
                "EFlightID": Id,
                "ECompartmentNo": CNo,
                "ELirVersion": LV,
                "IsCheckFlag": !check_true(item.IsCheckFlag)
            }

            let responseJson = await props.dispatch(Auth.ChecklistAcceptance(request, props, setShowLoader));

            if (responseJson.IsSuccess) {
                props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
            }
            else {
                setShowLoader(false);

                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }


        } catch (error) {
            setShowLoader(false);
        }
        finally {
            setShowLoader(false);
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

                        <View style={{ flexDirection: 'row', paddingHorizontal: 16, marginTop: 5, justifyContent: 'space-between', alignItems: 'center' }}>

                            <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                <TouchableOpacity activeOpacity={0.8} onPress={() => { props.navigation.navigate("NarrowBody_FlightView") }} style={{ flexDirection: 'row', alignItems: 'center', zIndex: 0 }} >

                                    <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, marginRight: 5 }} />

                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.primary, marginTop: -1.5 }}>Flight View</Text>

                                </TouchableOpacity>

                                {state.ShowNotificationImage &&
                                    <TouchableOpacity activeOpacity={1} onPress={() => { GetNotificationList(setShowLoader) }} style={{ padding: 6, marginLeft: 8, zIndex: 0 }}>

                                        <MaterialCommunityIcons name='bell' size={FontSize.Size20} color={colors.DotActive} />

                                        {state.ShownotificationDot && <View style={{ height: 10, width: 10, borderRadius: 5, backgroundColor: colors.PartialReadback, position: 'absolute', top: 5, right: 5, zIndex: 2 }} />}

                                    </TouchableOpacity>
                                }

                            </View>

                            {
                                check_true(state.FlightDetail.BrsValidation) &&
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.black, }}>{`Baggage Count - ${TotalScanned == null ? "0" : TotalScanned}/${TotalCheckedIn == null ? "0" : TotalCheckedIn}`}</Text>

                                    <TouchableOpacity activeOpacity={1} onPress={() => { setShowBRSSearchPopup(true) }} style={{ paddingHorizontal: 8, paddingVertical: 5, }}>

                                        <Ionicons name='search' size={FontSize.Size20} color={colors.black} />

                                    </TouchableOpacity>

                                </View>
                            }

                            {Rolls[state.RoleName] == "Master" &&
                                <TouchableOpacity activeOpacity={1} onPress={() => { setShowSignaturepopup(true) }} style={{ paddingHorizontal: 20, borderRadius: 10, backgroundColor: colors.DotActive, paddingVertical: 4 }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '600', color: colors.white, }}>eReadback Complete</Text>

                                </TouchableOpacity>
                            }

                        </View>

                        <View style={{ width: "100%", marginTop: 5, height: '50%', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>

                            <TouchableOpacity activeOpacity={1} onPress={() => { Navigate_To_Single_Compartment(3) }} style={{ width: '22%', height: '100%', marginLeft: '0%', alignItems: 'center', }}>

                                <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>HOLD 4</Text>

                                </View>

                                <View style={{ width: '100%', height: '10%', alignItems: 'center', flexDirection: 'row' }}>

                                    {
                                        check_true(Get_CPT4_Data()?.IsShowDoor) && Get_CPT4_Data()?.VAlign == "T" &&

                                        <View style={{ height: '100%', width: Get_CPT4_Data()?.DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT4_Data()?.LeftMargin + "%" }}>

                                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                            <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                        </View>

                                    }

                                </View>

                                <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT4_Data().IsShowDoor) && Get_CPT4_Data().VAlign == "T" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                                    {
                                        Get_CPT4_Data().Locations.map((item, index) => {
                                            return (
                                                <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT4_Data().NoOfColumns + "%" }}>

                                                    {
                                                        item.RowArray == undefined ?
                                                            <BlinkBox
                                                                item={item}
                                                                onLongPress={() => Checklist_Api(item)}
                                                                Navigate_To_Single_Compartment={() => {
                                                                    Navigate_To_Single_Compartment(3)
                                                                }}
                                                                blinking={false}>

                                                                <View key={item.LocationNo} style={{
                                                                    height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor:
                                                                        check_false(item.IsOperationClose) ?
                                                                            check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Light_Yellow : colors.Locking_SeatBG,
                                                                }} >

                                                                    <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                                    <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                                        <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                            {
                                                                                check_true(item.IsLocked) &&
                                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                            }

                                                                            {
                                                                                (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" && check_false(item.BOverride) &&
                                                                                <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                                            }


                                                                        </View>

                                                                        {
                                                                            item.Remarks.length == 1 ?
                                                                                <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                                :
                                                                                <Text style={{ fontSize: FontSize.Size9, fontWeight: '400', textAlign: 'center', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                        }

                                                                    </View>

                                                                </View>

                                                            </BlinkBox>
                                                            :
                                                            item.RowArray.map((item, index) => {
                                                                return (
                                                                    <View key={item.LocationNo} style={{
                                                                        height: '50%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor:
                                                                            check_false(item.IsOperationClose) ?
                                                                                check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Light_Yellow : colors.Locking_SeatBG,
                                                                    }}>

                                                                        {
                                                                            index == 0 &&
                                                                            <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                                        }

                                                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                                            <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                                {
                                                                                    check_true(item.IsLocked) &&
                                                                                    <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                                }

                                                                                {
                                                                                    (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" && check_false(item.BOverride) &&
                                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                                                }


                                                                            </View>

                                                                            {
                                                                                item.Remarks.length == 1 ?
                                                                                    <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                                    :
                                                                                    <Text numberOfLines={4} style={{ fontSize: FontSize.Size9, fontWeight: '400', textAlign: 'center', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                            }

                                                                        </View>

                                                                        {
                                                                            index == 1 &&
                                                                            <Text style={{ marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                                        }

                                                                    </View>
                                                                )
                                                            })
                                                    }

                                                </View>
                                            )
                                        })
                                    }

                                </View>

                                <View style={{ width: '100%', height: '10%', alignItems: 'center', flexDirection: 'row' }}>

                                    {
                                        check_true(Get_CPT4_Data().IsShowDoor) && Get_CPT4_Data().VAlign == "B" &&

                                        <View style={{ height: '100%', width: Get_CPT4_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT4_Data().LeftMargin + "%", marginTop: 2 }}>

                                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                            <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                        </View>

                                    }

                                </View>

                            </TouchableOpacity>

                            <TouchableOpacity activeOpacity={1} onPress={() => { Navigate_To_Single_Compartment(2) }} style={{ width: '30%', height: '100%', marginLeft: '0%', alignItems: 'center', }}>

                                <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>HOLD 3</Text>

                                </View>

                                <View style={{ width: '100%', height: '10%', alignItems: 'center', flexDirection: 'row' }}>

                                    {
                                        check_true(Get_CPT3_Data().IsShowDoor) && Get_CPT3_Data().VAlign == "T" &&

                                        <View style={{ height: '100%', width: Get_CPT3_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT3_Data().LeftMargin + "%" }}>

                                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                            <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                        </View>

                                    }

                                </View>

                                <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT3_Data().IsShowDoor) && Get_CPT3_Data().VAlign == "T" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                                    {
                                        Get_CPT3_Data().Locations.map((item, index) => {
                                            return (
                                                <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT3_Data().NoOfColumns + "%" }}>

                                                    {
                                                        item.RowArray == undefined ?
                                                            <BlinkBox
                                                                item={item}
                                                                onLongPress={() => Checklist_Api(item)}
                                                                Navigate_To_Single_Compartment={() => {
                                                                    Navigate_To_Single_Compartment(2)
                                                                }}
                                                                blinking={false}>

                                                                <View key={item.LocationNo} style={{
                                                                    height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor:
                                                                        check_false(item.IsOperationClose) ?
                                                                            check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Light_Yellow : colors.Locking_SeatBG,
                                                                }} >

                                                                    <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                                    <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                                        <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                            {
                                                                                check_true(item.IsLocked) &&
                                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                            }

                                                                            {
                                                                                (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" && check_false(item.BOverride) &&
                                                                                <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                                            }


                                                                        </View>

                                                                        {
                                                                            item.Remarks.length == 1 ?
                                                                                <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                                :
                                                                                <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                        }

                                                                    </View>

                                                                </View>

                                                            </BlinkBox>
                                                            :
                                                            item.RowArray.map((item, index) => {
                                                                return (
                                                                    <View key={item.LocationNo} style={{
                                                                        height: '50%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor:
                                                                            check_false(item.IsOperationClose) ?
                                                                                check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Light_Yellow : colors.Locking_SeatBG,
                                                                    }}>

                                                                        {
                                                                            index == 0 &&
                                                                            <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                                        }

                                                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                                            <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                                {
                                                                                    check_true(item.IsLocked) &&
                                                                                    <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                                }

                                                                                {
                                                                                    (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" && check_false(item.BOverride) &&
                                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                                                }


                                                                            </View>

                                                                            {
                                                                                item.Remarks.length == 1 ?
                                                                                    <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                                    :
                                                                                    <Text numberOfLines={4} style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                            }

                                                                        </View>

                                                                        {
                                                                            index == 1 &&
                                                                            <Text style={{ marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                                        }

                                                                    </View>
                                                                )
                                                            })
                                                    }

                                                </View>
                                            )
                                        })
                                    }

                                </View>

                                <View style={{ width: '100%', height: '10%', alignItems: 'center', flexDirection: 'row' }}>

                                    {
                                        check_true(Get_CPT3_Data().IsShowDoor) && Get_CPT3_Data().VAlign == "B" &&

                                        <View style={{ height: '100%', width: Get_CPT3_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT3_Data().LeftMargin + "%", marginTop: 2 }}>

                                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                            <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                        </View>

                                    }

                                </View>

                            </TouchableOpacity>

                            <TouchableOpacity activeOpacity={1} onPress={() => { Navigate_To_Single_Compartment(1) }} style={{ width: '25%', height: '100%', marginLeft: '0.5%', alignItems: 'center', }}>

                                <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>HOLD 2</Text>

                                </View>

                                <View style={{ width: '100%', height: '10%', alignItems: 'center', flexDirection: 'row' }}>

                                    {
                                        check_true(Get_CPT2_Data().IsShowDoor) && Get_CPT2_Data().VAlign == "T" &&

                                        <View style={{ height: '100%', width: Get_CPT2_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT2_Data().LeftMargin + "%" }}>

                                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                            <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                        </View>

                                    }

                                </View>

                                <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT2_Data().IsShowDoor) && Get_CPT2_Data().VAlign == "T" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                                    {
                                        Get_CPT2_Data().Locations.map((item, index) => {
                                            return (
                                                <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT2_Data().NoOfColumns + "%" }}>

                                                    {
                                                        item.RowArray == undefined ?
                                                            <BlinkBox
                                                                item={item}
                                                                onLongPress={() => Checklist_Api(item)}
                                                                Navigate_To_Single_Compartment={() => {
                                                                    Navigate_To_Single_Compartment(1)
                                                                }}
                                                                blinking={false}>

                                                                <View key={item.LocationNo} style={{
                                                                    height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor:
                                                                        check_false(item.IsOperationClose) ?
                                                                            check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Light_Yellow : colors.Locking_SeatBG,
                                                                }} >

                                                                    <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                                    <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                                        <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                            {
                                                                                check_true(item.IsLocked) &&
                                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                            }

                                                                            {
                                                                                (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" && check_false(item.BOverride) &&
                                                                                <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                                            }


                                                                        </View>

                                                                        {
                                                                            item.Remarks.length == 1 ?
                                                                                <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                                :
                                                                                <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                        }

                                                                    </View>

                                                                </View>

                                                            </BlinkBox>
                                                            :
                                                            item.RowArray.map((item, index) => {
                                                                return (
                                                                    <View key={item.LocationNo} style={{
                                                                        height: '50%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor:
                                                                            check_false(item.IsOperationClose) ?
                                                                                check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Light_Yellow : colors.Locking_SeatBG,
                                                                    }}>

                                                                        {
                                                                            index == 0 &&
                                                                            <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                                        }

                                                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                                            <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                                {
                                                                                    check_true(item.IsLocked) &&
                                                                                    <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                                }

                                                                                {
                                                                                    (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" && check_false(item.BOverride) &&
                                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                                                }


                                                                            </View>

                                                                            {
                                                                                item.Remarks.length == 1 ?
                                                                                    <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                                    :
                                                                                    <Text numberOfLines={4} style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                            }

                                                                        </View>

                                                                        {
                                                                            index == 1 &&
                                                                            <Text style={{ marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                                        }

                                                                    </View>
                                                                )
                                                            })
                                                    }

                                                </View>
                                            )
                                        })
                                    }

                                </View>

                                <View style={{ width: '100%', height: '10%', alignItems: 'center', flexDirection: 'row' }}>

                                    {
                                        check_true(Get_CPT2_Data().IsShowDoor) && Get_CPT2_Data().VAlign == "B" &&

                                        <View style={{ height: '100%', width: Get_CPT2_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT2_Data().LeftMargin + "%", marginTop: 2 }}>

                                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                            <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                        </View>

                                    }

                                </View>

                            </TouchableOpacity>

                            <TouchableOpacity activeOpacity={1} onPress={() => { Navigate_To_Single_Compartment(0) }} style={{ width: '20%', height: '100%', marginLeft: '0%', alignItems: 'center', }}>

                                <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>HOLD 1</Text>

                                </View>

                                <View style={{ width: '100%', height: '10%', alignItems: 'center', flexDirection: 'row' }}>

                                    {
                                        check_true(Get_CPT1_Data().IsShowDoor) && Get_CPT1_Data().VAlign == "T" &&

                                        <View style={{ height: '100%', width: Get_CPT1_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT1_Data().LeftMargin + "%" }}>

                                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                            <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                        </View>

                                    }

                                </View>

                                <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT1_Data().IsShowDoor) && Get_CPT1_Data().VAlign == "T" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                                    {
                                        Get_CPT1_Data().Locations.map((item, index) => {
                                            return (
                                                <View key={index} style={{ height: '100%', width: item.RowArray != undefined && item.RowArray.length == 0 ? GetEmpty_RowArray(Get_CPT1_Data()) == 0 ? 20 : 10 : (parseInt('100%') - 0) / Get_CPT1_Data().NoOfColumns + "%" }}>

                                                    {
                                                        item.RowArray == undefined ?
                                                            <BlinkBox
                                                                item={item}
                                                                onLongPress={() => Checklist_Api(item)}
                                                                Navigate_To_Single_Compartment={() => {
                                                                    Navigate_To_Single_Compartment(0)
                                                                }}
                                                                blinking={false}>

                                                                <View key={item.LocationNo} style={{
                                                                    height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor:
                                                                        check_false(item.IsOperationClose) ?
                                                                            check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Light_Yellow : colors.Locking_SeatBG,
                                                                }} >

                                                                    <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                                    <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                                        <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                            {
                                                                                check_true(item.IsLocked) &&
                                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                            }

                                                                            {
                                                                                (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" && check_false(item.BOverride) &&
                                                                                <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                                            }


                                                                        </View>

                                                                        {
                                                                            item.Remarks.length == 1 ?
                                                                                <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                                :
                                                                                <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                        }

                                                                    </View>

                                                                </View>

                                                            </BlinkBox>
                                                            :
                                                            item.RowArray.map((item, index) => {
                                                                return (
                                                                    <View key={item.LocationNo} style={{
                                                                        height: '50%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor:
                                                                            check_false(item.IsOperationClose) ?
                                                                                check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Light_Yellow : colors.Locking_SeatBG,
                                                                    }}>

                                                                        {
                                                                            index == 0 &&
                                                                            <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                                        }

                                                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                                            <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                                {
                                                                                    check_true(item.IsLocked) &&
                                                                                    <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                                }

                                                                                {
                                                                                    (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" && check_false(item.BOverride) &&
                                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                                                }


                                                                            </View>

                                                                            {
                                                                                item.Remarks.length == 1 ?
                                                                                    <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                                    :
                                                                                    <Text numberOfLines={4} style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                            }

                                                                        </View>

                                                                        {
                                                                            index == 1 &&
                                                                            <Text style={{ marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                                        }

                                                                    </View>
                                                                )
                                                            })
                                                    }

                                                </View>
                                            )
                                        })
                                    }

                                </View>

                                <View style={{ width: '100%', height: '10%', alignItems: 'center', flexDirection: 'row' }}>

                                    {
                                        check_true(Get_CPT1_Data().IsShowDoor) && Get_CPT1_Data().VAlign == "B" &&

                                        <View style={{ height: '100%', width: Get_CPT1_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT1_Data().LeftMargin + "%", marginTop: 2 }}>

                                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                            <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                        </View>

                                    }

                                </View>

                            </TouchableOpacity>

                        </View>

                        <View key={RefreshView} style={{ flex: 1, width: "100%", marginTop: 5, flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center' }}>

                            <View style={{ width: "31%", height: '95%', backgroundColor: colors.WhiteOpacity5, borderRadius: 10, borderWidth: 1, borderColor: colors.InputBorder, paddingTop: 10, paddingBottom: 10, paddingLeft: 10, paddingRight: 10 }}>

                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

                                    <Text style={{ fontSize: FontSize.Size12, color: colors.primary, fontWeight: '700' }}>Special Instructions</Text>

                                </View>

                                <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400' }}>{Special_Instructions_text}</Text>

                            </View>

                            <View style={{ width: "31%", height: '95%', backgroundColor: colors.WhiteOpacity5, borderRadius: 10, borderWidth: 1, borderColor: colors.InputBorder, padding: 10 }}>

                                <Text style={{ fontSize: FontSize.Size12, color: colors.primary, fontWeight: '700' }}>Special Load Details</Text>

                                <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400' }}>{state.FlightDetail.LoadingInstructions}</Text>

                            </View>

                            <View style={{ width: "31%", height: '95%', backgroundColor: colors.WhiteOpacity5, borderRadius: 10, borderWidth: 1, borderColor: colors.InputBorder, paddingBottom: 5, paddingLeft: 10, paddingRight: 10 }}>

                                <View style={{ flex: 1 }}>

                                    <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' }}>

                                        <ScrollView style={{}} showsVerticalScrollIndicator={false}>

                                            <Text style={{ width: '100%', fontSize: FontSize.Size10, marginTop: 8, color: colors.black, fontWeight: '400' }}>{state.FlightDetail.Declarations}</Text>

                                        </ScrollView>

                                    </View>

                                </View>

                                <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>

                                    <View style={{}}>

                                        <Image source={{ uri: SignatureImage == "" ? "data:image/png;base64," : SignatureImage }} style={{ height: 30, width: 50, resizeMode: 'stretch' }} />

                                        <Text style={{ fontSize: FontSize.Size10, marginTop: -2, color: colors.primary, fontWeight: '500' }}>Signature</Text>

                                    </View>

                                    <View style={{}}>

                                        <Text style={{ fontSize: FontSize.Size10, color: colors.black, fontWeight: '500' }}>{state.FlightDetail.PrintBy}</Text>

                                        <Text style={{ fontSize: FontSize.Size10, color: colors.primary, fontWeight: '500' }}>Print Name</Text>

                                    </View>

                                </View>

                            </View>

                        </View>

                    </View>

                </ImageBackground>

            </ScrollView >

            {
                ShowSpecialInstruction &&
                <Special_Instructions_popup
                    Close={() => { setShowSpecialInstruction(false) }}
                    onPress={(text) => {
                        SpecialLoadingInstruction_Apicall(text);
                        setSpecial_Instructions_text(text);
                        setShowSpecialInstruction(false)
                    }}
                    defaultValue={Special_Instructions_text}
                />
            }

            {
                ShowSignaturepopup &&
                <SignaturePopup
                    Close={() => { setShowSignaturepopup(false) }}
                    onPress={(image) => {
                        setSignatureImage(image);
                        EreadbackComplete_validation(image)
                    }}
                />
            }

            {state.ImageNotificationMessage != "" &&
                <ImageNotificationPopup
                    data={NotificationList}
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    onPress={(item) => { ReadNotification(item) }}
                />}

            {state.Show_Notification && <NotificationPopup />}

            {
                ShowBRSSearchPopup &&
                <BRSSearchPopup
                    AircraftType={"Narrow"}
                    Title={"Baggage Search"}
                    setShowLoader={setShowLoader}
                    Close={() => { setShowBRSSearchPopup(false) }}
                    onPress={() => { setShowBRSSearchPopup(false) }}
                />
            }

            {(ShowAlert && ShowAlertTitle !== "") &&
                <Alertpopup
                    Title={ShowAlertTitle == "" ? "al1" : ShowAlertTitle}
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

export default connect()(NarrowBody_AllCompartment);
