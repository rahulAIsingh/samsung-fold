import { Text, TouchableOpacity, View, Dimensions, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import images from '../../../../../Utility/Images';
import FontSize from '../../../../../Utility/FontSize';
import * as colors from '../../../../../Utility/Colors'

import AsyncStorage from '@react-native-async-storage/async-storage';

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';

import * as Action from '../../../../../Utility/Redux/actions';

import { connect, useSelector } from 'react-redux';

import BaggageImage from '../../../../Component/BaggageImage';
import OperationClose from '../../../../Component/OperationClose';
import { Bg_color } from '../../../../../Utility/Bg_color';
import { Rolls } from '../../../../../Utility/Rollids';

const Index = React.memo((props) => {
    const state = useSelector(state => state);

    const { Navigation, ShowConfirmationAlert, ClickOn_CameraIcon, Select, Selected, setSelected_OBJ,
        setShowAlertPopup, ShowInfoAlert, ShowRemarks, setSelectedPallet,
        setShowSettings, onUpdateClick, RollbackChanges, SelectedOCRLocation, SelectedCPTIndex, ShowOCRIcon, DirectLoading, Get_BRSBagTagList, Operation_Close } = props;

    const [screenWidth, setscreenWidth] = useState(0);

    const [refresh, setrefresh] = useState(1);

    useEffect(() => {
        setscreenWidth(Dimensions.get('window').width);
    }, []);

    useEffect(() => {
        props.dispatch(Action.SetSelectedCompartment(SelectedCPTIndex.current));
        return () => {

        }
    }, [SelectedCPTIndex.current, refresh])

    useEffect(() => {

        if (state.FlightDetail?.AircraftModel != "Freighter") {
            let find = state.FlightDetail?.LowerDeckInfo.Compartments[SelectedCPTIndex.current]?.Locations.find((item) => item.LocationNo == SelectedOCRLocation);

            if (find != undefined) {
                Select(find)
            }
        }

        return () => { }
    }, [SelectedOCRLocation])

    // Check oldValue
    const OldValue = (item) => {

        let flag = false;

        if (item.OldValue != null && item.OldValue != "" && item.OldValue != item.Remarks) {
            flag = true;
        }

        return flag;
    }

    const check_false = (Value) => {
        return String(Value).toLowerCase() === "false";
    }

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    const RemoveExtra = (Remarks) => {

        let data = Remarks;

        let index = Remarks.indexOf("REPORT:");

        if (index != -1) {
            data = Remarks.slice(0, index)
        }

        let split = [];

        if (data.includes("\r\n")) {
            split = data.split("\r\n");
            split = split.map((item) => item.trim()).join(" ");
            split = split.slice(0, 10);
        }
        else if (data.includes("\n")) {
            split = data.split("\n");
            split = split.map((item) => item.trim()).join(" ");
            split = split.slice(0, 10);
        }
        else {
            split = data.replace(/\s+/g, ' ').trim();
            split = split.slice(0, 10);
        }

        return split;

    }

    const SplitRemarks = (value) => {

        let data = value;

        let split = [];

        if (state.FlightDetail.AircraftModel == "Wide Body") {

            if (data.includes("\n")) {
                split = data.split("\n");
                split = split[0] + " " + split[1];

                if (split.length > 30) {
                    split = split.slice(0, 10);
                }

            }
            else {
                split = data.replace(/\s+/g, ' ').trim();

                split = split.slice(0, 10);

            }

        }
        else {
            split = data.split("\r\n");

            split = split.map((item) => item.trim()).join("\r\n");
        }

        let String = "";

        String = split;
        String = String.replace(/\s+/g, '').trim();
        String = String.slice(0, 10);

        return String;

    }

    return (
        <View style={{ flex: 1 }}>

            {state.Deck == "LOWER" &&
                <View key={refresh} style={{ width: screenWidth, justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center', marginBottom: 5, marginTop: 10 }}>

                    <View style={{ height: 28, marginHorizontal: 10, justifyContent: 'center', alignItems: 'center', }}>

                        <Text style={{ fontSize: FontSize.Size17, fontWeight: '600', color: colors.primary, }}>{state.FlightDetail.AircraftModel == "Narrow Body" ? "HOLD" : "Compartment"} {state.FlightDetail?.LowerDeckInfo.Compartments[SelectedCPTIndex.current]?.CompartmentNo}</Text>

                    </View>

                    {
                        state.FlightDetail.AircraftModel == "Narrow Body" ?
                            <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 10 }} >

                                <TouchableOpacity activeOpacity={0.8} disabled={SelectedCPTIndex.current == (state.FlightDetail?.LowerDeckInfo.Compartments.length - 1) ? true : false} onPress={() => {
                                    (SelectedCPTIndex.current = SelectedCPTIndex.current + 1)
                                    setrefresh(new Date().getTime());
                                }} style={{ height: 30, width: 30, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: SelectedCPTIndex.current == (state.FlightDetail?.LowerDeckInfo.Compartments.length - 1) ? colors.grayopacity3 : colors.DotActive, borderWidth: 1, borderColor: colors.InputBorder }}>

                                    <MaterialIcons name='arrow-back-ios' style={{ marginLeft: 5, fontSize: FontSize.Size14, color: SelectedCPTIndex.current == (state.FlightDetail?.LowerDeckInfo.Compartments.length - 1) ? colors.BackArrow : colors.white }} />

                                </TouchableOpacity>

                                <TouchableOpacity activeOpacity={0.8} disabled={SelectedCPTIndex.current == 0 ? true : false} onPress={() => {
                                    SelectedCPTIndex.current = SelectedCPTIndex.current - 1;
                                    setrefresh(new Date().getTime());
                                }} style={{ height: 30, width: 30, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: SelectedCPTIndex.current == 0 ? colors.grayopacity3 : colors.DotActive, borderWidth: 1, borderColor: colors.InputBorder, marginLeft: 16 }}>

                                    <MaterialIcons name='arrow-back-ios' style={{ marginRight: 5, fontSize: FontSize.Size14, color: SelectedCPTIndex.current == 0 ? colors.BackArrow : colors.white, transform: [{ rotate: '180deg' }] }} />

                                </TouchableOpacity>

                            </View>
                            :
                            !state.Edit_LIR ?
                                <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 10 }} >

                                    <TouchableOpacity activeOpacity={0.8} disabled={SelectedCPTIndex.current == (state.FlightDetail?.LowerDeckInfo.Compartments.length - 1) ? true : false} onPress={() => {
                                        (SelectedCPTIndex.current = SelectedCPTIndex.current + 1);
                                        setrefresh(new Date().getTime());
                                    }} style={{ height: 30, width: 30, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: SelectedCPTIndex.current == (state.FlightDetail?.LowerDeckInfo.Compartments.length - 1) ? colors.grayopacity3 : colors.DotActive, borderWidth: 1, borderColor: colors.InputBorder }}>

                                        <MaterialIcons name='arrow-back-ios' style={{ marginLeft: 5, fontSize: FontSize.Size14, color: SelectedCPTIndex.current == (state.FlightDetail?.LowerDeckInfo.Compartments.length - 1) ? colors.BackArrow : colors.white }} />

                                    </TouchableOpacity>

                                    <TouchableOpacity activeOpacity={0.8} disabled={SelectedCPTIndex.current == 0 ? true : false} onPress={() => {
                                        SelectedCPTIndex.current = SelectedCPTIndex.current - 1;
                                        setrefresh(new Date().getTime());
                                    }} style={{ height: 30, width: 30, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: SelectedCPTIndex.current == 0 ? colors.grayopacity3 : colors.DotActive, borderWidth: 1, borderColor: colors.InputBorder, marginLeft: 16 }}>

                                        <MaterialIcons name='arrow-back-ios' style={{ marginRight: 5, fontSize: FontSize.Size14, color: SelectedCPTIndex.current == 0 ? colors.BackArrow : colors.white, transform: [{ rotate: '180deg' }] }} />

                                    </TouchableOpacity>

                                </View>
                                :
                                null
                    }

                </View>
            }

            {Rolls[state.RoleName] != "Assistant" && (state.FlightDetail.AircraftModel == "Narrow Body" || SelectedCPTIndex.current == 4) && state.FlightDetail.Signature.length < 10 &&
                <View style={{ justifyContent: 'flex-end', alignItems: 'flex-end', marginTop: 10, marginRight: 10 }}>

                    {!state.Edit_LIR &&
                        <TouchableOpacity activeOpacity={1} onPress={() => {
                            props.dispatch(Action.SetEdit_LIR(true));
                            AsyncStorage.setItem("Edit_LIR", "true")
                        }}
                            style={{ paddingHorizontal: 15, borderRadius: 10, backgroundColor: colors.DotActive, paddingVertical: 4, }}>

                            <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', color: colors.white, }}>{"Edit LIR"}</Text>

                        </TouchableOpacity>
                    }

                    {
                        state.Edit_LIR &&
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                            <TouchableOpacity activeOpacity={1} onPress={() => { RollbackChanges() }}
                                style={{ paddingHorizontal: 12, borderRadius: 10, backgroundColor: colors.DotActive, paddingVertical: 4, }}>

                                <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', color: colors.white, }}>{"Cancel Change"}</Text>

                            </TouchableOpacity>

                            <TouchableOpacity activeOpacity={1} onPress={() => { onUpdateClick() }}
                                style={{ paddingHorizontal: 12, borderRadius: 10, backgroundColor: colors.DotActive, paddingVertical: 4, marginLeft: 10 }}>

                                <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', color: colors.white, }}>{"Update LIR"}</Text>

                            </TouchableOpacity>

                        </View>
                    }


                </View>
            }

            <View style={{ flex: 1, marginTop: 5, paddingHorizontal: 7, marginBottom: 10 }}>

                {
                    state.FlightDetail?.LowerDeckInfo.Compartments[SelectedCPTIndex.current]?.Locations.map((item, index) => {
                        return (
                            <TouchableOpacity key={item.LocationNo} activeOpacity={1} onPress={() => {
                                if (state.Edit_LIR) {
                                    return;
                                }
                                DirectLoading.current = false;
                                if ((item.Remarks.length == 1 ? check_true(item.NoFitConfirm) : check_true(item.IsLoaded)) || (item.CompartmentNo == "5" && check_false(item.IsLoaded)) || (state.FlightDetail?.AircraftModel == "Narrow Body" && item.Remarks.length > 1)) {
                                    Select(item)
                                }
                            }}
                                style={{
                                    width: '100%', height: 60, marginTop: 10, paddingHorizontal: 10, paddingLeft: 8, paddingRight: 5, alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row', borderWidth: 1.5, borderColor: Selected == item.LocationNo ? colors.red : OldValue(item) ? colors.FinalReadback : colors.InputBorder, borderRadius: 8,
                                    backgroundColor: Bg_color(state, "", item),
                                }}>

                                <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between' }}>

                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                        <View style={{ height: 38, width: 38, borderWidth: 1.5, borderColor: colors.InputBorder, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.grayopacity3 }}>

                                            <Text style={{ fontSize: FontSize.Size15, fontWeight: '600', color: colors.black }}>{item.LocationNo}</Text>

                                        </View>

                                        <TouchableOpacity activeOpacity={1} disabled={item.Remarks == "N" || item.Remarks == "NO FIT" ? true : false} onPress={() => { ShowRemarks(item) }} style={{ height: 40, justifyContent: 'center', }}>

                                            {
                                                item.Remarks == "N" || item.Remarks == "NO FIT" ?
                                                    <Text style={{ marginLeft: 6, fontSize: FontSize.Size19, alignSelf: 'center', fontWeight: '600', color: colors.black }}>{item.Remarks}</Text>
                                                    :
                                                    state.FlightDetail.AircraftModel == "Wide Body" ?
                                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                            {item?.SpecialTags?.length > 0 &&
                                                                <Text style={{ marginLeft: 6, fontSize: FontSize.Size17, alignSelf: 'center', fontWeight: '600', color: "#FF6600" }}>#</Text>
                                                            }
                                                            <Text style={{ marginLeft: item?.SpecialTags?.length > 0 ? 0 : 6, fontSize: FontSize.Size17, alignSelf: 'center', fontWeight: '600', color: colors.black }}>{SplitRemarks(item.Remarks)}</Text>
                                                        </View>
                                                        :
                                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                            {item?.SpecialTags?.length > 0 &&
                                                                <Text style={{ marginLeft: 6, fontSize: FontSize.Size17, alignSelf: 'center', fontWeight: '600', color: "#FF6600" }}>#</Text>
                                                            }
                                                            <Text style={{ marginLeft: item?.SpecialTags?.length > 0 ? 0 : 6, fontSize: FontSize.Size17, alignSelf: 'center', fontWeight: '600', color: colors.black }}>{RemoveExtra(item.Remarks)}</Text>
                                                        </View>
                                            }

                                        </TouchableOpacity>

                                    </View>

                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                        {(state.FlightDetail.AircraftModel == "Narrow Body" || item.CompartmentNo == 5) && state.FlightDetail.Signature.length < 5 &&
                                            <OperationClose item={item} onPress={() => { Operation_Close(item) }} />
                                        }

                                        {
                                            check_true(state.FlightDetail.BrsValidation) && check_true(item.IsLoaded) &&
                                            <BaggageImage onPress={() => { Get_BRSBagTagList(item) }} />
                                        }

                                        {
                                            OldValue(item) &&
                                            <TouchableOpacity onPress={() => { ShowInfoAlert(item) }} activeOpacity={1} style={{}}>
                                                <Entypo name='info-with-circle' size={FontSize.Size20} color={colors.black} style={{ marginHorizontal: 10, marginVertical: 10, }} />
                                            </TouchableOpacity>
                                        }

                                        {
                                            check_true(state.FlightDetail.ImageIcon) &&
                                            (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" && check_false(item.BOverride) &&
                                            <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(item) }} style={{}}>
                                                <Entypo name='camera' style={{ marginHorizontal: 10, marginVertical: 10, fontSize: FontSize.Size20, color: colors.BackArrow, marginLeft: 10 }} />
                                            </TouchableOpacity>

                                        }

                                        {check_true(state.FlightDetail.LockIcon) ?
                                            check_true(item.IsBroken) ?
                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 22, width: 22, tintColor: colors.BackArrow, marginHorizontal: 0, marginVertical: 0, }} />
                                                :
                                                check_true(item.IsLocked) &&
                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 5, marginVertical: 0 }} />
                                            :
                                            null
                                        }

                                        {/* {(state.FlightDetail.AircraftModel == "Narrow Body" || item.CompartmentNo == 5) && (item.Remarks.toUpperCase() !== "N" || item.Remarks.toUpperCase() !== "X") && state.FlightDetail.Signature.length < 5 && !state.Edit_LIR && */}
                                        {(state.FlightDetail.AircraftModel == "Narrow Body" || item.CompartmentNo == 5) && !["N", "X"].includes(item.Remarks.toUpperCase()) && state.FlightDetail.Signature.length < 5 && !state.Edit_LIR &&
                                            <TouchableOpacity
                                                activeOpacity={1}
                                                onPress={() => {
                                                    props.dispatch(Action.SetLocation_details(item));
                                                    Navigation.navigate("Mobile_BulkLoding");

                                                }}
                                                style={{ padding: 10, zIndex: 1, }}>

                                                <Image source={images.Mobile_Scan} style={{ height: 22, width: 22, tintColor: colors.BackArrow, }} />

                                            </TouchableOpacity>
                                        }

                                        {
                                            !state.Edit_LIR ?
                                                check_true(item.IsLoaded) ?
                                                    state.FlightDetail.Signature.length > 10 ? null :
                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                            setSelected_OBJ(item);
                                                            setShowAlertPopup(true)
                                                        }} style={{ padding: 10, zIndex: 1 }}>
                                                            <Image source={images.Offload} style={{ height: 20, width: 20, tintColor: colors.BackArrow, }} />
                                                        </TouchableOpacity>
                                                    :
                                                    !state.Edit_LIR && item.Remarks.length > 3 && (Rolls[state.RoleName] != "Assistant" || Rolls[state.RoleName] == "Assistant" && check_false(state.FlightDetail.IsAssistantScanMandatory)) &&
                                                    <TouchableOpacity activeOpacity={1} onPress={() => {
                                                        ShowOCRIcon.current = false;
                                                        DirectLoading.current = true;
                                                        setSelected_OBJ(item);
                                                        Select(item);
                                                    }} style={{ padding: 10, zIndex: 1 }}>
                                                        <Image source={images.Loading} style={{ height: 20, width: 20, tintColor: colors.BackArrow, }} />
                                                    </TouchableOpacity>

                                                :
                                                null
                                        }

                                        {
                                            (item.Remarks.toUpperCase() === "N" || item.Remarks.toUpperCase() === "X") && state.FlightDetail.Signature.length < 5 ?
                                                check_false(item.NoFitConfirm) ?
                                                    <TouchableOpacity onPress={() => { ShowConfirmationAlert(true, item) }} activeOpacity={1} style={{ padding: 9, }}>
                                                        <AntDesign name='checkcircle' size={FontSize.Size19} color={colors.black} />
                                                    </TouchableOpacity>
                                                    :
                                                    <TouchableOpacity onPress={() => { ShowConfirmationAlert(false, item) }} activeOpacity={1} style={{ padding: 9, }}>
                                                        <AntDesign name='closecircle' size={FontSize.Size19} color={colors.black} />
                                                    </TouchableOpacity>
                                                : null
                                        }

                                        {state.Edit_LIR &&
                                            (item.Remarks.length > 0) &&
                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                setSelected_OBJ(item);
                                                setSelectedPallet(item.LocationNo);
                                                setShowSettings(true)
                                            }} style={{ padding: 9, }}>
                                                <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, }} />
                                            </TouchableOpacity>
                                        }

                                    </View>

                                </View>

                            </TouchableOpacity>
                        )
                    })
                }

            </View>

        </View>
    )
})

export default connect()(Index);
