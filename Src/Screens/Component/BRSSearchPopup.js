import { Text, TouchableOpacity, View, Dimensions, TextInput, Keyboard , useWindowDimensions} from 'react-native';
import { useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import * as Auth from '../../Utility/Apis/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

const {height: screenHeight} = useWindowDimensions();

import { connect, useSelector, } from 'react-redux';
import moment from 'moment';
import { Encryptions } from '../../Utility/Encryption';
import Const from '../../Utility/Const';

const BRSSearchPopup = (props) => {
    const state = useSelector(state => state);

    const { Title, Close, setShowLoader, AircraftType } = props;

    const [Search, setSearch] = useState("");
    const [Response, setResponse] = useState({});
    const [ErrorMessage, setErrorMessage] = useState("1");

    const SearchValidations = () => {

        if (Search.trim() != "") {
            Keyboard.dismiss();
            GetBagSearch();
        }
    }

    const GetBagSearch = async () => {
 
        let Fnumber = await Encryptions(state.FlightDetail.FlightNo);
        let FDate = await Encryptions(moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("YYYY-MM-DD").toString());

        try {

            let request = {
                
                "FlightNo": Fnumber,
                "FlightDate": FDate,
                "BagTagNo": Search,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "T",
                "AppVersion": Const.Appversion,
            };

            setShowLoader(true);

            let responseJson = await props.dispatch(Auth.Get_BagSearch(request, props, setShowLoader));
 
            if (responseJson.ResponseMessage == null) {
                setErrorMessage("");
                setShowLoader(false);
                setResponse(responseJson);
 
            }
            else {
                setShowLoader(false);
                setErrorMessage(responseJson.ResponseMessage)
                 
            }

        } catch (error) {

        }

    }
 
    return (

        <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, zIndex: 5, backgroundColor: 'rgba(0,0,0,0.0)' }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ width: '70%', height: screenHeight - 130, backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ paddingHorizontal: 13, paddingVertical: 10 }}>

                            <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                        </TouchableOpacity>

                    </View>

                    <Text style={{ width: '60%', alignSelf: 'center', marginTop: -29, fontSize: FontSize.Size15, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>{Title}</Text>

                    <View style={{ width: '80%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', alignSelf: 'center', marginTop: 10 }}>

                        <View style={{ width: "74%", alignSelf: 'center', justifyContent: 'center' }}>

                            <View style={{ width: "100%", }}>

                                <TextInput
                                    style={{ color: colors.primary, height: 45, width: "100%", fontSize: FontSize.Size14, borderRadius: 6, borderColor: colors.InputBorder, borderWidth: 1, paddingHorizontal: 8 }}
                                    maxLength={12}
                                    value={Search} 
                                    underlineColorAndroid="transparent"
                                    placeholder='Search here...'
                                    onChangeText={(text) => {
                                        let value = text.replace(/\D/g, '');
                                        setSearch(value)
                                    }}
                                />

                            </View>

                        </View>

                        <TouchableOpacity activeOpacity={1} onPress={() => { SearchValidations() }}
                            style={{ alignSelf: 'center', height: 45, width: '24%', borderRadius: 6, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                            <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Search</Text>

                        </TouchableOpacity>

                    </View>

                    {
                        ErrorMessage == "1" ?
                            null
                            :
                            ErrorMessage == "" ?
                                <View style={{ width: "90%", height: "70%", marginLeft: 50, alignSelf: 'center', marginTop: 10, borderRadius: 8, overflow: 'hidden', }}>

                                    <View style={{ width: "94.5%", marginBottom: 10, flexDirection: 'row', }}>

                                        <View>

                                            <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}>Passenger Name</Text>

                                            <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}>{Response?.Brs_PaxName}</Text>

                                        </View>

                                    </View>

                                    <View style={{ marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', }}>

                                        <View style={{ width: '30%', }}>

                                            <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}>BRS loading seq.</Text>

                                            <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}>{Response?.Brs_LoadingSeqNo}</Text>

                                        </View>

                                        <View style={{ width: '30%', }}>

                                            <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}>Ereadback loading seq.</Text>

                                            <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}>{Response?.Er_LoadingSeqNo}</Text>

                                        </View>

                                    </View>

                                    <View style={{ marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', }}>

                                        <View style={{ width: '30%', }}>

                                            <View style={{}}>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}>Baggage Status</Text>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}>{Response?.Brs_BaggageStatus}</Text>

                                            </View>

                                            <View style={{ marginTop: 10 }}>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}>SeqNo</Text>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}>{Response?.Brs_SeqNo}</Text>

                                            </View>

                                            <View style={{ marginTop: 10 }}>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}>UserName</Text>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}>{Response?.Brs_UserName}</Text>

                                            </View>

                                            <View style={{ marginTop: 10 }}>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}>Ereadback UserName</Text>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}>{Response?.Er_UserName}</Text>

                                            </View>

                                        </View>

                                        <View style={{ width: '30%', }}>

                                            <View style={{}}>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}>Baggage Type</Text>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}>{Response?.Brs_BaggageType}</Text>

                                            </View>

                                            <View style={{ marginTop: 10 }}>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}>Destination</Text>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}>{Response?.Brs_Dest}</Text>

                                            </View>

                                            <View style={{ marginTop: 10 }}>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}>Weight</Text>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}>{Response?.Brs_Weight} kg</Text>

                                            </View>

                                            <View style={{ marginTop: 10 }}>

                                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                                    <View style={{ alignItems: 'center' }}>

                                                        <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}>{AircraftType == "Wide" ? "CPT" : "HOLD"}</Text>

                                                        <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}>{Response?.Er_CompartmentNo}</Text>

                                                    </View>

                                                    <View style={{}}>

                                                        <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}> | </Text>

                                                        <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}> | </Text>

                                                    </View>

                                                    <View style={{ alignItems: 'center' }}>

                                                        <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}>Location</Text>

                                                        <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}>{Response?.Er_LocationNo}</Text>

                                                    </View>

                                                </View>

                                            </View>

                                        </View>

                                        <View style={{ width: '30%', }}>

                                            <View style={{}}>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}>Storage Bin</Text>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}>{Response?.Brs_StorageBin}</Text>

                                            </View>

                                            <View style={{ marginTop: 10 }}>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}>Class</Text>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}>{Response?.Brs_Class}</Text>

                                            </View>

                                            <View style={{ marginTop: 10 }}>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}>ScanDateTime</Text>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}>{Response?.Brs_ScanDateTime != null && moment(Response?.Brs_ScanDateTime, "MM/DD/YYYY hh:mm:ss a").format("DD MMM YY hh:mm a")}</Text>

                                            </View>

                                            <View style={{ marginTop: 10 }}>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size14, fontWeight: '600' }}>Ereadback LoadedOn</Text>

                                                <Text style={{ color: colors.primary, fontSize: FontSize.Size15 }}>{Response?.Er_LoadedOn != null && moment(Response?.Er_LoadedOn, "MM/DD/YYYY hh:mm:ss a").format("DD MMM YY hh:mm a")}</Text>

                                            </View>

                                        </View>

                                    </View>

                                </View>
                                :
                                <View style={{ width: "80%", height: "60%", alignSelf: 'center', marginTop: 5, justifyContent: 'center', alignItems: 'center', borderRadius: 8, overflow: 'hidden' }}>

                                    <Text style={{ fontSize: FontSize.Size16, textAlign: 'center', color: colors.gray }}>{ErrorMessage}</Text>

                                </View>
                    }
                </View>

            </View>

        </View>

    )
}

export default connect()(BRSSearchPopup);
