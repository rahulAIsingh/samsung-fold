import {
    ImageBackground, BackHandler, Text, TouchableOpacity,
    View, Platform, SafeAreaView, StatusBar, Dimensions, Image, TextInput, useWindowDimensions
} from 'react-native'
import { useEffect, useState } from 'react'
import images from '../../Utility/Images';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import { NativeModules } from 'react-native';
const { OrientationModule } = NativeModules;

import NetInfo from "@react-native-community/netinfo";

import Ionicons from 'react-native-vector-icons/Ionicons';

import * as Action from '../../Utility/Redux/actions';
import * as Auth from '../../Utility/Apis/auth';

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { connect, useSelector } from 'react-redux';

import Const from '../../Utility/Const';
import Loader from '../Component/Loader';
import DotIndicator from '../Component/DotIndicator';

import TableCreation from '../../Utility/DB/TableCreation';
import DeviceInfo from 'react-native-device-info';
import Logoutpopup from '../Component/Logoutpopup';

import AsyncStorage from '@react-native-async-storage/async-storage';
import Alertpopup from '../Component/Alertpopup';
import { Encryptions } from '../../Utility/Encryption';
import { Rolls } from '../../Utility/Rollids';
import Loginwith from '../Component/Loginwith';

const Login = (props) => {
    const state = useSelector(state => state);
    const { width: screenWidth, height: screenHeight } = useWindowDimensions();

    const data = [
        {
            "Title": "Maximize Efficiency and Reduce Errors with Our Flight Cargo Software",
            "Description": "Take Control of Your Air Cargo Management"
        },
        {
            "Title": "Reduce Errors with Our Flight Cargo Software",
            "Description": "Take Control of Your Air Cargo Management"
        },
        {
            "Title": "Maximize Efficiency and Reduce Errors with Our Flight Cargo Software",
            "Description": "Take Control of Your Air Cargo Management"
        },
        {
            "Title": "Reduce Errors with Our Flight Cargo Software",
            "Description": "Take Control of Your Air Cargo Management"
        },
        {
            "Title": "Maximize Efficiency and Reduce Errors with Our Flight Cargo Software",
            "Description": "Take Control of Your Air Cargo Management"
        },
        {
            "Title": "Reduce Errors with Our Flight Cargo Software",
            "Description": "Take Control of Your Air Cargo Management"
        },
    ]

    const [ShowAlert, setShowAlert] = useState(false);
    const [ShowAlertTitle, setShowAlertTitle] = useState("");

    const [ShowLoader, setShowLoader] = useState(false);
    const [ShowPassword, setShowPassword] = useState(true);

    const [ShowLogoutPopup, setShowLogoutPopup] = useState(false);

    const [Message, setMessage] = useState("");

    const [Userid, setUserid] = useState("");
    const [Password, setPassword] = useState("");

    const [SerialNo, setSerialNo] = useState("");

    const [showUI, setshowUI] = useState(false);

    const [ShowLoginwith, setShowLoginwith] = useState(false);
    const [responseJson, setresponseJson] = useState(false);

    const get_deviceid = async () => {
        setSerialNo(await DeviceInfo.syncUniqueId());
    }

    useEffect(() => {
        // Unlock all orientations for foldables to prevent forcing portrait/landscape 
        // which can cause letterboxing on squarish ratio foldable screens.
        OrientationModule.unlockAllOrientations();

        get_deviceid();

        setTimeout(() => {
            setshowUI(true);
        }, 1500);

        Sqlite_DB_setup();

        const unsubscribe = NetInfo.addEventListener(state => {
            props.dispatch(Action.NetworkConnection(state.isConnected));
        });
        BackHandler.addEventListener('hardwareBackPress', handleBackButton);
        return () => {
            unsubscribe();
            BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
        }
    }, []);



    const handleBackButton = () => {
        BackHandler.exitApp();
        return true;
    }

    const Sqlite_DB_setup = () => {

        TableCreation.DeleteLandingFlights();
        TableCreation.DeleteFlights();
        TableCreation.createLandingFlights();
        TableCreation.createFlights();

        TableCreation.DeleteLandingFlightLIR();
        TableCreation.DeleteFlightLIR();
        TableCreation.createLandingFlightLIR();
        TableCreation.createFlightLIR();

        TableCreation.DeleteLandingCompartments();
        TableCreation.DeleteCompartments();
        TableCreation.createLandingCompartments();
        TableCreation.createCompartments();

        TableCreation.DeleteLandingLocations();
        TableCreation.DeleteLocations();
        TableCreation.createLandingLocations();
        TableCreation.createLocations();

        TableCreation.DeleteLandingPallets();
        TableCreation.DeletePallets();
        TableCreation.createLandingPallets();
        TableCreation.createPallets();

        TableCreation.DeleteLandingBaggages();
        TableCreation.DeleteBaggages();
        TableCreation.createLandingBaggages();
        TableCreation.createBaggages();

        TableCreation.DeleteLandingBagTag();
        TableCreation.DeleteBagTag();
        TableCreation.createLandingBagTag();
        TableCreation.createBagTag();

        TableCreation.DeleteLandingSpecialTags();
        TableCreation.DeleteSpecialTags();
        TableCreation.createLandingSpecialTags();
        TableCreation.createSpecialTags();
    }

    const Login = async () => {

        if (state.netconection) {

            AsyncStorage.clear();

            if (Userid.trim() == "") {
                setShowAlertTitle(Const.UserName)
                setShowAlert(true)

            }
            else if (Password.trim() == "") {
                setShowAlertTitle(Const.Password)
                setShowAlert(true)

            }
            else {

                let SerialNo = await DeviceInfo.syncUniqueId();

                let user = await Encryptions(Userid.trim());
                let pass = await Encryptions(Password.trim());

                let request = {
                    "UserName": user,
                    "Password": pass,
                    "DeviceToken": "",
                    "SerialNo": SerialNo,
                    "isPermissionToLogout": false
                }

                setShowLoader(true)
                let responseJson = await props.dispatch(Auth.Login(request, setShowLoader))

                setShowLoader(false);

                if (responseJson.IsAutoLogout) {
                    setMessage(responseJson.ResponseMessage);
                    setShowLogoutPopup(true);
                }
                else if (responseJson.IsSuccess) {
                    setMessage("");
                    setresponseJson(responseJson);

                    AsyncStorage.setItem("SerialNo", request.SerialNo);
                    AsyncStorage.setItem("UserId", request.UserName);

                    AsyncStorage.setItem("AirportList", JSON.stringify(responseJson?.UserDetails?.UserStations));

                    if (responseJson?.UserDetails?.IsSwitchRole) {
                        setShowLoginwith(true);
                    }
                    else {
                        login_final(responseJson, true, "");
                    }

                } else {

                    setShowAlertTitle(responseJson.ResponseMessage)
                    setShowAlert(true)
                }

            }

        } else {
            setShowAlertTitle(Const.Internet)
            setShowAlert(true)

        }

    }

    const handleLongPress = () => {
        setShowPassword(x => !x)
    };

    const handleLongPressOut = () => {
        setShowPassword(x => !x)
    };

    const ForceLogout = async () => {

        if (state.netconection) {

            if (Userid.trim() == "") {
                setShowAlertTitle(Const.UserName)
                setShowAlert(true)

            }
            else {

                let SerialNo = await DeviceInfo.syncUniqueId();

                let user = await Encryptions(Userid.trim());

                let request = {
                    "UserName": user,
                    "SerialNo": SerialNo,
                    "App": "T"
                }
                setShowLogoutPopup(false);

                setShowLoader(true)
                let responseJson = await props.dispatch(Auth.Force_Logout_Api(request, setShowLoader))

                if (responseJson.IsSuccess) {

                    Login();
                } else {
                    setShowLoader(false);

                    setShowAlertTitle(responseJson.ResponseMessage)
                    setShowAlert(true)
                }

            }

        } else {
            setShowAlertTitle(Const.Internet)
            setShowAlert(true)

        }

    }

    const login_final = (responseJson, direct, val) => {

        try {

            props.dispatch(Action.Clear_Storage());
            AsyncStorage.setItem("IsLogin", "true");
            AsyncStorage.setItem("DeviceToken", responseJson.DeviceToken);
            props.dispatch(Action.SetUserName(responseJson.UserDetails.UserName));


            if (direct) {
                AsyncStorage.setItem("RoleName", responseJson.UserDetails.IsDeviceMode.toString());
                props.dispatch(Action.SetRoleName(responseJson.UserDetails.IsDeviceMode.toString()));

                if (Rolls[responseJson.UserDetails.IsDeviceMode] == "Assistant") {
                    setshowUI(false);
                    OrientationModule.lockToPortrait();
                    setTimeout(() => {
                        props.navigation.navigate('Mobile_Dashboard');
                    }, 500);
                }
                else {
                    props.navigation.navigate('Dashboard');
                }
            }
            else {
                AsyncStorage.setItem("RoleName", val.toString());
                props.dispatch(Action.SetRoleName(val.toString()));

                if (Rolls[val] == "Assistant") {
                    setshowUI(false);
                    OrientationModule.lockToPortrait();
                    setTimeout(() => {
                        props.navigation.navigate('Mobile_Dashboard');
                    }, 500);
                }
                else {
                    props.navigation.navigate('Dashboard');
                }
            }

        } catch (error) {

        }

    }

    const SwitchRole_api = async (val) => {

        if (state.netconection) {

            try {

                setShowLoader(true);

                let UserID = await Encryptions(responseJson.UserDetails.UserID);
                let TempRoleName = await Encryptions(val == "4" ? "MASTER" : "ASSISTANT");

                let request = {
                    "UserID": UserID,
                    "UserName": responseJson.UserDetails.UserName,
                    "RoleName": responseJson.UserDetails.RoleName,
                    "TempRoleName": TempRoleName,
                }

                let response = await props.dispatch(Auth.SwitchRole(request, setShowLoader))

                if (response.IsSuccess) {

                    login_final(responseJson, false, val);

                } else {
                    setShowAlertTitle(response.ResponseMessage)
                    setShowAlert(true)
                }

            } catch (error) {

            }
            finally {
                setShowLoader(false);
            }


        } else {
            setShowAlertTitle(Const.Internet)
            setShowAlert(true)
        }

    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.white }} >

            <View style={{ height: Platform.OS == 'android' ? 0 : STATUSBAR_HEIGHT, }}>
                <SafeAreaView >
                    <StatusBar hidden={true} barStyle='dark-content' backgroundColor={colors.white} animated={true} />
                </SafeAreaView>
            </View>

            {showUI &&
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'flex-end', }} >

                    <Image
                        source={images.login_bgs}
                        style={{ height: screenHeight + 100, width: screenWidth + 100, resizeMode: 'stretch', position: 'absolute', top: -100, bottom: 0, right: 0, zIndex: 0 }} />

                    <View style={{ width: "40%", }} >

                        <Image source={images.Logo} style={{ height: 70, width: 130, resizeMode: 'stretch', alignSelf: 'flex-start' }} />

                        <View style={{ width: "90%", backgroundColor: "rgba(255,255,255, 0.2)", borderRadius: 40, alignItems: 'center', justifyContent: 'center', borderWidth: 0.7, borderColor: colors.WhiteOpacity5, paddingVertical: 30, }}>

                            <View style={{ width: "90%", }}>

                                <Text style={{ color: colors.white, marginTop: 0, fontSize: FontSize.Size26, fontWeight: 'bold' }}>Welcome!!</Text>
                                <Text style={{ color: "rgba(255,255,255, 0.6)", fontSize: FontSize.Size15, fontWeight: 'normal' }}>Please enter your login details</Text>

                                <Text style={{ color: "rgba(255,255,255, 0.6)", marginTop: 5, fontSize: FontSize.Size15, fontWeight: 'normal' }}>Serial No. {SerialNo.toUpperCase()}</Text>


                                <View style={{ width: "100%", marginTop: 20, justifyContent: 'center' }}>

                                    <Text style={{ fontSize: FontSize.Size13, fontWeight: '600', color: colors.white, textAlign: 'left' }}>Username</Text>

                                    <View style={{ width: "100%", marginTop: 4, height: 47 }}>

                                        <TextInput
                                            style={{ color: colors.white, height: "100%", width: "100%", fontSize: FontSize.Size16, borderRadius: 10, borderColor: colors.WhiteOpacity5, borderWidth: 0.6, paddingHorizontal: 8 }}
                                            maxLength={20}
                                            onChangeText={(text) => {
                                                setUserid(text)
                                            }}
                                        />
                                    </View>
                                </View>

                                <View style={{ width: "100%", marginTop: 20, justifyContent: 'center' }}>

                                    <Text style={{ fontSize: FontSize.Size13, fontWeight: '600', color: colors.white, textAlign: 'left' }}>Password</Text>

                                    <View style={{ width: "100%", marginTop: 4, flexDirection: 'row', alignItems: 'center', height: 47 }}>

                                        <TextInput
                                            style={{ color: colors.white, height: '100%', width: "100%", fontSize: FontSize.Size16, borderRadius: 10, borderColor: colors.WhiteOpacity5, borderWidth: 0.6, paddingHorizontal: 8 }}
                                            secureTextEntry={ShowPassword}
                                            maxLength={20}
                                            onChangeText={(text) => {
                                                setPassword(text)
                                            }}
                                        />

                                        <TouchableOpacity activeOpacity={1} onPressOut={() => { handleLongPressOut() }} onLongPress={() => { handleLongPress() }} style={{ width: 50, justifyContent: 'center', alignItems: 'center', height: 47, position: 'absolute', right: 0, zIndex: 1 }}>

                                            <Ionicons name={!ShowPassword ? 'eye-off' : 'eye'} style={{ fontSize: FontSize.Size26, color: colors.white }} />

                                        </TouchableOpacity>

                                    </View>
                                </View>

                                <View style={{ justifyContent: 'space-between', flexDirection: 'row', marginTop: 15, alignItems: 'center' }}>

                                    <Text style={{ fontSize: FontSize.Size13, fontWeight: 'bold', color: colors.white, textAlign: 'left' }}>Version {Const.Appversion}</Text>

                                    <Text onPress={() => { props.navigation.navigate("ForgotPassword") }} style={{ fontSize: FontSize.Size13, fontWeight: 'bold', color: colors.white, borderBottomWidth: 0.5, borderBottomColor: colors.white, textAlign: 'left' }}>Forgot Password?</Text>

                                </View>

                                <TouchableOpacity onPress={() => { Login() }} activeOpacity={1} style={{ width: "100%", marginTop: 20, height: 47, alignItems: 'center', justifyContent: 'center', borderRadius: 10, backgroundColor: colors.DotActive }}>

                                    <Text style={{ color: colors.white, fontWeight: 'bold', fontSize: FontSize.Size15, }}>Sign In</Text>

                                </TouchableOpacity>

                            </View>

                        </View>

                    </View>

                </View>
            }

            {ShowLoginwith &&
                <Loginwith
                    responseJson={responseJson}
                    Close={() => { setShowLoginwith(false); }}
                    onPress={(val) => {
                        setShowLoginwith(false);
                        if (val == responseJson.UserDetails.IsDeviceMode) {
                            login_final(responseJson, true, "");
                        }
                        else {
                            SwitchRole_api(val);
                        }
                    }}
                />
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

            {
                ShowLogoutPopup &&
                <Logoutpopup
                    Title={Message + "\nDo You Want To Logout ?"}
                    Confirm={() => { ForceLogout() }}
                    Cancel={() => { setShowLogoutPopup(false) }} />
            }

            {ShowLoader && <Loader visible={ShowLoader} />}

        </View>
    )
}

export default connect()(Login);
