import {
    BackHandler, Text, TouchableOpacity, NativeModules,
    View, Platform, SafeAreaView, StatusBar, Dimensions, Image
} from 'react-native'
import React, { useEffect, useState } from 'react'
import images from '../../../Utility/Images';
import FontSize from '../../../Utility/FontSize';
import * as colors from '../../../Utility/Colors'

import NetInfo from "@react-native-community/netinfo";
import Ionicons from 'react-native-vector-icons/Ionicons';

import * as Action from '../../../Utility/Redux/actions';

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { connect, useSelector } from 'react-redux';

import A350900 from './Components/A350_900';
import Alertpopup from '../../Component/Alertpopup';
import OldValuePopup from '../../Component/OldValuePopup';
import Loader from '../../Component/Loader';
import Topdeck from './Components/Topdeck';
import NotificationPopup from '../../Component/NotificationPopup';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment';
import { Rolls } from '../../../Utility/Rollids';
import { Decryptions } from '../../../Utility/Encryption';

const { UIManager } = NativeModules;

UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);

const { OrientationModule } = NativeModules;

const Index = (props) => {
    const state = useSelector(state => state);

    const [ShowLoader, setShowLoader] = useState(false);

    const [RefreshOnChange, setRefreshOnChange] = useState(0);

    const [ShowAlert, setShowAlert] = useState(false);
    const [ShowAlertTitle, setShowAlertTitle] = useState("");

    const [ShowOldValuePopup, setShowOldValuePopup] = useState(false);
    const [OldValueData, setOldValueData] = useState({});

    const [ShowApiAlert, setShowApiAlert] = useState(false);
    const [ApiAlertTitle, setApiAlertTitle] = useState("");

    const [ShowRemarksPopup, setShowRemarksPopup] = useState(false);
    const [ShowRemarksTitle, setShowRemarksTitle] = useState("");

    const [screenWidth, setscreenWidth] = useState(null);
    const [screenHeight, setscreenHeight] = useState(null);

    useFocusEffect(
        React.useCallback(() => {
            // This runs when the screen is focused
            OrientationModule.lockTolandscape();

            setscreenHeight(Dimensions.get('window').width);
            setscreenWidth(Dimensions.get('window').height);

            // Cleanup function runs when the screen is unfocused (similar to unmount)
            return () => {
                OrientationModule.lockToPortrait();
            };
        }, [])
    );

    useEffect(() => {

        const unsubscribe = NetInfo.addEventListener(state => {
            props.dispatch(Action.NetworkConnection(state.isConnected));
        });
        BackHandler.addEventListener('hardwareBackPress', handleBackButton);
        return () => {

            OrientationModule.lockToPortrait();

            unsubscribe();
            BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
        }
    }, []);

    const handleBackButton = () => {
        return true;
    }

    useEffect(() => {
        setRefreshOnChange(new Date().getTime())
        setShowLoader(false)
        return () => {

        }
    }, [state.Refresh_all_screen]);

    const goBack = () => {
        props.navigation.navigate("Mobile_FlightView")
    }

    const SingleScreen = (value) => {
        if (Rolls[state.RoleName] != "Controller") {
            OrientationModule.lockToPortrait();
            setscreenWidth(null);
            setTimeout(() => {
                props.navigation.navigate("Mobile_SingleCompartment", { FlightSelectedcpt: value })
            }, 500);
        }
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.white }} >

            <View style={{ height: Platform.OS == 'android' ? 0 : STATUSBAR_HEIGHT, }}>
                <SafeAreaView >
                    <StatusBar hidden={true} barStyle='dark-content' backgroundColor={colors.white} animated={true} />
                </SafeAreaView>
            </View>

            {/* <Image source={images.login_bg} style={{ resizeMode: 'stretch', height: screenHeight, width: screenWidth * 2.5, justifyContent: 'center', alignItems: 'center', alignSelf: 'center', zIndex: -1, position: 'absolute' }} /> */}

            {screenWidth != null &&
                <View style={{ width: screenWidth, paddingTop: 3, paddingLeft: 5, paddingRight: 5, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: colors.grayopacity7 }}>

                    <View style={{ flexDirection: 'row', width: '100%', alignItems: 'center', marginTop: -5, }}>

                        <View style={{ overflow: 'hidden', flexDirection: 'row', justifyContent: 'space-between', }}>

                            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', }}>

                                <TouchableOpacity activeOpacity={1} style={{ height: 45, width: 45, justifyContent: 'center', alignItems: 'center', }} onPress={() => { goBack() }}>

                                    <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, marginRight: 0 }} />

                                </TouchableOpacity>

                            </View>

                            <View style={{ backgroundColor: colors.primaryopacity77, justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 7 }}>

                                <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.white, }}></Text>

                                <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.white, }}>{state.FlightDetail.FlightNo}</Text>

                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '700', color: colors.white, }}>{state.FlightDetail.AirlineName}</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{state.FlightDetail.RegNo}</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("DD MMM YY").toString()}</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, paddingVertical: 7, alignItems: 'center' }}>

                                <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.primary, }}>EX</Text>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{state.FlightDetail.Origin}</Text>

                            </View>

                            <TouchableOpacity activeOpacity={1}
                                style={{ paddingHorizontal: 8, paddingVertical: 7, alignItems: 'center' }}>

                                <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.primary, }}>EDNO</Text>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{state.FlightDetail.LirVersion}</Text>

                            </TouchableOpacity>

                            <View style={{ paddingHorizontal: 8, paddingVertical: 7, }}>

                                <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.primary, }}>Prepared by</Text>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{Decryptions(state.FlightDetail.PreparedBy)}</Text>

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

                        </View>

                    </View>

                </View>
            }

            {
                screenWidth != null && state.Deck == "LOWER" ?
                    <A350900
                        screenWidth={screenWidth}
                        navigateToSingle={SingleScreen}
                        navigation={props.navigation}
                        RefreshOnChange={RefreshOnChange}
                        ShowRemarks={(item) => {
                            setShowRemarksTitle(item.Remarks);
                            setShowRemarksPopup(true)
                        }}
                    />
                    :
                    screenWidth != null && state.Deck == "TOP" ?
                        <Topdeck
                            screenWidth={screenWidth}
                            navigateToSingle={SingleScreen}
                            navigation={props.navigation}
                            RefreshOnChange={RefreshOnChange}
                            ShowRemarks={(item) => {
                                setShowRemarksTitle(item.Remarks);
                                setShowRemarksPopup(true)
                            }}
                        />
                        :
                        null
            }

            {ShowRemarksPopup &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    ShowOk={true}
                    Title={`${ShowRemarksTitle}`}
                    Close={() => { setShowRemarksPopup(false) }}
                    onPress={() => { setShowRemarksPopup(false) }} />}

            {
                ShowOldValuePopup &&
                <OldValuePopup
                    Title={OldValueData}
                    onPress={() => {
                        setOldValueData({})
                        setShowOldValuePopup(false);
                    }} />
            }


            {(ShowApiAlert && ApiAlertTitle !== "") &&
                <Alertpopup
                    Title={ApiAlertTitle}
                    Screen={"MasterSingle"}
                    Close={() => {
                        setApiAlertTitle("");
                        setShowApiAlert(false);
                    }}
                    onPress={() => {
                        setShowApiAlert(false);
                        setApiAlertTitle("")
                    }} />
            }

            {(ShowAlert && ShowAlertTitle !== "") &&
                <Alertpopup
                    ShowOk={true}
                    Title={ShowAlertTitle}
                    Screen={"MasterSingle"}
                    Close={() => {
                        setShowAlertTitle("")
                        setShowAlert(false)
                    }}
                    onPress={() => {
                        setShowAlertTitle("")
                        setShowAlert(false)
                    }} />
            }

            {state.Show_Notification && <NotificationPopup />}

            {ShowLoader && <Loader visible={ShowLoader} />}

        </View>
    )
}

export default connect()(Index);
