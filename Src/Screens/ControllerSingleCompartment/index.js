import { ImageBackground, BackHandler, Text, TouchableOpacity, View, Platform, SafeAreaView, StatusBar, Dimensions , useWindowDimensions} from 'react-native'
import { useRef, useEffect, useState } from 'react'
import images from '../../Utility/Images';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import NetInfo from "@react-native-community/netinfo";

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

import * as Action from '../../Utility/Redux/actions';

const {width: screenWidth} = useWindowDimensions();
const {height: screenHeight} = useWindowDimensions();

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { connect, useSelector } from 'react-redux';

import Alertpopup from '../Component/Alertpopup';

import moment from 'moment';

import AsyncStorage from '@react-native-async-storage/async-storage';
import Settings from '../Component/Settings';
import SettingsPopup from '../Component/SettingsPopup';

import A350900 from './Components/A350-900';
import E777300ER from './Components/E777-300ER';
import OldValuePopup from '../Component/OldValuePopup';

import ImagePopup from '../Component/ImagePopup';
import ZoomImagePopup from '../Component/ZoomImagePopup';
import { Decryptions } from '../../Utility/Encryption';

const ControllerSingleCompartment = (props) => {
    const state = useSelector(state => state);

    const [Compartments, setCompartment] = useState(state.SelectedCompartmentIndex);
    const [RefreshOnChange, setRefreshOnChange] = useState(0);

    const dropZoneValues = useRef(null);
    const View_Selected_Location = useRef(null);

    const [ShowInfoPopup, setShowInfoPopup] = useState(false);
    const [InfoPopupTitle, setInfoPopupTitle] = useState({});

    const [ShowApiAlert, setShowApiAlert] = useState(false);
    const [ApiAlertTitle, setApiAlertTitle] = useState("");

    const [Selected, setSelected] = useState("");

    const [ShowImagePopup, setShowImagePopup] = useState(false);
    const [ImagesData, setImagesData] = useState({});

    const [ShowZoomImagePopup, setShowZoomImagePopup] = useState(false);
    const [SelectionZoomImages, setSelectionZoomImages] = useState("");

    const [DynamicJsonData, setDynamicJsonData] = useState(state.SelectedFlight[state.SelectedCompartmentIndex])

    const [detailsdata, setDetailsData] = useState([]);


    const [rolename, setRoleName] = useState("");

    const [showsettings, setShowSettings] = useState(false);
    const [selectedpallet, setSelectedPallet] = useState("");
    const [selectedsetting, setSelectedSetting] = useState("");
    const [ShowSettingspopup, setShowSettingspopup] = useState(false);

    useEffect(() => {

        setRefreshOnChange(new Date().getTime())
        return () => {

        }
    }, [state.Refresh_all_screen])


    const refresh = () => {

        props.dispatch(Action.SetRefresh_local_data_array(new Date().getTime()));

    }


    useEffect(() => {

        setDynamicJsonData(state.SelectedFlight[state.SelectedCompartmentIndex])
        return () => {

        }
    }, [RefreshOnChange])


    useEffect(() => {
        SetRole()
        return () => {

        }
    }, [])


    const setDropZone = () => {

        View_Selected_Location.current.measure((x, y, width, height, pageX, pageY) => {
            dropZoneValues.current = { "height": height, "width": width, "x": x, "y": y, "pageX": pageX, "pageY": pageY }

        })
    };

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
        return true;
    }

    // For change compartment 
    const NextCompartment = () => {
        if (Compartments < state.SelectedFlight.length - 1) {
            setCompartment(state.SelectedCompartmentIndex + 1)
            props.dispatch(Action.SetSelectedCompartment(state.SelectedCompartmentIndex + 1))
            setRefreshOnChange(new Date().getTime())
        }
    }

    const BackCompartment = () => {
        if (Compartments > 0) {
            setCompartment(state.SelectedCompartmentIndex - 1)
            setSelected("")
            props.dispatch(Action.SetSelectedCompartment(state.SelectedCompartmentIndex - 1))
            setRefreshOnChange(new Date().getTime())
        }
    }

    const SetRole = async () => {
        let RoleName = await AsyncStorage.getItem("RoleName")

        setRoleName(RoleName)
    }

    const ClickOn_CameraIcon = (value) => {

        setImagesData(value);

        setSelectionZoomImages(value.LocationImage);
        setShowZoomImagePopup(true);

    }


    return (
        <View style={{ flex: 1, backgroundColor: colors.white }} >

            <View style={{ height: Platform.OS == 'android' ? 0 : STATUSBAR_HEIGHT, }}>
                <SafeAreaView >
                    <StatusBar hidden={true} barStyle='dark-content' backgroundColor={colors.white} animated={true} />
                </SafeAreaView>
            </View>

            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', }} >

                <ImageBackground source={images.login_bg} resizeMode='stretch' style={{ height: screenHeight, width: screenWidth, }} >

                    <View style={{ flex: 1, width: "100%" }} >

                        <View style={{ overflow: 'hidden', flexDirection: 'row', justifyContent: 'space-between', borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 10, }}>

                            <View style={{ backgroundColor: colors.FlightBG, justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 7 }}>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.black, }}>{state.FlightDetail.AirlineName}</Text>

                                <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.black, }}>Loading Instruction Report</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.black, }}>{state.FlightDetail.FlightNo}</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.black, }}>{state.FlightDetail.RegNo}</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.black, }}>{moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("DD MMM YY").toString()}</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, paddingVertical: 7, alignItems: 'center' }}>

                                <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.black, }}>EX</Text>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.black, }}>{state.FlightDetail.Origin}</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, paddingVertical: 7, alignItems: 'center' }}>

                                <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.black, }}>EDNO</Text>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.black, }}>{state.FlightDetail.LirVersion}</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, paddingVertical: 7, }}>

                                <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.black, }}>Prepared by</Text>

                                <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', color: colors.black, }}>{Decryptions(state.FlightDetail.PreparedBy)}</Text>

                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                        <Text style={{ fontSize: FontSize.Size11, fontWeight: '300', color: colors.black, }}>Time:</Text>

                                        <Text style={{ fontSize: FontSize.Size11, fontWeight: '700', color: colors.black, }}> {state.FlightDetail.PreparedTime}</Text>

                                    </View>

                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                        <Text style={{ fontSize: FontSize.Size11, fontWeight: '300', color: colors.black, }}>Time Sent:</Text>

                                        <Text style={{ fontSize: FontSize.Size11, fontWeight: '700', color: colors.black, }}> {state.FlightDetail.PreparedTimeSent}</Text>

                                    </View>

                                </View>

                            </View>

                            <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.black, }}>{state.FlightDetail.AircraftType}</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, paddingVertical: 7, marginRight: 15 }}>

                                <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.black, }}>DECK</Text>

                                <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.black, }}>{state.FlightDetail.Deck}</Text>

                            </View>

                        </View>

                        <View style={{ flexDirection: 'row', paddingHorizontal: 16, marginTop: 5, justifyContent: 'space-between', alignItems: 'center' }}>

                            <TouchableOpacity activeOpacity={0.8} onPress={() => { props.navigation.navigate('FlightView') }} style={{ flexDirection: 'row', alignItems: 'center', zIndex: 0 }} >

                                <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.black, marginRight: 5 }} />

                                <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.black, marginTop: -1.5 }}>Flight View</Text>

                            </TouchableOpacity>

                            <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                <TouchableOpacity activeOpacity={0.8} onPress={() => { BackCompartment() }} style={{ height: 28, width: 28, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: Compartments < state.SelectedFlight.length - 1 && Compartments == 0 ? colors.BackArrowBg : colors.DotActive, borderWidth: 1, borderColor: colors.InputBorder }}>

                                    <MaterialIcons name='arrow-back-ios' style={{ marginLeft: 5, fontSize: FontSize.Size14, color: Compartments < state.SelectedFlight.length - 1 && Compartments == 0 ? colors.BackArrow : colors.white }} />

                                </TouchableOpacity>

                                <View style={{ height: 28, paddingHorizontal: 60, borderRadius: 5, marginHorizontal: 10, backgroundColor: colors.BackArrowBg, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: colors.InputBorder }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.black, }}>Compartment {state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo}</Text>

                                </View>

                                <TouchableOpacity activeOpacity={0.8} onPress={() => { NextCompartment() }} style={{ height: 28, width: 28, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: Compartments > 0 && Compartments == state.SelectedFlight.length - 1 ? colors.BackArrowBg : colors.DotActive, borderWidth: 1, borderColor: colors.InputBorder }}>

                                    <MaterialIcons name='arrow-back-ios' style={{ marginRight: 5, fontSize: FontSize.Size14, color: Compartments > 0 && Compartments == state.SelectedFlight.length - 1 ? colors.BackArrow : colors.white, transform: [{ rotate: '180deg' }] }} />

                                </TouchableOpacity>

                            </View>

                            <TouchableOpacity activeOpacity={1} onPress={() => { props.navigation.navigate("AllCompartment") }} style={{ marginLeft: 10, paddingVertical: 5 }}>

                                <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', textDecorationLine: 'underline', color: colors.DotActive, }}>All Compartments</Text>

                            </TouchableOpacity>

                        </View>

                        {
                            state.FlightDetail.AircraftType == "A350-900" &&
                            <A350900
                                RefreshOnChange={RefreshOnChange}
                                rolename={rolename}
                                DynamicJsonData={DynamicJsonData}

                                Selected={Selected}
                                setSelectedPallet={setSelectedPallet}
                                setShowSettings={setShowSettings}
                                setInfoPopupTitle={setInfoPopupTitle}
                                setShowInfoPopup={setShowInfoPopup}

                                ClickOn_CameraIcon={ClickOn_CameraIcon}
                            />
                        }

                        {
                            state.FlightDetail.AircraftType == "777-300ER" &&
                            <E777300ER
                                RefreshOnChange={RefreshOnChange}
                                rolename={rolename}
                                DynamicJsonData={DynamicJsonData}

                                Selected={Selected}
                                ClickOn_CameraIcon={ClickOn_CameraIcon}
                                setSelectedPallet={setSelectedPallet}
                                setShowSettings={setShowSettings}
                                setInfoPopupTitle={setInfoPopupTitle}
                                setShowInfoPopup={setShowInfoPopup}

                            />
                        }

                        <View style={{ flex: 1, marginHorizontal: 12, marginBottom: 5, marginTop: -14, }}>

                            <View style={{ width: '100%', flex: 1, flexDirection: 'row', }}>

                                <View style={{ flex: 1, borderTopLeftRadius: 10, borderBottomLeftRadius: 10, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: colors.LockingBG, }}>

                                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

                                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', marginTop: 3, marginBottom: 3, color: colors.black, marginLeft: 10 }}>To Be Loaded</Text>

                                        <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                        </View>

                                    </View>


                                    <View style={{ marginTop: 0, width: '100%', height: 1, backgroundColor: colors.InputBorder }} />

                                    <View style={{ flex: 1, flexDirection: 'row', zIndex: 9999, alignItems: 'center', }}>


                                    </View>

                                </View>

                                <View style={{ width: 200, zIndex: -1, borderBottomRightRadius: 10, borderTopRightRadius: 10, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: colors.LockingBG, }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', marginTop: 3, color: colors.black, marginLeft: 10 }}>Selected Location</Text>

                                    <View style={{ marginTop: 3, width: '100%', height: 1, backgroundColor: colors.InputBorder }} />

                                    <View ref={View_Selected_Location} onLayout={setDropZone} style={{ flex: 1, zIndex: 0, justifyContent: 'center', alignItems: 'center' }}>

                                        <View style={{ height: '80%', width: '50%', borderStyle: 'dashed', borderRadius: 10, borderWidth: 1, borderColor: colors.Selected_LocationBorder, justifyContent: 'center', alignItems: 'center' }}>

                                            <Text style={{ fontSize: FontSize.Size18, color: colors.Selected_Location_Text, fontWeight: '700' }}>{Selected}</Text>

                                            <Text style={{ fontSize: FontSize.Size13, color: colors.Selected_Location_Text, fontWeight: '700' }}>{"Drag & Drop"}</Text>

                                            <Text style={{ fontSize: FontSize.Size20, marginTop: -5, color: colors.Selected_Location_Text, fontWeight: '700' }}>{"HERE"}</Text>

                                        </View>

                                    </View>

                                </View>

                            </View>

                        </View>

                    </View>

                </ImageBackground>

            </View >

            {showsettings &&
                <Settings
                    setdata={setDetailsData}
                    close={() => { setShowSettings(false) }}
                    selectedpallet={selectedpallet}
                    selectedindex={(val) => {
                        setSelectedSetting(val);
                        setShowSettings(false);
                        setShowSettingspopup(true)
                    }} />
            }

            {
                (ShowSettingspopup && selectedsetting != 5) &&
                <SettingsPopup
                    Title={`Lock Location`}
                    Message={`Click confirm to lock location`}
                    Close={() => {

                        setShowSettingspopup(false)
                        setShowApiAlert(true)

                    }}
                    data={detailsdata}
                    selectedindex={selectedsetting}
                    selectedpallet={selectedpallet}
                    onPress={() => { }}
                    navigation={props.navigation}
                    setShowApiAlert={(item) => setShowApiAlert(item)}
                    setApiAlertTitle={(item) => setApiAlertTitle(item)}
                />

            }

            {ShowInfoPopup &&
                <OldValuePopup
                    Title={InfoPopupTitle}
                    onPress={() => {
                        setShowInfoPopup(false);
                        setInfoPopupTitle({});

                    }} />

            }


            {(ShowApiAlert && ApiAlertTitle !== "") &&
                <Alertpopup
                    Title={ApiAlertTitle}
                    Close={() => {

                        setApiAlertTitle("")
                        setShowApiAlert(false)
                        refresh()
                    }}
                    onPress={() => {
                        setShowApiAlert(false);
                        setApiAlertTitle("");
                        refresh()
                    }} />

            }

            {ShowImagePopup &&
                <ImagePopup
                    Title={`Image`}
                    ImageURI={ImagesData.LocationImage}
                    Close={() => {
                        setShowImagePopup(false);
                    }}
                    onPress={(data) => {

                        setSelectionZoomImages(data);
                        setShowZoomImagePopup(true);
                    }} />
            }

            {ShowZoomImagePopup &&
                <ZoomImagePopup
                    ImageURI={SelectionZoomImages}
                    rolename={rolename}
                    CaptureImage={() => {
                        setShowZoomImagePopup(false);

                    }}
                    Close={() => {
                        setShowZoomImagePopup(false);
                    }}
                />
            }

        </View >
    )
}

export default connect()(ControllerSingleCompartment);
