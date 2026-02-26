import { Text, TouchableOpacity, View, Image } from 'react-native';
import images from '../../../../Utility/Images';
import FontSize from '../../../../Utility/FontSize';
import * as colors from '../../../../Utility/Colors'

import AsyncStorage from '@react-native-async-storage/async-storage';

import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';

import * as Action from '../../../../Utility/Redux/actions';

import { connect, useSelector } from 'react-redux';

import { Bg_color } from '../../../../Utility/Bg_color';
import { Rolls } from '../../../../Utility/Rollids';
import React from 'react';
import BlinkBox from '../../../Component/BlinkBox';

const Index = React.memo((props) => {
    const state = useSelector(state => state);

    const blinkingCompartments = useSelector(
        (state) => state.blinkingCompartments
    ); // ✅ directly from your reducer

    const { navigation, PreviewData, onPress, onLongPress } = props

    // Get container data from Compartment 5
    const Get_CPT5_Data = () => {
        if (PreviewData != undefined) {
            return PreviewData[4];
        }
        else {
            return state.SelectedFlight[4];
        }
    }

    // Get container data from Compartment 4
    const Get_CPT4_Data = () => {
        if (PreviewData != undefined) {
            return PreviewData[3];
        }
        else {
            return state.SelectedFlight[3];
        }
    }

    // Get container data from Compartment 3
    const Get_CPT3_Data = () => {
        if (PreviewData != undefined) {
            return PreviewData[2];
        }
        else {
            return state.SelectedFlight[2];
        }
    }

    // Get container data from Compartment 2
    const Get_CPT2_Data = () => {
        if (PreviewData != undefined) {
            return PreviewData[1];
        }
        else {
            return state.SelectedFlight[1];
        }
    }

    // Get container data from Compartment 1
    const Get_CPT1_Data = () => {
        if (PreviewData != undefined) {
            return PreviewData[0];
        }
        else {
            return state.SelectedFlight[0];
        }
    }

    // Check empty rowarray
    const GetEmpty_RowArray = (value) => {

        let filter = value.Locations.filter((item) => item.RowArray.length == 0);

        return filter.length;

    }

    // Get pallate data from Compartment 1
    const Get_CPT1_Pallete = (value) => {
        let filter = ""
        if (PreviewData != undefined) {
            filter = PreviewData[0].Pallets.find((item) => item.LocationNo == value);
        }
        else {
            filter = state.SelectedFlight[0].Pallets.find((item) => item.LocationNo == value);
        }

        return filter;

    }

    // Get pallate data from Compartment 2
    const Get_CPT2_Pallete = (value) => {
        let filter = ""
        if (PreviewData != undefined) {
            filter = PreviewData[1].Pallets.find((item) => item.LocationNo == value);
        }
        else {
            filter = state.SelectedFlight[1].Pallets.find((item) => item.LocationNo == value);
        }

        return filter;
    }

    // Get pallate data from Compartment 3
    const Get_CPT3_Pallete = (value) => {
        let filter = ""
        if (PreviewData != undefined) {
            filter = PreviewData[2].Pallets.find((item) => item.LocationNo == value);
        }
        else {
            filter = state.SelectedFlight[2].Pallets.find((item) => item.LocationNo == value);
        }

        return filter;
    }

    // Get pallate data from Compartment 4
    const Get_CPT4_Pallete = (value) => {
        let filter = ""
        if (PreviewData != undefined) {
            filter = PreviewData[3].Pallets.find((item) => item.LocationNo == value);
        }
        else {
            filter = state.SelectedFlight[3].Pallets.find((item) => item.LocationNo == value);
        }

        return filter;
    }

    // Validation for true
    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    const check_false = (Value) => {
        return String(Value).toLowerCase() === "false";
    }

    // Navigation
    const Navigate_To_Single_Compartment = async () => {

        let RoleName = await AsyncStorage.getItem("RoleName")

        if (Rolls[RoleName] != "Controller") {
            navigation.push("SingleCompartment")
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


    return (

        <View style={{ width: "100%", marginTop: 5, height: '50%', flexDirection: 'row', alignItems: 'center' }}>

            <TouchableOpacity
                activeOpacity={1} onPress={() => {
                    props.dispatch(Action.SetSelectedCompartment(4));
                    Navigate_To_Single_Compartment()
                }}
                style={{ width: '11%', height: '100%', marginLeft: '1%', alignItems: 'center', }}>

                <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>CPT {Get_CPT5_Data().CompartmentNo}</Text>

                </View>

                <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center', }}>

                    {
                        check_true(Get_CPT5_Data().IsShowDoor) && Get_CPT5_Data().VAlign == "T" &&

                        <View style={{ height: '100%', width: Get_CPT5_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT5_Data().LeftMargin + "%" }}>

                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                            <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                        </View>

                    }

                </View>

                <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT5_Data().IsShowDoor) && Get_CPT5_Data().PositionOfDoor == "Top" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                    {
                        Get_CPT5_Data().Locations.map((item, index) => {
                            return (
                                <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT5_Data().NoOfColumns + "%" }}>

                                    {

                                        item.RowArray == undefined ?
                                            <BlinkBox item={item}
                                                onLongPress={() => onLongPress(item)}
                                                Navigate_To_Single_Compartment={() => {
                                                    props.dispatch(Action.SetSelectedCompartment(4));
                                                    Navigate_To_Single_Compartment()
                                                }}
                                                blinking={false} onPress={() => onPress(item)}>

                                                <View key={item.LocationNo} style={{
                                                    height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder,
                                                    backgroundColor: Bg_color(state, "", item),
                                                }} >

                                                    <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                    <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                        <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                            {check_true(state.FlightDetail.LockIcon) ?
                                                                check_true(item.IsBroken) ?
                                                                    <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                    :
                                                                    check_true(item.IsLocked) &&
                                                                    <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                :
                                                                null
                                                            }

                                                            {check_true(state.FlightDetail.ImageIcon) &&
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
                                                    <BlinkBox item={item}
                                                        key={item.LocationNo}
                                                        onLongPress={() => onLongPress(item)}
                                                        Navigate_To_Single_Compartment={() => {
                                                            props.dispatch(Action.SetSelectedCompartment(4));
                                                            Navigate_To_Single_Compartment()
                                                        }}
                                                        blinking={false} onPress={() => onPress(item)} style={{ height: '50%', width: '100%', }}>

                                                        <View key={item.LocationNo} style={{
                                                            height: '100%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder,
                                                            backgroundColor: Bg_color(state, "", item),
                                                        }}>

                                                            {
                                                                index == 0 &&
                                                                <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                            }

                                                            <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                                <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                    {check_true(state.FlightDetail.LockIcon) ?
                                                                        check_true(item.IsBroken) ?
                                                                            <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                            :
                                                                            check_true(item.IsLocked) &&
                                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                        :
                                                                        null
                                                                    }

                                                                    {check_true(state.FlightDetail.ImageIcon) &&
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

                                                            {
                                                                index == 1 &&
                                                                <Text style={{ marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                            }

                                                        </View>

                                                    </BlinkBox>
                                                )
                                            })
                                    }

                                </View>
                            )
                        })
                    }

                </View>

                <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                    {
                        check_true(Get_CPT5_Data().IsShowDoor) && Get_CPT5_Data().VAlign == "B" &&

                        <View style={{ height: '100%', width: Get_CPT5_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT5_Data().LeftMargin + "%" }}>

                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                            <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                        </View>

                    }

                </View>

            </TouchableOpacity>

            <View style={{ width: '38%', height: '100%', marginLeft: '1%', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>

                <TouchableOpacity activeOpacity={1} onPress={() => {
                    props.dispatch(Action.SetSelectedCompartment(3));
                    Navigate_To_Single_Compartment()
                }}
                    style={{ width: '55%', height: '100%', }}>

                    <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>COMPARTMENT {Get_CPT4_Data().CompartmentNo}</Text>

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center', }}>

                        {
                            check_true(Get_CPT4_Data().IsShowDoor) && Get_CPT4_Data().VAlign == "T" &&

                            <View style={{ height: '100%', width: Get_CPT4_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT4_Data().LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                    <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT4_Data().IsShowDoor) && Get_CPT4_Data().PositionOfDoor == "Top" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT4_Data().Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT4_Data().NoOfColumns + "%" }}>

                                        {

                                            item.RowArray == undefined ?
                                                <BlinkBox item={item}
                                                    onLongPress={() => onLongPress(item)}
                                                    Navigate_To_Single_Compartment={() => {
                                                        props.dispatch(Action.SetSelectedCompartment(3));
                                                        Navigate_To_Single_Compartment()
                                                    }}
                                                    blinking={blinkingCompartments.includes(item.LocationNo)} onPress={() => onPress(item)}>

                                                    <View key={item.LocationNo} style={{
                                                        height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item),
                                                    }} >

                                                        <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(item.IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(item.IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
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
                                                        <BlinkBox item={item}
                                                            key={item.LocationNo}
                                                            onLongPress={() => onLongPress(item)}
                                                            Navigate_To_Single_Compartment={() => {
                                                                props.dispatch(Action.SetSelectedCompartment(3));
                                                                Navigate_To_Single_Compartment()
                                                            }}
                                                            blinking={blinkingCompartments.includes(item.LocationNo)} onPress={() => onPress(item)} style={{ height: '50%', width: '100%', }}>

                                                            <View key={item.LocationNo} style={{
                                                                height: '100%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item),

                                                            }}>

                                                                {
                                                                    index == 0 &&
                                                                    <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                                }

                                                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                                            check_true(item.IsBroken) ?
                                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                                :
                                                                                check_true(item.IsLocked) &&
                                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                            :
                                                                            null
                                                                        }

                                                                        {check_true(state.FlightDetail.ImageIcon) &&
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

                                                        </BlinkBox>
                                                    )
                                                })
                                        }

                                    </View>
                                )
                            })
                        }

                        {
                            Get_CPT4_Data().Pallets.length != 0 &&

                            <View style={{ width: Get_CPT4_Data().Locations.length > 4 ? '100%' : (parseInt('100%') - 0), height: '100%', position: 'absolute', zIndex: 1, alignItems: 'center', flexDirection: 'row', justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0)' }}>

                                {
                                    Get_CPT4_Pallete("43P") != undefined ?
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT4_Data().NoOfColumns) * 1.5) - 0 + "%", borderRadius: 5, borderWidth: OldValue(Get_CPT4_Pallete("43P")) ? 1.5 : 1, borderColor: OldValue(Get_CPT4_Pallete("43P")) ? colors.FinalReadback : colors.InputBorder, backgroundColor: colors.white, }}>

                                            <View style={{
                                                height: "100%", width: "100%",
                                                backgroundColor: Bg_color(state, "", Get_CPT4_Pallete("43P")),
                                            }} >

                                                <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT4_Pallete("43P").LocationNo}</Text>

                                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                            check_true(Get_CPT4_Pallete("43P").IsBroken) ?
                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                :
                                                                check_true(Get_CPT4_Pallete("43P").IsLocked) &&
                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                            :
                                                            null
                                                        }

                                                        {check_true(state.FlightDetail.ImageIcon) &&
                                                            Get_CPT4_Pallete("43P").LocationImage != "0" &&
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                        }

                                                    </View>

                                                    {
                                                        Get_CPT4_Pallete("43P").Remarks.length == 1 ?
                                                            <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: colors.black, }}>{Get_CPT4_Pallete("43P").Remarks}</Text>
                                                            :
                                                            <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT4_Pallete("43P").Remarks}</Text>
                                                    }

                                                </View>

                                            </View>

                                        </View>
                                        :
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT4_Data().NoOfColumns) * 1.5) - 0 + "%", }}>
                                        </View>
                                }

                                {
                                    Get_CPT4_Pallete("42P") != undefined ?
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT4_Data().NoOfColumns) * 1.5) - 0 + "%", borderRadius: 5, borderWidth: OldValue(Get_CPT4_Pallete("42P")) ? 1.5 : 1, borderColor: OldValue(Get_CPT4_Pallete("42P")) ? colors.FinalReadback : colors.InputBorder, backgroundColor: colors.white, }}>

                                            <View style={{
                                                height: "100%", width: "100%",
                                                backgroundColor: Bg_color(state, "", Get_CPT4_Pallete("42P")),
                                            }} >

                                                <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT4_Pallete("42P").LocationNo}</Text>

                                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                            check_true(Get_CPT4_Pallete("42P").IsBroken) ?
                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                :
                                                                check_true(Get_CPT4_Pallete("42P").IsLocked) &&
                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                            :
                                                            null
                                                        }

                                                        {check_true(state.FlightDetail.ImageIcon) &&
                                                            Get_CPT4_Pallete("42P").LocationImage != "0" &&
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                        }

                                                    </View>

                                                    {
                                                        Get_CPT4_Pallete("42P").Remarks.length == 1 ?
                                                            <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: colors.black, }}>{Get_CPT4_Pallete("42P").Remarks}</Text>
                                                            :
                                                            <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT4_Pallete("42P").Remarks}</Text>
                                                    }

                                                </View>

                                            </View>

                                        </View>
                                        :
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT4_Data().NoOfColumns) * 1.5) - 0 + "%", }}>
                                        </View>
                                }

                                {
                                    Get_CPT4_Pallete("41P") != undefined ?
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT4_Data().NoOfColumns) * 1.5) - 0 + "%", borderRadius: 5, borderWidth: OldValue(Get_CPT4_Pallete("41P")) ? 1.5 : 1, borderColor: OldValue(Get_CPT4_Pallete("41P")) ? colors.FinalReadback : colors.InputBorder, backgroundColor: colors.white, }}>

                                            <View style={{
                                                height: "100%", width: "100%",
                                                backgroundColor: Bg_color(state, "", Get_CPT4_Pallete("41P")),
                                            }} >

                                                <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT4_Pallete("41P").LocationNo}</Text>

                                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                            check_true(Get_CPT4_Pallete("41P").IsBroken) ?
                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                :
                                                                check_true(Get_CPT4_Pallete("41P").IsLocked) &&
                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                            :
                                                            null
                                                        }

                                                        {check_true(state.FlightDetail.ImageIcon) &&
                                                            Get_CPT4_Pallete("41P").LocationImage != "0" &&
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                        }

                                                    </View>

                                                    {
                                                        Get_CPT4_Pallete("41P").Remarks.length == 1 ?
                                                            <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: colors.black, }}>{Get_CPT4_Pallete("41P").Remarks}</Text>
                                                            :
                                                            <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT4_Pallete("41P").Remarks}</Text>
                                                    }

                                                </View>

                                            </View>

                                        </View>
                                        :
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT4_Data().NoOfColumns) * 1.5) - 0 + "%", }}>
                                        </View>
                                }

                            </View>

                        }

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT4_Data().IsShowDoor) && Get_CPT4_Data().VAlign == "B" &&

                            <View style={{ height: '100%', width: Get_CPT4_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT4_Data().LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                </TouchableOpacity>

                <TouchableOpacity activeOpacity={1} onPress={() => {
                    props.dispatch(Action.SetSelectedCompartment(2));
                    Navigate_To_Single_Compartment()
                }} style={{ width: '45%', height: '100%', }}>

                    <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>COMPARTMENT {Get_CPT3_Data().CompartmentNo}</Text>

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center', }}>

                        {
                            check_true(Get_CPT3_Data().IsShowDoor) && Get_CPT3_Data().VAlign == "T" &&

                            <View style={{ height: '100%', width: Get_CPT3_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT3_Data().LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                    <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT3_Data().IsShowDoor) && Get_CPT3_Data().PositionOfDoor == "Top" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT3_Data().Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT3_Data().NoOfColumns + "%" }}>

                                        {

                                            item.RowArray == undefined ?
                                                <BlinkBox
                                                    item={item}
                                                    onLongPress={() => onLongPress(item)}
                                                    Navigate_To_Single_Compartment={() => {
                                                        props.dispatch(Action.SetSelectedCompartment(2));
                                                        Navigate_To_Single_Compartment()
                                                    }}
                                                    blinking={blinkingCompartments.includes(item.LocationNo)} onPress={() => onPress(item)}>

                                                    <View key={item.LocationNo} style={{
                                                        height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder,
                                                        backgroundColor: Bg_color(state, "", item),
                                                    }} >

                                                        <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(item.IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(item.IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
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
                                                        <BlinkBox
                                                            item={item}
                                                            key={item.LocationNo}
                                                            onLongPress={() => onLongPress(item)}
                                                            Navigate_To_Single_Compartment={() => {
                                                                props.dispatch(Action.SetSelectedCompartment(2));
                                                                Navigate_To_Single_Compartment()
                                                            }}
                                                            blinking={blinkingCompartments.includes(item.LocationNo)} onPress={() => onPress(item)} style={{ height: '50%', width: '100%', }}>

                                                            <View key={item.LocationNo} style={{
                                                                height: '100%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder,
                                                                backgroundColor: Bg_color(state, "", item),
                                                            }}>

                                                                {
                                                                    index == 0 &&
                                                                    <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                                }

                                                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                                            check_true(item.IsBroken) ?
                                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                                :
                                                                                check_true(item.IsLocked) &&
                                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                            :
                                                                            null
                                                                        }

                                                                        {check_true(state.FlightDetail.ImageIcon) &&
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

                                                        </BlinkBox>
                                                    )
                                                })
                                        }

                                    </View>
                                )
                            })
                        }

                        {
                            Get_CPT3_Data().Pallets.length != 0 &&

                            <View style={{ width: '100%', height: '100%', position: 'absolute', zIndex: 1, alignItems: 'center', flexDirection: 'row', justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0)' }}>

                                {
                                    Get_CPT3_Pallete("32P") != undefined ?
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT3_Data().NoOfColumns) * 1.5) - 0 + "%", borderRadius: 5, borderWidth: OldValue(Get_CPT3_Pallete("32P")) ? 1.5 : 1, borderColor: OldValue(Get_CPT3_Pallete("32P")) ? colors.FinalReadback : colors.InputBorder, backgroundColor: colors.white, }}>

                                            <View style={{
                                                height: "100%", width: "100%",
                                                backgroundColor: Bg_color(state, "", Get_CPT3_Pallete("32P")),
                                            }} >

                                                <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT3_Pallete("32P").LocationNo}</Text>

                                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                            check_true(Get_CPT3_Pallete("32P").IsBroken) ?
                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                :
                                                                check_true(Get_CPT3_Pallete("32P").IsLocked) &&
                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                            :
                                                            null
                                                        }

                                                        {check_true(state.FlightDetail.ImageIcon) &&
                                                            Get_CPT3_Pallete("32P").LocationImage != "0" &&
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                        }

                                                    </View>

                                                    {
                                                        Get_CPT3_Pallete("32P").Remarks.length == 1 ?
                                                            <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: colors.black, }}>{Get_CPT3_Pallete("32P").Remarks}</Text>
                                                            :
                                                            <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT3_Pallete("32P").Remarks}</Text>
                                                    }

                                                </View>

                                            </View>

                                        </View>
                                        :
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT3_Data().NoOfColumns) * 1.5) - 0 + "%", }}>
                                        </View>
                                }

                                {
                                    Get_CPT3_Pallete("31P") != undefined ?
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT3_Data().NoOfColumns) * 1.5) - 0 + "%", borderRadius: 5, borderWidth: OldValue(Get_CPT3_Pallete("31P")) ? 1.5 : 1, borderColor: OldValue(Get_CPT3_Pallete("31P")) ? colors.FinalReadback : colors.InputBorder, backgroundColor: colors.white, }}>

                                            <View style={{
                                                height: "100%", width: "100%",
                                                backgroundColor: Bg_color(state, "", Get_CPT3_Pallete("31P")),
                                            }} >

                                                <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT3_Pallete("31P").LocationNo}</Text>

                                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                            check_true(Get_CPT3_Pallete("31P").IsBroken) ?
                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                :
                                                                check_true(Get_CPT3_Pallete("31P").IsLocked) &&
                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                            :
                                                            null
                                                        }

                                                        {check_true(state.FlightDetail.ImageIcon) &&
                                                            Get_CPT3_Pallete("31P").LocationImage != "0" &&
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                        }

                                                    </View>

                                                    {
                                                        Get_CPT3_Pallete("31P").Remarks.length == 1 ?
                                                            <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: colors.black, }}>{Get_CPT3_Pallete("31P").Remarks}</Text>
                                                            :
                                                            <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT3_Pallete("31P").Remarks}</Text>
                                                    }

                                                </View>

                                            </View>

                                        </View>
                                        :
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT3_Data().NoOfColumns) * 1.5) - 0 + "%", }}>
                                        </View>
                                }

                            </View>

                        }

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT3_Data().IsShowDoor) && Get_CPT3_Data().VAlign == "B" &&

                            <View style={{ height: '100%', width: Get_CPT3_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT3_Data().LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                </TouchableOpacity>

            </View>

            <View style={{ width: '47%', height: '100%', marginLeft: '1%', marginRight: '1%', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>

                <TouchableOpacity
                    activeOpacity={1} onPress={() => {
                        props.dispatch(Action.SetSelectedCompartment(1));
                        Navigate_To_Single_Compartment()
                    }}
                    style={{ width: '56%', height: '100%', }}>

                    <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>COMPARTMENT {Get_CPT2_Data().CompartmentNo}</Text>

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center', }}>

                        {
                            check_true(Get_CPT2_Data().IsShowDoor) && Get_CPT2_Data().VAlign == "T" &&

                            <View style={{ height: '100%', width: Get_CPT2_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT2_Data().LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                    <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT2_Data().IsShowDoor) && Get_CPT2_Data().PositionOfDoor == "Top" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT2_Data().Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT2_Data().NoOfColumns + "%" }}>

                                        {

                                            item.RowArray == undefined ?
                                                <BlinkBox
                                                    item={item}
                                                    onLongPress={() => onLongPress(item)}
                                                    Navigate_To_Single_Compartment={() => {
                                                        props.dispatch(Action.SetSelectedCompartment(1));
                                                        Navigate_To_Single_Compartment()
                                                    }}
                                                    blinking={blinkingCompartments.includes(item.LocationNo)} onPress={() => onPress(item)}>

                                                    <View key={item.LocationNo} style={{
                                                        height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder,
                                                        backgroundColor: Bg_color(state, "", item)

                                                    }} >

                                                        <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(item.IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(item.IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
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
                                                        <BlinkBox
                                                            item={item}
                                                            key={item.LocationNo}
                                                            blinking={blinkingCompartments.includes(item.LocationNo)}
                                                            onLongPress={() => onLongPress(item)}
                                                            Navigate_To_Single_Compartment={() => {
                                                                props.dispatch(Action.SetSelectedCompartment(1));
                                                                Navigate_To_Single_Compartment()
                                                            }}
                                                            onPress={() => onPress(item)}
                                                            style={{ height: '50%', width: '100%', }}>

                                                            <View key={item.LocationNo} style={{
                                                                height: '100%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder,
                                                                backgroundColor: Bg_color(state, "", item),
                                                            }}>

                                                                {
                                                                    index == 0 &&
                                                                    <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                                }

                                                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                                            check_true(item.IsBroken) ?
                                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                                :
                                                                                check_true(item.IsLocked) &&
                                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                            :
                                                                            null
                                                                        }

                                                                        {check_true(state.FlightDetail.ImageIcon) &&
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

                                                        </BlinkBox>
                                                    )
                                                })
                                        }

                                    </View>
                                )
                            })
                        }

                        {
                            Get_CPT2_Data().Pallets.length != 0 &&

                            <View style={{ width: '100%', height: '100%', position: 'absolute', zIndex: 1, alignItems: 'center', flexDirection: 'row', justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0)' }}>

                                {
                                    Get_CPT2_Pallete("24P") != undefined ?
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT2_Data().NoOfColumns) * 1.5) - 0 + "%", borderRadius: 5, borderWidth: OldValue(Get_CPT2_Pallete("24P")) ? 1.5 : 1, borderColor: OldValue(Get_CPT2_Pallete("24P")) ? colors.FinalReadback : colors.InputBorder, backgroundColor: colors.white, }}>

                                            <View style={{
                                                height: "100%", width: "100%",
                                                backgroundColor: Bg_color(state, "", Get_CPT2_Pallete("24P")),
                                            }} >

                                                <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT2_Pallete("24P").LocationNo}</Text>

                                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                            check_true(Get_CPT2_Pallete("24P").IsBroken) ?
                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                :
                                                                check_true(Get_CPT2_Pallete("24P").IsLocked) &&
                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                            :
                                                            null
                                                        }

                                                        {check_true(state.FlightDetail.ImageIcon) &&
                                                            Get_CPT2_Pallete("24P").LocationImage != "0" &&
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                        }

                                                    </View>

                                                    {
                                                        Get_CPT2_Pallete("24P").Remarks.length == 1 ?
                                                            <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: colors.black, }}>{Get_CPT2_Pallete("24P").Remarks}</Text>
                                                            :
                                                            <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT2_Pallete("24P").Remarks}</Text>
                                                    }

                                                </View>

                                            </View>

                                        </View>
                                        :
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT2_Data().NoOfColumns) * 1.5) - 0 + "%", }}>
                                        </View>
                                }

                                {
                                    Get_CPT2_Pallete("23P") != undefined ?
                                        <View style={{ height: "75%", width: Get_CPT2_Data().NoOfColumns >= 2 ? (((parseInt('100%') - 0) / Get_CPT2_Data().NoOfColumns) * 1.5) - 0 + "%" : ((parseInt('100%') - 0) / Get_CPT2_Data().NoOfColumns) - 0 + "%", borderRadius: 5, borderWidth: OldValue(Get_CPT2_Pallete("23P")) ? 1.5 : 1, borderColor: OldValue(Get_CPT2_Pallete("23P")) ? colors.FinalReadback : colors.InputBorder, backgroundColor: colors.white, }}>

                                            <View style={{
                                                height: "100%", width: "100%",
                                                backgroundColor: Bg_color(state, "", Get_CPT2_Pallete("23P")),
                                            }} >

                                                <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT2_Pallete("23P").LocationNo}</Text>

                                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                            check_true(Get_CPT2_Pallete("23P").IsBroken) ?
                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                :
                                                                check_true(Get_CPT2_Pallete("23P").IsLocked) &&
                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                            :
                                                            null
                                                        }

                                                        {check_true(state.FlightDetail.ImageIcon) &&
                                                            Get_CPT2_Pallete("23P").LocationImage != "0" &&
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                        }

                                                    </View>

                                                    {
                                                        Get_CPT2_Pallete("23P").Remarks.length == 1 ?
                                                            <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: colors.black, }}>{Get_CPT2_Pallete("23P").Remarks}</Text>
                                                            :
                                                            <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT2_Pallete("23P").Remarks}</Text>
                                                    }

                                                </View>

                                            </View>

                                        </View>
                                        :
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT2_Data().NoOfColumns) * 1.5) - 0 + "%", }}>
                                        </View>
                                }

                                {
                                    Get_CPT2_Pallete("22P") != undefined ?
                                        <View style={{ height: "75%", width: Get_CPT2_Data().NoOfColumns >= 2 ? (((parseInt('100%') - 0) / Get_CPT2_Data().NoOfColumns) * 1.5) - 0 + "%" : ((parseInt('100%') - 0) / Get_CPT2_Data().NoOfColumns) - 0 + "%", borderRadius: 5, borderWidth: OldValue(Get_CPT2_Pallete("22P")) ? 1.5 : 1, borderColor: OldValue(Get_CPT2_Pallete("22P")) ? colors.FinalReadback : colors.InputBorder, backgroundColor: colors.white, }}>

                                            <View style={{
                                                height: "100%", width: "100%",
                                                backgroundColor: Bg_color(state, "", Get_CPT2_Pallete("22P")),
                                            }} >

                                                <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT2_Pallete("22P").LocationNo}</Text>

                                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                            check_true(Get_CPT2_Pallete("22P").IsBroken) ?
                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                :
                                                                check_true(Get_CPT2_Pallete("22P").IsLocked) &&
                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                            :
                                                            null
                                                        }

                                                        {check_true(state.FlightDetail.ImageIcon) &&
                                                            Get_CPT2_Pallete("22P").LocationImage != "0" &&
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                        }

                                                    </View>

                                                    {
                                                        Get_CPT2_Pallete("22P").Remarks.length == 1 ?
                                                            <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: colors.black, }}>{Get_CPT2_Pallete("22P").Remarks}</Text>
                                                            :
                                                            <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT2_Pallete("22P").Remarks}</Text>
                                                    }

                                                </View>

                                            </View>

                                        </View>
                                        :
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT2_Data().NoOfColumns) * 1.5) - 0 + "%", }}>
                                        </View>
                                }

                                {
                                    Get_CPT2_Pallete("21P") != undefined ?
                                        <View style={{ height: "75%", width: Get_CPT2_Data().NoOfColumns >= 2 ? (((parseInt('100%') - 0) / Get_CPT2_Data().NoOfColumns) * 1.5) - 0 + "%" : ((parseInt('100%') - 0) / Get_CPT2_Data().NoOfColumns) - 0 + "%", borderRadius: 5, borderWidth: OldValue(Get_CPT2_Pallete("21P")) ? 1.5 : 1, borderColor: OldValue(Get_CPT2_Pallete("21P")) ? colors.FinalReadback : colors.InputBorder, backgroundColor: colors.white, }}>

                                            <View style={{
                                                height: "100%", width: "100%",
                                                backgroundColor: Bg_color(state, "", Get_CPT2_Pallete("21P")),
                                            }} >

                                                <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT2_Pallete("21P").LocationNo}</Text>

                                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                            check_true(Get_CPT2_Pallete("21P").IsBroken) ?
                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                :
                                                                check_true(Get_CPT2_Pallete("21P").IsLocked) &&
                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                            :
                                                            null
                                                        }

                                                        {check_true(state.FlightDetail.ImageIcon) &&
                                                            Get_CPT2_Pallete("21P").LocationImage != "0" &&
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                        }

                                                    </View>

                                                    {
                                                        Get_CPT2_Pallete("21P").Remarks.length == 1 ?
                                                            <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: colors.black, }}>{Get_CPT2_Pallete("21P").Remarks}</Text>
                                                            :
                                                            <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT2_Pallete("21P").Remarks}</Text>
                                                    }

                                                </View>

                                            </View>

                                        </View>
                                        :
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT2_Data().NoOfColumns) * 1.5) - 0 + "%", }}>
                                        </View>
                                }

                            </View>

                        }

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT2_Data().IsShowDoor) && Get_CPT2_Data().VAlign == "B" &&

                            <View style={{ height: '100%', width: Get_CPT2_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT2_Data().LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                </TouchableOpacity>

                <TouchableOpacity activeOpacity={1} onPress={() => {
                    props.dispatch(Action.SetSelectedCompartment(0));
                    Navigate_To_Single_Compartment()
                }}
                    style={{ width: '44%', height: '100%', }}>

                    <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>COMPARTMENT {Get_CPT1_Data().CompartmentNo}</Text>

                    </View >

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center', }}>

                        {
                            check_true(Get_CPT1_Data().IsShowDoor) && Get_CPT1_Data().VAlign == "T" &&

                            <View style={{ height: '100%', width: Get_CPT1_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT1_Data().LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                    <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT1_Data().IsShowDoor) && Get_CPT1_Data().PositionOfDoor == "Top" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT1_Data().Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: item.RowArray != undefined && item.RowArray.length == 0 ? GetEmpty_RowArray(Get_CPT1_Data()) == 0 ? 20 : 10 : (parseInt('100%') - 0) / Get_CPT1_Data().NoOfColumns + "%" }}>

                                        {

                                            item.RowArray == undefined ?
                                                <BlinkBox
                                                    item={item}
                                                    blinking={blinkingCompartments.includes(item.LocationNo)}
                                                    onPress={() => onPress(item)}
                                                    onLongPress={() => onLongPress(item)}
                                                    Navigate_To_Single_Compartment={() => {
                                                        props.dispatch(Action.SetSelectedCompartment(0));
                                                        Navigate_To_Single_Compartment()
                                                    }}>

                                                    <View key={item.LocationNo} style={{
                                                        height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder,
                                                        backgroundColor: Bg_color(state, "", item)

                                                    }} >

                                                        <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(item.IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(item.IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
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
                                                        <BlinkBox
                                                            item={item}
                                                            key={item.LocationNo}
                                                            blinking={blinkingCompartments.includes(item.LocationNo)}
                                                            onPress={() => onPress(item)}
                                                            style={{ height: '50%', width: '100%', }}
                                                            onLongPress={() => onLongPress(item)}
                                                            Navigate_To_Single_Compartment={() => {
                                                                props.dispatch(Action.SetSelectedCompartment(0));
                                                                Navigate_To_Single_Compartment()
                                                            }}>

                                                            <View key={item.LocationNo} style={{
                                                                height: '100%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder,
                                                                backgroundColor: Bg_color(state, "", item),
                                                            }}>

                                                                {
                                                                    index == 0 &&
                                                                    <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                                }

                                                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                                            check_true(item.IsBroken) ?
                                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                                :
                                                                                check_true(item.IsLocked) &&
                                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                            :
                                                                            null
                                                                        }

                                                                        {check_true(state.FlightDetail.ImageIcon) &&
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

                                                        </BlinkBox>
                                                    )
                                                })
                                        }

                                    </View>
                                )
                            })
                        }

                        {
                            Get_CPT1_Data().Pallets.length != 0 &&

                            <View style={{ width: '100%', height: '100%', position: 'absolute', zIndex: 1, alignItems: 'center', flexDirection: 'row', justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0)' }}>

                                {
                                    Get_CPT1_Pallete("13P") != undefined ?
                                        <View style={{ height: "75%", width: Get_CPT1_Data().NoOfColumns % 2 == 0 ? (((parseInt('100%') - 0) / Get_CPT1_Data().NoOfColumns) * 1.5) - 0 + "%" : (((parseInt('100%') - 0) / Get_CPT1_Data().NoOfColumns) * 1) - 0 + "%", borderRadius: 5, borderWidth: OldValue(Get_CPT1_Pallete("13P")) ? 1.5 : 1, borderColor: OldValue(Get_CPT1_Pallete("13P")) ? colors.FinalReadback : colors.InputBorder, backgroundColor: colors.white, position: 'absolute', left: 0 }}>

                                            <View style={{
                                                height: "100%", width: "100%",
                                                backgroundColor: Bg_color(state, "", Get_CPT1_Pallete("13P")),

                                            }} >

                                                <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT1_Pallete("13P").LocationNo}</Text>

                                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                            check_true(Get_CPT1_Pallete("13P").IsBroken) ?
                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                :
                                                                check_true(Get_CPT1_Pallete("13P").IsLocked) &&
                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                            :
                                                            null
                                                        }

                                                        {check_true(state.FlightDetail.ImageIcon) &&
                                                            Get_CPT1_Pallete("13P").LocationImage != "0" &&
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                        }

                                                    </View>

                                                    {
                                                        Get_CPT1_Pallete("13P").Remarks.length == 1 ?
                                                            <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: colors.black, }}>{Get_CPT1_Pallete("13P").Remarks}</Text>
                                                            :
                                                            <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT1_Pallete("13P").Remarks}</Text>
                                                    }

                                                </View>

                                            </View>

                                        </View>
                                        :
                                        Get_CPT1_Pallete("12P") == undefined &&
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT1_Data().NoOfColumns) * 1.5) - 0 + "%", }}>
                                        </View>
                                }

                                {
                                    Get_CPT1_Pallete("12P") != undefined ?
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT1_Data().NoOfColumns) * 1.5) - 0 + "%", borderRadius: 5, borderWidth: OldValue(Get_CPT1_Pallete("12P")) ? 1.5 : 1, borderColor: OldValue(Get_CPT1_Pallete("12P")) ? colors.FinalReadback : colors.InputBorder, backgroundColor: colors.white, }}>

                                            <View style={{
                                                height: "100%", width: "100%",
                                                backgroundColor: Bg_color(state, "", Get_CPT1_Pallete("12P")),
                                            }} >

                                                <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT1_Pallete("12P").LocationNo}</Text>

                                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                            check_true(Get_CPT1_Pallete("12P").IsBroken) ?
                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                :
                                                                check_true(Get_CPT1_Pallete("12P").IsLocked) &&
                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                            :
                                                            null
                                                        }

                                                        {check_true(state.FlightDetail.ImageIcon) &&
                                                            Get_CPT1_Pallete("12P").LocationImage != "0" &&
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                        }

                                                    </View>

                                                    {
                                                        Get_CPT1_Pallete("12P").Remarks.length == 1 ?
                                                            <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: colors.black, }}>{Get_CPT1_Pallete("12P").Remarks}</Text>
                                                            :
                                                            <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT1_Pallete("12P").Remarks}</Text>
                                                    }

                                                </View>

                                            </View>

                                        </View>
                                        :
                                        Get_CPT1_Pallete("13P") == undefined &&
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT1_Data().NoOfColumns) * 1.5) - 0 + "%", }}>
                                        </View>
                                }

                                {
                                    Get_CPT1_Pallete("11P") != undefined ?
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT1_Data().NoOfColumns) * 1) - 0 + "%", borderRadius: 5, borderWidth: OldValue(Get_CPT1_Pallete("11P")) ? 1.5 : 1, borderColor: OldValue(Get_CPT1_Pallete("11P")) ? colors.FinalReadback : colors.InputBorder, backgroundColor: colors.white, }}>

                                            <View style={{
                                                height: "100%", width: "100%",
                                                backgroundColor: Bg_color(state, "", Get_CPT1_Pallete("11P")),
                                            }} >

                                                <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT1_Pallete("11P").LocationNo}</Text>

                                                <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                            check_true(Get_CPT1_Pallete("11P").IsBroken) ?
                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                :
                                                                check_true(Get_CPT1_Pallete("11P").IsLocked) &&
                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                            :
                                                            null
                                                        }

                                                        {check_true(state.FlightDetail.ImageIcon) &&
                                                            Get_CPT1_Pallete("11P").LocationImage != "0" &&
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />
                                                        }

                                                    </View>

                                                    {
                                                        Get_CPT1_Pallete("11P").Remarks.length == 1 ?
                                                            <Text style={{ fontSize: FontSize.Size30, fontWeight: '700', color: colors.black, }}>{Get_CPT1_Pallete("11P").Remarks}</Text>
                                                            :
                                                            <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT1_Pallete("11P").Remarks}</Text>
                                                    }

                                                </View>

                                            </View>

                                        </View>
                                        :
                                        <View style={{ height: "75%", width: (((parseInt('100%') - 0) / Get_CPT1_Data().NoOfColumns) * 1.5) - 0 + "%", }}>
                                        </View>
                                }


                            </View>

                        }

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT1_Data().IsShowDoor) && Get_CPT1_Data().VAlign == "B" &&

                            <View style={{ height: '100%', width: Get_CPT1_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT1_Data().LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                </TouchableOpacity>

            </View >

        </View >

    )
})

export default connect()(Index);
