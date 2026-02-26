import {
    ImageBackground, StyleSheet, BackHandler, Text, TouchableOpacity, RefreshControl,
    View, Platform, SafeAreaView, StatusBar, Dimensions, TextInput, FlatList
} from 'react-native'
import { useEffect, useRef, useState } from 'react'
import images from '../../../Utility/Images';
import FontSize from '../../../Utility/FontSize';
import * as colors from '../../../Utility/Colors'

import NetInfo from "@react-native-community/netinfo";

import AsyncStorage from '@react-native-async-storage/async-storage';

import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';

import * as Action from '../../../Utility/Redux/actions';
import * as Auth from '../../../Utility/Apis/auth';

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { connect, useSelector } from 'react-redux';

import Const from '../../../Utility/Const';
import Loader from '../../Component/Loader';
import Alertpopup from '../../Component/Alertpopup';
import AirlineCard from './Component/AirlineCard';
import moment from 'moment';

import DateTimePickerModal from "react-native-modal-datetime-picker";
import Logoutpopup from '../../Component/Logoutpopup';
import { Decryptions } from '../../../Utility/Encryption';

import { Dropdown } from 'react-native-element-dropdown';
import DeviceInfo from 'react-native-device-info';

const Dashboard = (props) => {
    const state = useSelector(state => state);

    const [IsTablet, setIsTablet] = useState(false);

    const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
    const [SelectedDate, setSelectedDate] = useState("");
    const [SelectedDateForPicker, setSelectedDateForPicker] = useState(new Date());

    const [refreshing, setRefreshing] = useState(false);

    const [ShowLoader, setShowLoader] = useState(false);
    const [ShowLogoutPopup, setShowLogoutPopup] = useState(false);

    const [FlightListArray, setFlightListArray] = useState([]);
    const [SearchArrayData, setSearchArrayData] = useState([]);

    const [LoadCompleted, setLoadCompleted] = useState(0);
    const [FinalReadback, setFinalReadback] = useState(0);
    const [PartialReadback, setPartialReadback] = useState(0);

    const [screenWidth, setscreenWidth] = useState(0);
    const [screenHeight, setscreenHeight] = useState(0);

    const [ShowAlert, setShowAlert] = useState(false);
    const [ShowAlertTitle, setShowAlertTitle] = useState("");

    const [value, setValue] = useState(null);
    const [dropdownData, setDropdownData] = useState([]);

    const dropdownValue = useRef(null);

    const netconection = useRef(null);

    const Get_Flight_List = async (date) => {

        if (netconection.current) {

            let request = {
                "AppVersion": Const.Appversion,
                "Station": dropdownValue.current,
                "FlightDate": date,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "M"
            };
            setShowLoader(true)
            props.dispatch(Auth.Get_Flight_List(request, props, setShowLoader, setFlightListArray, setSearchArrayData, setLoadCompleted, setFinalReadback, setPartialReadback, setShowAlertTitle, setShowAlert))

        }
        else {
            setShowAlertTitle(Const.Internet)
            setShowAlert(true)
        }

    }

    useEffect(() => {

        setIsTablet(DeviceInfo.isTablet())

        const unsubscribe = NetInfo.addEventListener(state => {
            props.dispatch(Action.NetworkConnection(state.isConnected));
            netconection.current = state.isConnected;
        });

        setscreenWidth(Dimensions.get('window').width);
        setscreenHeight(Dimensions.get('window').height);

        AsyncStorage.getItem("AirportList").then((value) => {
            if (value != null) {
                let data = JSON.parse(value);
                setDropdownData(data);

                AsyncStorage.getItem("SelectedAirport").then((val) => {
                    if (val != null) {
                        dropdownValue.current = val;
                        setValue(val);
                    }
                    else {
                        AsyncStorage.setItem("SelectedAirport", data[0].AirportName);
                        dropdownValue.current = data[0].AirportName;
                        setValue(data[0].AirportName);
                    }
                })
            }
        })

        let forma = moment().format("YYYY-MM-DD").toString();
        setSelectedDate(forma);

        AsyncStorage.getItem("SelectedDate").then((value) => {
            if (value != null) {
                setSelectedDateForPicker(new Date(value))
                setSelectedDate(value);
            }
            else {
                AsyncStorage.setItem("SelectedDate", forma);
            }
        })

        BackHandler.addEventListener('hardwareBackPress', handleBackButton);
        return () => {
            unsubscribe();
            BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
        }
    }, []);

    useEffect(() => {

        if (dropdownValue.current != null && SelectedDate != "") {
            Get_Flight_List(SelectedDate);
        }

    }, [dropdownValue.current, SelectedDate])

    const handleBackButton = () => {
        return true;
    }

    const GotoFlightView = (item) => {

        if (netconection.current) {

            if (!item.IsLir) {
                setShowAlertTitle("Not available LIR information ")
                setShowAlert(true)
                return;
            }

            if (item.AircraftModel == "") {
                return;
            }

            props.dispatch(Action.SetRefreshInterval(1));
            props.dispatch(Action.SetFlightId(item.FlightID))
            props.dispatch(Action.SetFlightSelected(item))

            AsyncStorage.setItem("LirVersion", String(item.LirVersion));
            props.dispatch(Action.SetEdit_LIR(false));
            AsyncStorage.removeItem("Edit_LIR");
            AsyncStorage.removeItem("UpdatedOn");

            props.navigation.navigate("Mobile_FlightView");
        }
        else {
            setShowAlertTitle(Const.Internet)
            setShowAlert(true)
        }

    }

    const Search_Flight = (text) => {
        if (text) {
            // Inserted text is not blank
            // Filter the masterDataSource and update FilteredDataSource
            const newData = FlightListArray.filter(
                function (item) {
                    // Applying filter for the inserted text in search bar
                    const itemData = item.AirlineName.toUpperCase() + item.Origin.toUpperCase() + item.Gate.toUpperCase() + item.FlightNo.toUpperCase() + item.RegNo.toUpperCase() + item.FlightDate.toUpperCase();
                    const textData = text.toUpperCase();
                    return itemData.indexOf(textData) > -1;
                }
            );
            setSearchArrayData(newData);
        } else {
            setSearchArrayData(FlightListArray);
        }
    }

    const showDatePicker = () => {
        setDatePickerVisibility(true);
    };

    const hideDatePicker = () => {
        setDatePickerVisibility(false);
    };

    const handleConfirm = (date) => {

        hideDatePicker();
        setSelectedDateForPicker(date)
        let forma = moment(date).format("YYYY-MM-DD").toString();

        setSelectedDate(forma)
        AsyncStorage.setItem("SelectedDate", forma);

    };

    const Logout = async () => {

        if (netconection.current) {

            let request = {
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "M"
            }
            setShowLoader(true);
            setShowLogoutPopup(false)
            props.dispatch(Auth.Logout_Api(request, props, setShowLoader, setShowAlertTitle, setShowAlert))

        }
        else {
            setShowAlertTitle(Const.Internet)
            setShowAlert(true)
        }
    }

    const onRefresh = async () => {
        if (netconection.current) {

            let request = {
                "FlightDate": SelectedDate,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "M",
                "AppVersion": Const.Appversion,
                "Station": dropdownValue.current
            };
            setRefreshing(true);
            props.dispatch(Auth.Get_Flight_List(request, props, setRefreshing, setFlightListArray, setSearchArrayData, setLoadCompleted, setFinalReadback, setPartialReadback, setShowAlertTitle, setShowAlert))

        } else {
            setShowAlertTitle(Const.Internet)
            setShowAlert(true)
        }

    }

    const renderItem = (item) => {
        const isSelected = item.AirportName === value;
        return (
            <View
                style={[
                    styles.item,
                    isSelected && { backgroundColor: colors.DotActive }, // highlight selected row
                ]}
            >
                <Text style={{ fontSize: FontSize.Size15, color: isSelected ? colors.white : colors.black }}>{item.AirportName}</Text>
            </View>
        );
    };

    return (
        <View style={{ flex: 1, backgroundColor: colors.white }} >

            <View style={{ height: Platform.OS == 'android' ? 0 : STATUSBAR_HEIGHT, }}>
                <SafeAreaView >
                    <StatusBar hidden={false} barStyle='dark-content' backgroundColor={colors.white} animated={true} />
                </SafeAreaView>
            </View>

            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', }} >

                <ImageBackground
                    // source={images.login_bg} 
                    resizeMode='stretch' style={{ height: screenHeight, width: screenWidth, }} >

                    <View style={{ flex: 1, width: "100%" }} >

                        <View style={{ paddingTop: 12, paddingLeft: 10, paddingRight: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: colors.grayopacity7 }}>

                            <Text style={{ fontSize: FontSize.Size18, fontWeight: '700', color: colors.primary, }}>Flight Selection</Text>

                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                <ImageBackground style={{ height: 28, width: 28, borderRadius: 15, overflow: 'hidden', backgroundColor: colors.white, justifyContent: 'center', alignItems: 'center', paddingTop: 2 }} >
                                    <Entypo name='user' size={FontSize.Size26} color={colors.primary} />
                                </ImageBackground>

                                <Text style={{ fontSize: FontSize.Size14, color: colors.primary, marginLeft: 5, marginRight: 5 }}>{Decryptions(state.UserName)}</Text>

                                <TouchableOpacity activeOpacity={1} style={{ height: 45, width: 45, justifyContent: 'center', alignItems: 'center' }} onPress={() => { setShowLogoutPopup(true) }}>

                                    <AntDesign name='logout' style={{ fontWeight: 'bold', fontSize: FontSize.Size19, color: colors.primary }} />

                                </TouchableOpacity>

                            </View>

                        </View>

                        <View style={{ marginTop: 10, marginLeft: IsTablet ? 15 : 5, marginRight: IsTablet ? 15 : 5, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                            {IsTablet ?
                                <View style={{ width: '100%', justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center' }}>

                                    <View style={{ height: 45, width: "35%", flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 8, }}>

                                        <TextInput
                                            style={{ flex: 1, color: colors.primary, fontSize: FontSize.Size14, paddingHorizontal: 8, }}
                                            placeholder='Search'
                                            placeholderTextColor={colors.BackgroundBG}
                                            onChangeText={(text) => {
                                                Search_Flight(text)
                                            }}
                                        />

                                        <Feather name='search' style={{ fontSize: FontSize.Size17, color: colors.primary, marginRight: 8 }} />

                                    </View>

                                    <View style={{ height: 45, width: "30%", flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 8, }}>

                                        <Dropdown
                                            style={styles.dropdown}
                                            placeholderStyle={styles.placeholderStyle}
                                            selectedTextStyle={styles.selectedTextStyle}
                                            itemTextStyle={{ color: colors.primary, fontSize: FontSize.Size14 }}
                                            containerStyle={{ marginTop: -4, borderColor: colors.InputBorder, borderRadius: 4, }}
                                            search={false}
                                            maxHeight={300}
                                            data={dropdownData}
                                            labelField="AirportName"
                                            valueField="AirportName"
                                            placeholder="Select"
                                            value={value}
                                            itemContainerStyle={{ borderColor: colors.InputBorder, borderRadius: 4, backgroundColor: 'transparent' }}
                                            renderItem={renderItem}
                                            onChange={(item) => {
                                                dropdownValue.current = item.AirportName;
                                                setValue(item.AirportName);
                                                AsyncStorage.setItem("SelectedAirport", item.AirportName);
                                            }}
                                        />

                                    </View>

                                    <TouchableOpacity activeOpacity={1} onPress={showDatePicker} style={{ height: 45, width: "30%", flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 8, }}>

                                        <Text style={{ flex: 1, color: colors.primary, fontSize: FontSize.Size14, paddingHorizontal: 8, }}>{SelectedDate}</Text>

                                        <Feather name='calendar' style={{ fontSize: FontSize.Size17, color: colors.primary, marginRight: 8 }} />

                                    </TouchableOpacity>

                                </View>
                                :

                                <View style={{ width: '100%', justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center' }}>

                                    <View style={{ height: 45, width: "37%", alignSelf: 'center', flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 8, }}>

                                        <TextInput
                                            style={{ flex: 1, color: colors.black, fontSize: FontSize.Size14, paddingHorizontal: 8, }}
                                            placeholder='Search'
                                            placeholderTextColor={colors.BackgroundBG}
                                            onChangeText={(text) => {
                                                Search_Flight(text)
                                            }}
                                        />

                                        <Feather name='search' style={{ fontSize: FontSize.Size17, color: colors.BackgroundBG, marginRight: 8 }} />

                                    </View>

                                    <View style={{ height: 45, width: "24%", flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 8, }}>

                                        <Dropdown
                                            style={styles.dropdown}
                                            placeholderStyle={styles.placeholderStyle}
                                            selectedTextStyle={styles.selectedTextStyle}
                                            itemTextStyle={{ color: colors.black, fontSize: FontSize.Size14 }}
                                            containerStyle={{ marginTop: -4, borderColor: colors.InputBorder, borderRadius: 4, }}
                                            search={false}
                                            maxHeight={300}
                                            data={dropdownData}
                                            labelField="AirportName"
                                            valueField="AirportName"
                                            placeholder="Select"
                                            value={value}
                                            itemContainerStyle={{ borderColor: colors.InputBorder, borderRadius: 4, backgroundColor: 'transparent' }}
                                            renderItem={renderItem}
                                            onChange={(item) => {
                                                dropdownValue.current = item.AirportName;
                                                setValue(item.AirportName);
                                                AsyncStorage.setItem("SelectedAirport", item.AirportName);
                                            }}
                                        />

                                    </View>

                                    <TouchableOpacity activeOpacity={1} onPress={showDatePicker} style={{ height: 45, width: "35%", flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 8, }}>

                                        <Text style={{ flex: 1, color: colors.primary, fontSize: FontSize.Size14, paddingHorizontal: 8, }}>{SelectedDate}</Text>

                                        <Feather name='calendar' style={{ fontSize: FontSize.Size17, color: colors.primary, marginRight: 8 }} />

                                    </TouchableOpacity>

                                </View>

                            }

                        </View>

                        <View style={{ marginTop: 10, marginLeft: 15, marginRight: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                            <View style={{ flexDirection: 'row', alignItems: 'center', }} >

                                <View style={{ height: 10, width: 10, backgroundColor: colors.FinalReadback, marginRight: 5 }} />

                                <Text style={{ fontSize: FontSize.Size13, fontWeight: '400', color: colors.primary, }}>Partial ({PartialReadback})</Text>

                            </View>

                            <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 10 }} >

                                <View style={{ height: 10, width: 10, backgroundColor: colors.LightBlue, marginRight: 5 }} />

                                <Text style={{ fontSize: FontSize.Size13, fontWeight: '400', color: colors.primary, }}>Load Completed ({LoadCompleted})</Text>

                            </View>

                            <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 10 }} >

                                <View style={{ height: 10, width: 10, backgroundColor: colors.LoadCompleted, marginRight: 5 }} />

                                <Text style={{ fontSize: FontSize.Size13, fontWeight: '400', color: colors.primary, }}>Final ({FinalReadback})</Text>

                            </View>

                        </View>

                        <View style={{ flex: 1, marginTop: 10, }}>

                            {!ShowLoader && SearchArrayData.length == 0 &&
                                <View style={{ flex: 1, justifyContent: 'center', top: 0, right: 0, left: 0, bottom: 0, alignItems: 'center', position: 'absolute', zIndex: -1 }}>

                                    <Text style={{ fontSize: FontSize.Size20, fontWeight: '500', color: colors.gray, }}>No flight available</Text>

                                </View>
                            }

                            <FlatList
                                style={{ marginBottom: 15, }}
                                data={SearchArrayData}
                                scrollEnabled
                                showsVerticalScrollIndicator={false}
                                refreshControl={
                                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh}
                                        colors={[colors.DotActive]} // optional: Android spinner color
                                        tintColor={colors.DotActive}  // optional: iOS spinner color
                                        title="Refreshing..." // optional
                                    />
                                }
                                renderItem={({ item }) => (
                                    <View key={item.FlightID} style={{ width: '100%', marginTop: 10, marginBottom: 5, justifyContent: 'center', alignItems: 'center' }}>

                                        <AirlineCard item={item} onPress={() => { GotoFlightView(item) }} />

                                    </View>
                                )}
                                keyExtractor={item => item.FlightID}

                            />

                        </View>

                    </View>

                </ImageBackground>

            </View>

            {ShowLoader && <Loader visible={ShowLoader} />}

            {
                ShowLogoutPopup &&
                <Logoutpopup
                    Title={"Do You Want To Logout ?"}
                    Confirm={() => { Logout() }}
                    Cancel={() => { setShowLogoutPopup(false) }}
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

            <DateTimePickerModal
                isVisible={isDatePickerVisible}
                mode="date"
                date={SelectedDateForPicker}
                onConfirm={handleConfirm}
                onCancel={hideDatePicker}
            />

        </View>
    )
}

const styles = StyleSheet.create({
    container: { padding: 20 },
    label: { fontSize: 16, marginBottom: 10 },
    dropdown: {
        height: 45, width: '100%',
        borderColor: "gray",
        borderWidth: 0,
        borderRadius: 8,
        paddingHorizontal: 8,
    },
    placeholderStyle: {
        fontSize: FontSize.Size14,
        color: colors.primary,
    },
    selectedTextStyle: {
        fontSize: FontSize.Size14,
        color: colors.primary,
    },
    item: {
        padding: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
    },
});


export default connect()(Dashboard);
