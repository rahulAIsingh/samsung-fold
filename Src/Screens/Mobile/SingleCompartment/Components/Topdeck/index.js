import {
    Text, TouchableOpacity,
    View, Dimensions, Image, FlatList
} from 'react-native'
import React, { useEffect, useState } from 'react'
import images from '../../../../../Utility/Images';
import FontSize from '../../../../../Utility/FontSize';
import * as colors from '../../../../../Utility/Colors'

import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';

import { connect, useSelector } from 'react-redux';

import Camera_Icon_ToolTip_Mobile from '../../../../Component/Camera_Icon_ToolTip_Mobile';
import { Rolls } from '../../../../../Utility/Rollids';
import { Bg_color } from '../../../../../Utility/Bg_color';
import OperationClose from '../../../../Component/OperationClose';


const Index = React.memo((props) => {
    const state = useSelector(state => state);

    const { ShowConfirmationAlert, ClickOn_CameraIcon, Select, Selected, setSelected_OBJ,
        setShowAlertPopup, ShowInfoAlert, ShowRemarks, setShowAlertPopup2, setSelectedPallet,
        setShowSettings, SelectedOCRLocation, ShowOCRIcon, DirectLoading, Get_BRSBagTagList, Operation_Close } = props;

    const [screenWidth, setscreenWidth] = useState(0);

    useEffect(() => {
        setscreenWidth(Dimensions.get('window').width);
    }, []);

    useEffect(() => {

        if (state.FlightDetail?.AircraftModel != "Freighter") {
            let find = state.FlightDetail?.TopDeckInfo.Compartments[0].Locations.find((item) => item.LocationNo == SelectedOCRLocation);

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
            <FlatList
                style={{ alignSelf: 'center' }}
                data={state.TopDeck_Info?.Compartments[0]?.Locations}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                scrollEnabled={false}
                renderItem={({ item, index }) => {
                    let items = item;
                    return (
                        <View style={{ width: screenWidth - 15, justifyContent: 'center', marginBottom: index == state.TopDeck_Info?.Compartments[0]?.Locations.length - 1 ? 10 : 0 }}>

                            {
                                items.rowarray == undefined && items.top == undefined && items.bottom == undefined &&

                                <TouchableOpacity key={items.LocationNo} activeOpacity={1}
                                    onPress={() => {
                                        if (state.Edit_LIR) {
                                            return;
                                        }
                                        DirectLoading.current = false;
                                        if ((items.Remarks.length == 1 ? check_true(items.NoFitConfirm) : check_true(items.IsLoaded)) || (items.CompartmentNo == "5" && check_false(items.IsLoaded))) {
                                            Select(items)
                                        }

                                    }}
                                    style={{ width: '100%', height: 60, marginTop: 10, paddingHorizontal: 10, paddingLeft: 3, paddingRight: 5, alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row', borderWidth: 1.5, borderColor: Selected == items.LocationNo ? colors.red : OldValue(items) ? colors.FinalReadback : colors.InputBorder, borderRadius: 8, backgroundColor: Bg_color(state, "", items), }}>

                                    <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between' }}>

                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                            <View style={{ height: 38, width: 45, borderWidth: 1.5, borderColor: colors.InputBorder, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.grayopacity3 }}>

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
                                                                <Text style={{
                                                                    marginLeft: item?.SpecialTags?.length > 0 ? 0 : 6, fontSize: FontSize.Size17, alignSelf: 'center', fontWeight: '600', color: colors.black
                                                                }}>{RemoveExtra(item.Remarks)}</Text>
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
                            }

                            {
                                items.rowarray != undefined && items.top == undefined && items.bottom == undefined &&
                                <View style={{}}>
                                    {
                                        items.rowarray.map((item) => {
                                            return (

                                                <TouchableOpacity key={item.LocationNo} activeOpacity={1} onPress={() => { Select(item) }} style={{ width: '100%', height: 60, marginTop: 10, paddingHorizontal: 10, paddingLeft: 10, paddingRight: 5, alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row', borderWidth: 1.5, borderColor: Selected == item.LocationNo ? colors.red : OldValue(item) ? colors.FinalReadback : colors.InputBorder, borderRadius: 8, backgroundColor: Selected == item.LocationNo ? colors.SelectedHighlight : check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Locking_SeatBG, }}>

                                                    <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between' }}>

                                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                                            <View style={{ height: 38, width: 38, borderWidth: 1.5, borderColor: colors.InputBorder, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.LockingInstructionsLRBG }}>

                                                                <Text style={{ fontSize: FontSize.Size15, fontWeight: '600', color: colors.black }}>{item.LocationNo}</Text>

                                                            </View>

                                                            <TouchableOpacity activeOpacity={1} disabled={item.Remarks == "NO FIT" ? true : false} onPress={() => { ShowRemarks(item) }} style={{ height: 40, justifyContent: 'center', }}>

                                                                {
                                                                    item.Remarks == "NO FIT" ?
                                                                        <Text style={{ marginLeft: 6, fontSize: FontSize.Size19, alignSelf: 'center', fontWeight: '600', color: colors.black }}>{item.Remarks}</Text>
                                                                        :
                                                                        <Text style={{ marginLeft: 6, fontSize: FontSize.Size17, alignSelf: 'center', fontWeight: '600', color: colors.black }}>{RemoveExtra(item.Remarks)}</Text>
                                                                }

                                                            </TouchableOpacity>

                                                        </View>

                                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                                            {
                                                                OldValue(item) &&
                                                                <TouchableOpacity onPress={() => { ShowInfoAlert(item) }} activeOpacity={1} style={{}}>
                                                                    <Entypo name='info-with-circle' size={FontSize.Size20} color={colors.black} style={{ marginHorizontal: 10, marginVertical: 10, }} />
                                                                </TouchableOpacity>
                                                            }

                                                            {
                                                                (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" &&

                                                                <Camera_Icon_ToolTip_Mobile item={item} onPress={() => { ClickOn_CameraIcon(item) }} />
                                                            }

                                                            {
                                                                check_true(item.IsBroken) ?
                                                                    <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 22, width: 22, tintColor: colors.BackArrow, marginHorizontal: 0, marginVertical: 0, }} />
                                                                    :
                                                                    check_true(item.IsLocked) &&
                                                                    <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 5, marginVertical: 0 }} />
                                                            }

                                                            {
                                                                Rolls[state.RoleName] == "Assistant" ? null : check_true(item.IsLoaded) ?
                                                                    state.FlightDetail.Signature.length > 10 ? null :
                                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                            setSelected_OBJ(item);
                                                                            setShowAlertPopup(true)
                                                                        }} style={{}}>
                                                                            <Image source={images.Offload} style={{ height: 20, width: 20, tintColor: colors.BackArrow, marginHorizontal: 10, marginVertical: 10 }} />
                                                                        </TouchableOpacity>
                                                                    :
                                                                    item.Remarks.length > 6 ?
                                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                            Select(item);
                                                                            setSelected_OBJ(item);
                                                                            setShowAlertPopup2(true)
                                                                        }} style={{}}>
                                                                            <Image source={images.Loading} style={{ height: 20, width: 20, tintColor: colors.BackArrow, marginHorizontal: 10, marginVertical: 10 }} />
                                                                        </TouchableOpacity>
                                                                        :
                                                                        null
                                                            }

                                                            {
                                                                item.Remarks.length < 7 && state.FlightDetail.Signature.length < 5 ?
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

                                                        </View>

                                                    </View>

                                                </TouchableOpacity>
                                            )
                                        })
                                    }
                                </View>

                            }

                            {
                                items.rowarray != undefined && items.top == undefined && items.bottom != undefined &&
                                <View style={{}}>

                                    <TouchableOpacity key={items.bottom.LocationNo} activeOpacity={1} onPress={() => { Select(items.bottom) }} style={{ width: '100%', height: 60, marginTop: 10, paddingHorizontal: 10, paddingLeft: 10, paddingRight: 5, alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row', borderWidth: 1.5, borderColor: Selected == items.bottom.LocationNo ? colors.red : OldValue(items.bottom) ? colors.FinalReadback : colors.InputBorder, borderRadius: 8, backgroundColor: Selected == items.bottom.LocationNo ? colors.SelectedHighlight : check_false(items.bottom.IsLoaded) ? check_true(items.bottom.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Locking_SeatBG, }}>

                                        <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between' }}>

                                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                                <View style={{ height: 38, width: 38, borderWidth: 1.5, borderColor: colors.InputBorder, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.LockingInstructionsLRBG }}>

                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '600', color: colors.black }}>{items.bottom.LocationNo}</Text>

                                                </View>

                                                <TouchableOpacity activeOpacity={1} disabled={items.bottom.Remarks == "NO FIT" ? true : false} onPress={() => { ShowRemarks(items.bottom) }} style={{ height: 40, justifyContent: 'center', }}>

                                                    {
                                                        items.bottom.Remarks == "NO FIT" ?
                                                            <Text style={{ marginLeft: 6, fontSize: FontSize.Size19, alignSelf: 'center', fontWeight: '600', color: colors.black }}>{items.bottom.Remarks}</Text>
                                                            :
                                                            <Text style={{ marginLeft: 6, fontSize: FontSize.Size17, alignSelf: 'center', fontWeight: '600', color: colors.black }}>{RemoveExtra(items.bottom.Remarks)}</Text>
                                                    }

                                                </TouchableOpacity>

                                            </View>

                                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                                {
                                                    OldValue(items.bottom) &&
                                                    <TouchableOpacity onPress={() => { ShowInfoAlert(items.bottom) }} activeOpacity={1} style={{}}>
                                                        <Entypo name='info-with-circle' size={FontSize.Size20} color={colors.black} style={{ marginHorizontal: 10, marginVertical: 10, }} />
                                                    </TouchableOpacity>
                                                }

                                                {
                                                    items.bottom.LocationImage != "0" &&
                                                    <Camera_Icon_ToolTip_Mobile item={items.bottom} onPress={() => { ClickOn_CameraIcon(items.bottom) }} />
                                                }

                                                {
                                                    check_true(items.bottom.IsBroken) ?
                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 22, width: 22, tintColor: colors.BackArrow, marginHorizontal: 0, marginVertical: 0, }} />
                                                        :
                                                        check_true(items.bottom.IsLocked) &&
                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 5, marginVertical: 0 }} />
                                                }

                                                {
                                                    Rolls[state.RoleName] == "Assistant" ? null : check_true(items.bottom.IsLoaded) ?
                                                        state.FlightDetail.Signature.length > 10 ? null :
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                setSelected_OBJ(items.bottom);
                                                                setShowAlertPopup(true)
                                                            }} style={{}}>
                                                                <Image source={images.Offload} style={{ height: 20, width: 20, tintColor: colors.BackArrow, marginHorizontal: 10, marginVertical: 10 }} />
                                                            </TouchableOpacity>
                                                        :
                                                        items.bottom.Remarks.length > 6 ?
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                Select(items.bottom);
                                                                setSelected_OBJ(items.bottom);
                                                                setShowAlertPopup2(true)
                                                            }} style={{}}>
                                                                <Image source={images.Loading} style={{ height: 20, width: 20, tintColor: colors.BackArrow, marginHorizontal: 10, marginVertical: 10 }} />
                                                            </TouchableOpacity>
                                                            :
                                                            null
                                                }

                                                {
                                                    items.bottom.Remarks.length < 7 && state.FlightDetail.Signature.length < 5 ?
                                                        check_false(items.bottom.NoFitConfirm) ?
                                                            <TouchableOpacity onPress={() => { ShowConfirmationAlert(true, items.bottom) }} activeOpacity={1} style={{ padding: 9, }}>
                                                                <AntDesign name='checkcircle' size={FontSize.Size19} color={colors.black} />
                                                            </TouchableOpacity>
                                                            :
                                                            <TouchableOpacity onPress={() => { ShowConfirmationAlert(false, items.bottom) }} activeOpacity={1} style={{ padding: 9, }}>
                                                                <AntDesign name='closecircle' size={FontSize.Size19} color={colors.black} />
                                                            </TouchableOpacity>
                                                        : null
                                                }

                                            </View>

                                        </View>

                                    </TouchableOpacity>

                                    <View style={{}}>
                                        {
                                            items.rowarray.map((item) => {
                                                return (
                                                    <TouchableOpacity key={item.LocationNo} activeOpacity={1} onPress={() => { Select(item) }} style={{ width: '100%', height: 60, marginTop: 10, paddingHorizontal: 10, paddingLeft: 10, paddingRight: 5, alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row', borderWidth: 1.5, borderColor: Selected == item.LocationNo ? colors.red : OldValue(item) ? colors.FinalReadback : colors.InputBorder, borderRadius: 8, backgroundColor: Selected == item.LocationNo ? colors.SelectedHighlight : check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Locking_SeatBG, }}>

                                                        <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between' }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                                                <View style={{ height: 38, width: 38, borderWidth: 1.5, borderColor: colors.InputBorder, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.LockingInstructionsLRBG }}>

                                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '600', color: colors.black }}>{item.LocationNo}</Text>

                                                                </View>

                                                                <TouchableOpacity activeOpacity={1} disabled={item.Remarks == "NO FIT" ? true : false} onPress={() => { ShowRemarks(item) }} style={{ height: 40, justifyContent: 'center', }}>

                                                                    {
                                                                        item.Remarks == "NO FIT" ?
                                                                            <Text style={{ marginLeft: 6, fontSize: FontSize.Size19, alignSelf: 'center', fontWeight: '600', color: colors.black }}>{item.Remarks}</Text>
                                                                            :
                                                                            <Text style={{ marginLeft: 6, fontSize: FontSize.Size17, alignSelf: 'center', fontWeight: '600', color: colors.black }}>{RemoveExtra(item.Remarks)}</Text>
                                                                    }

                                                                </TouchableOpacity>

                                                            </View>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                                                {
                                                                    OldValue(item) &&
                                                                    <TouchableOpacity onPress={() => { ShowInfoAlert(item) }} activeOpacity={1} style={{}}>
                                                                        <Entypo name='info-with-circle' size={FontSize.Size20} color={colors.black} style={{ marginHorizontal: 10, marginVertical: 10, }} />
                                                                    </TouchableOpacity>
                                                                }

                                                                {
                                                                    (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" &&

                                                                    <Camera_Icon_ToolTip_Mobile item={item} onPress={() => { ClickOn_CameraIcon(item) }} />
                                                                }

                                                                {
                                                                    check_true(item.IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 22, width: 22, tintColor: colors.BackArrow, marginHorizontal: 0, marginVertical: 0, }} />
                                                                        :
                                                                        check_true(item.IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 5, marginVertical: 0 }} />
                                                                }

                                                                {
                                                                    Rolls[state.RoleName] == "Assistant" ? null : check_true(item.IsLoaded) ?
                                                                        state.FlightDetail.Signature.length > 10 ? null :
                                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                                setSelected_OBJ(item);
                                                                                setShowAlertPopup(true)
                                                                            }} style={{}}>
                                                                                <Image source={images.Offload} style={{ height: 20, width: 20, tintColor: colors.BackArrow, marginHorizontal: 10, marginVertical: 10 }} />
                                                                            </TouchableOpacity>
                                                                        :
                                                                        item.Remarks.length > 6 ?
                                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                                Select(item);
                                                                                setSelected_OBJ(item);
                                                                                setShowAlertPopup2(true)
                                                                            }} style={{}}>
                                                                                <Image source={images.Loading} style={{ height: 20, width: 20, tintColor: colors.BackArrow, marginHorizontal: 10, marginVertical: 10 }} />
                                                                            </TouchableOpacity>
                                                                            :
                                                                            null
                                                                }

                                                                {
                                                                    item.Remarks.length < 7 && state.FlightDetail.Signature.length < 5 ?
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

                                                            </View>

                                                        </View>

                                                    </TouchableOpacity>
                                                )
                                            })
                                        }
                                    </View>

                                </View>
                            }

                            {
                                items.rowarray != undefined && items.top != undefined && items.bottom == undefined &&
                                <View style={{}}>

                                    <View style={{}}>
                                        {
                                            items.rowarray.map((item) => {
                                                return (
                                                    <TouchableOpacity key={item.LocationNo} activeOpacity={1} onPress={() => { Select(item) }} style={{ width: '100%', height: 60, marginTop: 10, paddingHorizontal: 10, paddingLeft: 10, paddingRight: 5, alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row', borderWidth: 1.5, borderColor: Selected == item.LocationNo ? colors.red : OldValue(item) ? colors.FinalReadback : colors.InputBorder, borderRadius: 8, backgroundColor: Selected == item.LocationNo ? colors.SelectedHighlight : check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Locking_SeatBG, }}>

                                                        <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between' }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                                                <View style={{ height: 38, width: 38, borderWidth: 1.5, borderColor: colors.InputBorder, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.LockingInstructionsLRBG }}>

                                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '600', color: colors.black }}>{item.LocationNo}</Text>

                                                                </View>

                                                                <TouchableOpacity activeOpacity={1} disabled={item.Remarks == "NO FIT" ? true : false} onPress={() => { ShowRemarks(item) }} style={{ height: 40, justifyContent: 'center', }}>

                                                                    {
                                                                        item.Remarks == "NO FIT" ?
                                                                            <Text style={{ marginLeft: 6, fontSize: FontSize.Size19, alignSelf: 'center', fontWeight: '600', color: colors.black }}>{item.Remarks}</Text>
                                                                            :
                                                                            <Text style={{ marginLeft: 6, fontSize: FontSize.Size17, alignSelf: 'center', fontWeight: '600', color: colors.black }}>{RemoveExtra(item.Remarks)}</Text>
                                                                    }

                                                                </TouchableOpacity>

                                                            </View>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                                                {
                                                                    OldValue(item) &&
                                                                    <TouchableOpacity onPress={() => { ShowInfoAlert(item) }} activeOpacity={1} style={{}}>
                                                                        <Entypo name='info-with-circle' size={FontSize.Size20} color={colors.black} style={{ marginHorizontal: 10, marginVertical: 10, }} />
                                                                    </TouchableOpacity>
                                                                }

                                                                {
                                                                    (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" &&

                                                                    <Camera_Icon_ToolTip_Mobile item={item} onPress={() => { ClickOn_CameraIcon(item) }} />
                                                                }

                                                                {
                                                                    check_true(item.IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 22, width: 22, tintColor: colors.BackArrow, marginHorizontal: 0, marginVertical: 0, }} />
                                                                        :
                                                                        check_true(item.IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 5, marginVertical: 0 }} />
                                                                }

                                                                {
                                                                    Rolls[state.RoleName] == "Assistant" ? null : check_true(item.IsLoaded) ?
                                                                        state.FlightDetail.Signature.length > 10 ? null :
                                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                                setSelected_OBJ(item);
                                                                                setShowAlertPopup(true)
                                                                            }} style={{}}>
                                                                                <Image source={images.Offload} style={{ height: 20, width: 20, tintColor: colors.BackArrow, marginHorizontal: 10, marginVertical: 10 }} />
                                                                            </TouchableOpacity>
                                                                        :
                                                                        item.Remarks.length > 6 ?
                                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                                Select(item);
                                                                                setSelected_OBJ(item);
                                                                                setShowAlertPopup2(true)
                                                                            }} style={{}}>
                                                                                <Image source={images.Loading} style={{ height: 20, width: 20, tintColor: colors.BackArrow, marginHorizontal: 10, marginVertical: 10 }} />
                                                                            </TouchableOpacity>
                                                                            :
                                                                            null
                                                                }

                                                                {
                                                                    item.Remarks.length < 7 && state.FlightDetail.Signature.length < 5 ?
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

                                                            </View>

                                                        </View>

                                                    </TouchableOpacity>
                                                )
                                            })
                                        }
                                    </View>

                                    <TouchableOpacity key={items.top.LocationNo} activeOpacity={1} onPress={() => { Select(items.top) }} style={{ width: '100%', height: 60, marginTop: 10, paddingHorizontal: 10, paddingLeft: 10, paddingRight: 5, alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row', borderWidth: 1.5, borderColor: Selected == items.top.LocationNo ? colors.red : OldValue(items.top) ? colors.FinalReadback : colors.InputBorder, borderRadius: 8, backgroundColor: Selected == items.top.LocationNo ? colors.SelectedHighlight : check_false(items.top.IsLoaded) ? check_true(items.top.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Locking_SeatBG, }}>

                                        <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between' }}>

                                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                                <View style={{ height: 38, width: 38, borderWidth: 1.5, borderColor: colors.InputBorder, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.LockingInstructionsLRBG }}>

                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '600', color: colors.black }}>{items.top.LocationNo}</Text>

                                                </View>

                                                <TouchableOpacity activeOpacity={1} disabled={items.top.Remarks == "NO FIT" ? true : false} onPress={() => { ShowRemarks(items.top) }} style={{ height: 40, justifyContent: 'center', }}>

                                                    {
                                                        items.top.Remarks == "NO FIT" ?
                                                            <Text style={{ marginLeft: 6, fontSize: FontSize.Size19, alignSelf: 'center', fontWeight: '600', color: colors.black }}>{items.top.Remarks}</Text>
                                                            :
                                                            <Text style={{ marginLeft: 6, fontSize: FontSize.Size17, alignSelf: 'center', fontWeight: '600', color: colors.black }}>{RemoveExtra(items.top.Remarks)}</Text>
                                                    }

                                                </TouchableOpacity>

                                            </View>

                                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                                {
                                                    OldValue(items.top) &&
                                                    <TouchableOpacity onPress={() => { ShowInfoAlert(items.top) }} activeOpacity={1} style={{}}>
                                                        <Entypo name='info-with-circle' size={FontSize.Size20} color={colors.black} style={{ marginHorizontal: 10, marginVertical: 10, }} />
                                                    </TouchableOpacity>
                                                }

                                                {
                                                    items.top.LocationImage != "0" &&
                                                    <Camera_Icon_ToolTip_Mobile item={items.top} onPress={() => { ClickOn_CameraIcon(items.top) }} />
                                                }

                                                {
                                                    check_true(items.top.IsBroken) ?
                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 22, width: 22, tintColor: colors.BackArrow, marginHorizontal: 0, marginVertical: 0, }} />
                                                        :
                                                        check_true(items.top.IsLocked) &&
                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 5, marginVertical: 0 }} />
                                                }

                                                {
                                                    Rolls[state.RoleName] == "Assistant" ? null : check_true(items.top.IsLoaded) ?
                                                        state.FlightDetail.Signature.length > 10 ? null :
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                setSelected_OBJ(items.top);
                                                                setShowAlertPopup(true)
                                                            }} style={{}}>
                                                                <Image source={images.Offload} style={{ height: 20, width: 20, tintColor: colors.BackArrow, marginHorizontal: 10, marginVertical: 10 }} />
                                                            </TouchableOpacity>
                                                        :
                                                        items.top.Remarks.length > 6 ?
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                Select(items.top);
                                                                setSelected_OBJ(items.top);
                                                                setShowAlertPopup2(true)
                                                            }} style={{}}>
                                                                <Image source={images.Loading} style={{ height: 20, width: 20, tintColor: colors.BackArrow, marginHorizontal: 10, marginVertical: 10 }} />
                                                            </TouchableOpacity>
                                                            :
                                                            null
                                                }

                                                {
                                                    items.top.Remarks.length < 7 && state.FlightDetail.Signature.length < 5 ?
                                                        check_false(items.top.NoFitConfirm) ?
                                                            <TouchableOpacity onPress={() => { ShowConfirmationAlert(true, items.top) }} activeOpacity={1} style={{ padding: 9, }}>
                                                                <AntDesign name='checkcircle' size={FontSize.Size19} color={colors.black} />
                                                            </TouchableOpacity>
                                                            :
                                                            <TouchableOpacity onPress={() => { ShowConfirmationAlert(false, items.top) }} activeOpacity={1} style={{ padding: 9, }}>
                                                                <AntDesign name='closecircle' size={FontSize.Size19} color={colors.black} />
                                                            </TouchableOpacity>
                                                        : null
                                                }

                                            </View>

                                        </View>

                                    </TouchableOpacity>

                                </View>
                            }

                        </View>
                    )

                }

                }
            />
        </View>
    )
})

export default connect()(Index);
