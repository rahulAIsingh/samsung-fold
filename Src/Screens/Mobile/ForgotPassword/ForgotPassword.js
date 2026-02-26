import {
    BackHandler, Text, TouchableOpacity,
    View, Platform, SafeAreaView, StatusBar, Dimensions, Image, TextInput,
, useWindowDimensions} from 'react-native'
import { useEffect, useState } from 'react'
import images from '../../../Utility/Images';
import FontSize from '../../../Utility/FontSize';
import * as colors from '../../../Utility/Colors'

import NetInfo from "@react-native-community/netinfo";

import Ionicons from 'react-native-vector-icons/Ionicons';

import * as Action from '../../../Utility/Redux/actions';
import * as Auth from '../../../Utility/Apis/auth';

const {width: screenWidth} = useWindowDimensions();
const {height: screenHeight} = useWindowDimensions();

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { connect, useSelector } from 'react-redux';

import Const from '../../../Utility/Const';
import Loader from '../../Component/Loader';

import DeviceInfo from 'react-native-device-info';
import Alertpopup from '../../Component/Alertpopup';
import { ScrollView } from 'react-native-gesture-handler';
import { Encryptions } from '../../../Utility/Encryption';

const ForgotPassword = (props) => {
    const state = useSelector(state => state);

    const [ShowLoader, setShowLoader] = useState(false);

    const [Userid, setUserid] = useState("");

    const [Otp, setOtp] = useState("");
    const [ShowOtp, setShowOtp] = useState(false);

    const [ShowNewPasswordIcon, setShowNewPasswordIcon] = useState(true);
    const [ShowConfirmPasswordIcon, setShowConfirmPasswordIcon] = useState(true);

    const [ShowNewPassword, setShowNewPassword] = useState(false);
    const [NewPassword, setNewPassword] = useState("");
    const [ConfirmPassword, setConfirmPassword] = useState("");

    const [ShowAlert, setShowAlert] = useState(false);
    const [ShowAlertTitle, setShowAlertTitle] = useState("");

    const [minutes, setMinutes] = useState(0);
    const [seconds, setSeconds] = useState(0);

    const [Userids, setUserids] = useState("");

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

    const handleBackButton = () => {

        BackHandler.exitApp();
        return true;
    }

    useEffect(() => {
        const interval = setInterval(() => {
            if (seconds > 0) {
                setSeconds(seconds - 1);
            }

            if (seconds === 0) {
                if (minutes === 0) {
                    clearInterval(interval);
                } else {
                    setSeconds(59);
                    setMinutes(minutes - 1);
                }
            }
        }, 1000);

        return () => {
            clearInterval(interval);
        };
    }, [seconds]);

    const SendOtp = async () => {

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
                    "App": "M"
                }

                setShowLoader(true)
                let responseJson = await props.dispatch(Auth.SentOTP(request, setShowLoader))
                setShowLoader(false)

                if (responseJson.IsSuccess) {

                    setUserids(responseJson.ResponseMessage);

                    setMinutes(0);
                    setSeconds(60);
                    setShowAlertTitle("OTP has been sent to your registered email address.")
                    setShowAlert(true)
                    setShowOtp(true);
                }
                else {
                    setShowAlertTitle(responseJson.ResponseMessage)
                    setShowAlert(true)
                }

            }

        } else {
            setShowAlertTitle(Const.Internet)
            setShowAlert(true)
        }

    }

    const ResendOTP = async () => {
        if (state.netconection) {

            let SerialNo = await DeviceInfo.syncUniqueId();

            let user = await Encryptions(Userid.trim());

            let request = {
                "UserName": user,
                "SerialNo": SerialNo,
                "App": "M"
            }

            setShowLoader(true)
            let responseJson = await props.dispatch(Auth.SentOTP(request, setShowLoader))
            setShowLoader(false)

            if (responseJson.IsSuccess) {
                setUserids(responseJson.ResponseMessage);

                setOtp("");

                setMinutes(0);
                setSeconds(60);
                setShowAlertTitle("OTP has been sent to your registered email address.")
                setShowAlert(true)
                setShowOtp(true);
            }
            else {
                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }

        } else {
            setShowAlertTitle(Const.Internet)
            setShowAlert(true)
        }
    }

    const ValidOtp = async () => {

        if (state.netconection) {

            if (Otp.trim() == "") {
                setShowAlertTitle("Please Eneter OTP")
                setShowAlert(true)
            }
            else if (Otp.length < 6) {
                setShowAlertTitle("Please Eneter Valid OTP")
                setShowAlert(true)
            }
            else {

                setShowLoader(true);
                let Otpe = await Encryptions(Otp.trim());

                let request = {
                    "UserId": Userids,
                    "Otp": Otpe
                }


                let responseJson = await props.dispatch(Auth.ValidateOTP(request, setShowLoader))
                setShowLoader(false)

                if (responseJson.IsSuccess) {
                    setMinutes(0);
                    setSeconds(0);
                    setShowOtp(false);
                    setShowNewPassword(true);
                }
                else {
                    setShowAlertTitle(responseJson.ResponseMessage)
                    setShowAlert(true)
                }
            }

        } else {
            setShowAlertTitle(Const.Internet)
            setShowAlert(true)
        }
    }

    const SetNewPassword = async () => {

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

        if (state.netconection) {

            if (NewPassword.trim() == "") {
                setShowAlertTitle("Please Eneter New Password")
                setShowAlert(true)
            }
            else if (!passwordRegex.test(NewPassword)) {
                setShowAlertTitle("Please Eneter Valid New Password")
                setShowAlert(true)
            }
            else if (ConfirmPassword.trim() == "") {
                setShowAlertTitle("Please Eneter Confirm Password")
                setShowAlert(true)
            }
            else if (!passwordRegex.test(ConfirmPassword)) {
                setShowAlertTitle("Please Eneter Valid Confirm Password")
                setShowAlert(true)
            }
            else if (ConfirmPassword.trim() != NewPassword.trim()) {
                setShowAlertTitle("Confirm Password Doesn't Match")
                setShowAlert(true)
            }
            else {

                setShowLoader(true)
                let newpass = await Encryptions(NewPassword);

                let request = {
                    "UserID": Userids,
                    "OldPassword": newpass,
                    "NewPassword": newpass
                }

                let responseJson = await props.dispatch(Auth.Set_New_Password(request, setShowLoader))
                setShowLoader(false)

                if (responseJson.IsSuccess) {
                    setMinutes(0);
                    setSeconds(0);
                    setShowOtp(false);
                    setShowNewPassword(false);
                    setShowAlertTitle("Your password has been reset successfully. You can sign in now.")
                    setShowAlert(true)
                    setTimeout(() => {
                        props.navigation.goBack();
                    }, 1500);
                }
                else {
                    setShowAlertTitle(responseJson.ResponseMessage)
                    setShowAlert(true)
                }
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

            <View style={{ flex: 1, }} >

                {/* <Image source={images.login_bg} style={{ resizeMode: 'stretch', height: screenHeight, width: screenWidth * 2.5, justifyContent: 'center', alignItems: 'center', alignSelf: 'center', zIndex: -1, position: 'absolute' }} /> */}

                <View style={{ flex: 1, width: '100%', marginTop: 10 }}>

                    <View style={{ flex: 1, }}>

                        <Image source={images.Logo} style={{ height: 70, width: 130, marginLeft: 10, resizeMode: 'stretch' }} />

                        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{}}>

                            <View style={{}}>

                                <View style={{ width: "85%", marginTop: 30, justifyContent: 'center', alignSelf: 'center', }}>

                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                        <TouchableOpacity activeOpacity={1} onPress={() => { props.navigation.goBack() }} style={{ height: 45, width: 45, justifyContent: 'center', alignItems: 'center', marginLeft: -11 }} >

                                            <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, }} />

                                        </TouchableOpacity>

                                        <Text style={{ color: colors.primary, fontSize: FontSize.Size26, fontWeight: 'bold' }}>Forgot Password</Text>

                                    </View>
 
                                    {
                                        !ShowOtp && !ShowNewPassword ?
                                            <View style={{ width: "100%", marginTop: 30, }} >

                                                <View style={{ width: "100%", justifyContent: 'center' }}>

                                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: 'bold', color: colors.primary, textAlign: 'left' }}>Username</Text>

                                                    <View style={{ width: "100%", marginTop: 4, height: 47 }}>

                                                        <TextInput
                                                            style={{ color: colors.primary, height: "100%", width: "100%", fontSize: FontSize.Size16, backgroundColor: colors.WhiteOpacity, borderRadius: 6, borderColor: colors.InputBorder, borderWidth: 1, paddingHorizontal: 8 }}
                                                            maxLength={20}
                                                            // value={}
                                                            value={Userid}
                                                            onChangeText={(text) => {
                                                                setUserid(text)
                                                            }}
                                                        />
                                                    </View>
                                                </View>

                                                <TouchableOpacity activeOpacity={1} onPress={() => { SendOtp() }} style={{ width: "100%", marginTop: 25, height: 47, alignItems: 'center', justifyContent: 'center', borderRadius: 6, backgroundColor: colors.DotActive }}>

                                                    <Text style={{ color: colors.white, fontWeight: 'bold', fontSize: FontSize.Size15, }}>Send OTP</Text>

                                                </TouchableOpacity>

                                            </View>
                                            :
                                            ShowOtp ?
                                                <View style={{ width: "100%", marginTop: 30, }} >

                                                    <View style={{ width: "100%", justifyContent: 'center' }}>

                                                        <Text style={{ fontSize: FontSize.Size14, fontWeight: 'bold', color: colors.primary, textAlign: 'left' }}>Enter OTP</Text>

                                                        <View style={{ width: "100%", marginTop: 4, height: 47 }}>

                                                            <TextInput
                                                                style={{ color: colors.primary, height: "100%", width: "100%", fontSize: FontSize.Size16, backgroundColor: colors.WhiteOpacity, borderRadius: 6, borderColor: colors.InputBorder, borderWidth: 1, paddingHorizontal: 8 }}
                                                                maxLength={6}
                                                                // value={}
                                                                value={Otp}
                                                                onChangeText={(text) => {
                                                                    let value = text.replace(/\D/g, '');
                                                                    setOtp(value)
                                                                }}
                                                            />
                                                        </View>

                                                        <View style={{ marginTop: 10, width: "100%", justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                                                            {
                                                                seconds == 0 ?
                                                                    <TouchableOpacity activeOpacity={1} onPress={() => { ResendOTP() }} style={{ alignSelf: 'flex-end', }}>

                                                                        <Text style={{ borderBottomWidth: 1, borderBottomColor: colors.DotActive, fontSize: FontSize.Size16, color: colors.DotActive }}>Resend OTP</Text>

                                                                    </TouchableOpacity>
                                                                    :
                                                                    <View style={{ alignSelf: 'flex-end', }}>

                                                                        <Text style={{ borderBottomWidth: 1, borderBottomColor: colors.black, fontSize: FontSize.Size16, color: colors.black }}>Time Remaining: {seconds}</Text>

                                                                    </View>
                                                            }



                                                        </View>

                                                    </View>

                                                    <TouchableOpacity activeOpacity={1} onPress={() => { ValidOtp() }} style={{ width: "100%", marginTop: 25, height: 47, alignItems: 'center', justifyContent: 'center', borderRadius: 6, backgroundColor: colors.DotActive }}>

                                                        <Text style={{ color: colors.white, fontWeight: 'bold', fontSize: FontSize.Size15, }}>Submit</Text>

                                                    </TouchableOpacity>

                                                </View>
                                                :
                                                ShowNewPassword &&
                                                <View style={{ width: "100%", marginTop: 30, }} >

                                                    <View style={{ width: "100%", justifyContent: 'center' }}>

                                                        <Text style={{ fontSize: FontSize.Size14, fontWeight: 'bold', color: colors.primary, textAlign: 'left' }}>New Password</Text>

                                                        <View style={{ width: "100%", flexDirection: 'row', alignItems: 'center', marginTop: 4, height: 47 }}>

                                                            <TextInput
                                                                style={{ color: colors.primary, height: "100%", width: "100%", fontSize: FontSize.Size16, backgroundColor: colors.WhiteOpacity, borderRadius: 6, borderColor: colors.InputBorder, borderWidth: 1, paddingHorizontal: 8 }}
                                                                maxLength={20}
                                                                value={NewPassword}
                                                                secureTextEntry={ShowNewPasswordIcon}
                                                                onChangeText={(text) => {
                                                                    setNewPassword(text)
                                                                }}
                                                            />

                                                            <TouchableOpacity activeOpacity={1} onPressOut={() => { setShowNewPasswordIcon(x => !x) }} onLongPress={() => { setShowNewPasswordIcon(x => !x) }} style={{ width: 50, justifyContent: 'center', alignItems: 'center', height: 47, position: 'absolute', right: 0, zIndex: 1 }}>

                                                                <Ionicons name={!ShowNewPasswordIcon ? 'eye-off' : 'eye'} style={{ fontSize: FontSize.Size22, color: colors.primary }} />

                                                            </TouchableOpacity>

                                                        </View>
                                                    </View>

                                                    <View style={{ width: "100%", marginTop: 16, justifyContent: 'center' }}>

                                                        <Text style={{ fontSize: FontSize.Size14, fontWeight: 'bold', color: colors.primary, textAlign: 'left' }}>Confirm Password</Text>

                                                        <View style={{ width: "100%", flexDirection: 'row', alignItems: 'center', marginTop: 4, height: 47 }}>

                                                            <TextInput
                                                                style={{ color: colors.primary, height: "100%", width: "100%", fontSize: FontSize.Size16, backgroundColor: colors.WhiteOpacity, borderRadius: 6, borderColor: colors.InputBorder, borderWidth: 1, paddingHorizontal: 8 }}
                                                                maxLength={20}
                                                                value={ConfirmPassword}
                                                                secureTextEntry={ShowConfirmPasswordIcon}
                                                                onChangeText={(text) => {
                                                                    setConfirmPassword(text)
                                                                }}
                                                            />

                                                            <TouchableOpacity activeOpacity={1} onPressOut={() => { setShowConfirmPasswordIcon(x => !x) }} onLongPress={() => { setShowConfirmPasswordIcon(x => !x) }} style={{ width: 50, justifyContent: 'center', alignItems: 'center', height: 47, position: 'absolute', right: 0, zIndex: 1 }}>

                                                                <Ionicons name={!ShowConfirmPasswordIcon ? 'eye-off' : 'eye'} style={{ fontSize: FontSize.Size22, color: colors.primary }} />

                                                            </TouchableOpacity>

                                                        </View>
                                                    </View>

                                                    <TouchableOpacity activeOpacity={1} onPress={() => { SetNewPassword() }} style={{ width: "100%", marginTop: 25, height: 47, alignItems: 'center', justifyContent: 'center', borderRadius: 6, backgroundColor: colors.DotActive }}>

                                                        <Text style={{ color: colors.white, fontWeight: 'bold', fontSize: FontSize.Size15, }}>Submit</Text>

                                                    </TouchableOpacity>

                                                </View>

                                    }

                                </View>

                                <View style={{ marginBottom: 20, marginTop: 40, width: "90%", alignSelf: 'center', }}>

                                    <View style={{ width: '100%', borderRadius: 10, backgroundColor: colors.grayopacity3, paddingVertical: 20, paddingHorizontal: 14 }}>

                                        <Text style={{ color: colors.primary, textAlign: 'center', fontSize: FontSize.Size18, fontWeight: 'bold' }}>Checklist For Password</Text>

                                        <Text style={{ color: colors.primary, fontSize: FontSize.Size16, fontWeight: '400', marginTop: 15 }}>Password must be of minimum 8 characters</Text>

                                        <Text style={{ color: colors.primary, fontSize: FontSize.Size16, fontWeight: '400' }}>Atleast 1 upper case letter (e.g. A-Z)</Text>

                                        <Text style={{ color: colors.primary, fontSize: FontSize.Size16, fontWeight: '400' }}>Atleast 1 lower case letter (e.g. a-z)</Text>

                                        <Text style={{ color: colors.primary, fontSize: FontSize.Size16, fontWeight: '400' }}>Atleast 1special character (e.g. !@#$%^&*~)</Text>

                                        <Text style={{ color: colors.primary, fontSize: FontSize.Size16, fontWeight: '400' }}>Atleast 1 digit (e.g.0-9)</Text>

                                    </View>

                                </View>

                            </View>

                        </ScrollView>

                    </View>

                </View>

            </View>


            {ShowLoader && <Loader visible={ShowLoader} />}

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

        </View>
    )
}

export default connect()(ForgotPassword);
