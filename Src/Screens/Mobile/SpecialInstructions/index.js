import {
    BackHandler, Text, TouchableOpacity, ScrollView,
    View, Platform, SafeAreaView, StatusBar, Dimensions, Image
, useWindowDimensions} from 'react-native'
import { useEffect, useState } from 'react'
import images from '../../../Utility/Images';
import FontSize from '../../../Utility/FontSize';
import * as colors from '../../../Utility/Colors'

import NetInfo from "@react-native-community/netinfo";

import AsyncStorage from '@react-native-async-storage/async-storage';

import Ionicons from 'react-native-vector-icons/Ionicons';

import * as Action from '../../../Utility/Redux/actions';
import * as Auth from '../../../Utility/Apis/auth';


const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { connect, useSelector } from 'react-redux';

import Loader from '../../Component/Loader';
import Special_Instructions_popup from '../../Component/Special_Instructions_popup';
import SignaturePopup from '../../Component/SignaturePopup';
import Alertpopup from '../../Component/Alertpopup';
import { Decryptions, Encryptions } from '../../../Utility/Encryption';
import Const from '../../../Utility/Const';

const Index = (props) => {
    const state = useSelector(state => state);

    const [ShowLoader, setShowLoader] = useState(false);

    const [ShowSpecialInstruction, setShowSpecialInstruction] = useState(false);
    const [Special_Instructions_text, setSpecial_Instructions_text] = useState(state.FlightDetail.SpecalInstructions);

    const [ShowSignaturepopup, setShowSignaturepopup] = useState(false);
    const [SignatureImage, setSignatureImage] = useState(Decryptions(state.FlightDetail.Signature));

    const [ShowAlert, setShowAlert] = useState(false);
    const [ShowAlertTitle, setShowAlertTitle] = useState("");

    const [RefreshView, setRefreshView] = useState(0);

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

    useEffect(() => {
        setSignatureImage(Decryptions(state.FlightDetail.Signature));
        setSpecial_Instructions_text(state.FlightDetail.SpecalInstructions);
        setRefreshView(new Date().getTime())
        setShowLoader(false)
        return () => {

        }
    }, [state.Refresh_all_screen])

    const handleBackButton = () => {
        return true;
    }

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
            "App": "M",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LR
        };

        let responseJson = await props.dispatch(Auth.Get_SpecialLoadingInstruction(request, props, setShowLoader));

        if (responseJson.IsSuccess) {
            setShowLoader(false);
            props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
        }
        else {
            setShowLoader(false);
            setShowAlertTitle(responseJson.ResponseMessage)
            setShowAlert(true)
        }

    }

    const EreadbackComplete_validation = (image) => {

        if (image.trim() == "") {
            alert("Signature Required");
        }
        else {
            setShowSignaturepopup(false)
            EreadbackComplete_APi(image);
        }

    }

    const EreadbackComplete_APi = async (image) => {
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
            "App": "M",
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
                    routes: [{ name: 'Mobile_Dashboard' }],
                });
            }
            else {
                setSignatureImage(Decryptions(state.FlightDetail.Signature))
                setShowAlert(true);
                setShowAlertTitle(responseJson.ResponseMessage)
            }
        }
        else {
            setShowLoader(false);
            setShowAlert(true);
            setShowAlertTitle(responseJson.ResponseMessage)
        }

    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.white }} >

            <View style={{ height: Platform.OS == 'android' ? 0 : STATUSBAR_HEIGHT, }}>
                <SafeAreaView >
                    <StatusBar hidden={false} barStyle='dark-content' backgroundColor={colors.white} animated={true} />
                </SafeAreaView>
            </View>

            {/* <Image source={images.login_bg} style={{ resizeMode: 'stretch', height: screenHeight, width: screenWidth * 2.5, justifyContent: 'center', alignItems: 'center', alignSelf: 'center', zIndex: -1, position: 'absolute' }} /> */}

            <View style={{ width: screenWidth, paddingTop: 3, paddingLeft: 5, paddingRight: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: colors.grayopacity7 }}>

                <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                    <TouchableOpacity activeOpacity={1} style={{ height: 45, width: 45, justifyContent: 'center', alignItems: 'center' }} onPress={() => { props.navigation.navigate("Mobile_FlightView") }}>

                        <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, marginRight: 5 }} />

                    </TouchableOpacity>

                    <Text style={{ fontSize: FontSize.Size18, marginLeft: 0, marginBottom: 2, fontWeight: '700', color: colors.primary, }}>Instructions</Text>

                </View>

            </View>

            <View style={{ flex: 1, width: "100%" }} >

                <ScrollView showsVerticalScrollIndicator={false} style={{ width: screenWidth, }}>

                    <View key={RefreshView} style={{ width: screenWidth, marginTop: 10, flexDirection: 'column', alignItems: 'center' }}>

                        {
                            (state.FlightDetail.AircraftModel == "Wide Body" || state.FlightDetail.AircraftModel == "Narrow Body") &&
                            <View style={{ width: "96%", height: screenHeight / 3, backgroundColor: colors.WhiteOpacity5, borderRadius: 10, borderWidth: 1, borderColor: colors.InputBorder, paddingBottom: 10, paddingTop: 10, paddingLeft: 10, paddingRight: 10 }}>

                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

                                    <Text style={{ fontSize: FontSize.Size13, color: colors.primary, fontWeight: '700' }}>Special Instructions</Text>

                                </View>

                                <Text style={{ fontSize: FontSize.Size13, color: colors.black, fontWeight: '400' }}>{Special_Instructions_text}</Text>

                            </View>
                        }

                        {(state.FlightDetail.AircraftModel == "Wide Body" || state.FlightDetail.AircraftModel == "Narrow Body") &&
                            <View style={{ width: "96%", marginTop: 15, height: screenHeight / 3.5, backgroundColor: colors.WhiteOpacity5, borderRadius: 10, borderWidth: 1, borderColor: colors.InputBorder, padding: 10 }}>

                                <Text style={{ fontSize: FontSize.Size13, color: colors.primary, fontWeight: '700' }}>Special Load Details</Text>

                                <Text style={{ fontSize: FontSize.Size13, color: colors.black, fontWeight: '400' }}>{state.FlightDetail.LoadingInstructions}</Text>

                            </View>
                        }

                        <View style={{ width: "96%", marginTop: 15, marginBottom: 30, height: screenHeight / 3, backgroundColor: colors.WhiteOpacity5, borderRadius: 10, borderWidth: 1, borderColor: colors.InputBorder, paddingBottom: 5, paddingLeft: 10, paddingRight: 10 }}>

                            <View style={{ flex: 1 }}>

                                <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' }}>

                                    <ScrollView style={{}} nestedScrollEnabled showsVerticalScrollIndicator={false}>

                                        <Text style={{ width: '100%', fontSize: FontSize.Size11, marginTop: 8, color: colors.black, fontWeight: '400' }}>{state.FlightDetail.Declarations}</Text>

                                    </ScrollView>

                                </View>

                            </View>

                            <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>

                                <View style={{}}>

                                    <Image source={{ uri: SignatureImage == "" ? "data:image/png;base64," : SignatureImage }} style={{ height: 30, width: 50, resizeMode: 'stretch' }} />

                                    <Text style={{ fontSize: FontSize.Size13, marginTop: -2, color: colors.primary, fontWeight: '500' }}>Signature</Text>

                                </View>

                                <View style={{}}>

                                    <Text style={{ fontSize: FontSize.Size13, color: colors.black, fontWeight: '500' }}>{state.FlightDetail.PrintBy}</Text>

                                    <Text style={{ fontSize: FontSize.Size13, color: colors.primary, fontWeight: '500' }}>Print Name</Text>

                                </View>

                            </View>

                        </View>

                    </View>

                </ScrollView>

            </View>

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

            {(ShowAlert && ShowAlertTitle !== "") &&
                <Alertpopup
                    Title={ShowAlertTitle}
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

        </View>
    )
}

export default connect()(Index);
