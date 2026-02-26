import { Text, TouchableOpacity, View, Image } from 'react-native'
import { useEffect, useState } from 'react'
import images from '../../../../../Utility/Images';
import FontSize from '../../../../../Utility/FontSize';
import * as colors from '../../../../../Utility/Colors'

import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';

import { connect, useSelector } from 'react-redux';
import { Bg_color } from '../../../../../Utility/Bg_color';


const Index = (props) => {
    const state = useSelector(state => state);

    const { screenWidth, navigateToSingle } = props;

    const [TotalLocations, setTotalLocations] = useState(2);

    const compartmentIndexMap = state.SelectedFlight.reduce((acc, item, index) => {
        acc[item.CompartmentNo] = index;
        return acc;
    }, {});

    useEffect(() => {

        if (state.FlightDetail.AircraftModel == "Narrow Body") {
            setTotalLocations(4.3);
        }
        else {
            const sumOfLengths = state.SelectedFlight.reduce((sum, childArray) => sum + childArray.Locations.length, 0);
            setTotalLocations(sumOfLengths);
        }

        return () => { }
    }, []);

    // Get container data from Compartment 5
    const Get_CPT5_Data = () => {
        try {

            return state.SelectedFlight.find((item) => item.CompartmentNo == 5) || null;

        } catch (error) {

        }
    }

    // Get container data from Compartment 4
    const Get_CPT4_Data = () => {
        try {

            return state.SelectedFlight.find((item) => item.CompartmentNo == 4) || null;

        } catch (error) {

        }
    }

    // Get container data from Compartment 3
    const Get_CPT3_Data = () => {
        try {

            return state.SelectedFlight.find((item) => item.CompartmentNo == 3) || null;

        } catch (error) {

        }
    }

    // Get container data from Compartment 2
    const Get_CPT2_Data = () => {
        try {

            return state.SelectedFlight.find((item) => item.CompartmentNo == 2) || null;

        } catch (error) {

        }
    }

    // Get container data from Compartment 1
    const Get_CPT1_Data = () => {
        try {

            return state.SelectedFlight.find((item) => item.CompartmentNo == 1) || null;

        } catch (error) {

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

    const check_false = (Value) => {
        return String(Value).toLowerCase() === "false";
    }

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    const MarginLEFT_calculation = (val) => {

        if (parseInt(val) > 0 && parseInt(val) <= 25) {
            return 25;
        }
        else if (parseInt(val) > 25 && parseInt(val) <= 50) {
            return 50;
        }
        else if (parseInt(val) > 50 && parseInt(val) <= 75) {
            return 75;
        }
        else if (parseInt(val) > 75 && parseInt(val) <= 100) {
            return 100;
        }

    }

    const handleCompartmentClick = (cptNo) => {
        const index = compartmentIndexMap[cptNo];

        if (index === undefined) {
            // console.log("Compartment not found");
            return;
        }
        navigateToSingle(index);

        // console.log("Clicked index:", index);
    };

    return (
        <View style={{ width: "100%", marginTop: 10, flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>

            {
                state.FlightDetail.AircraftModel != "Narrow Body" && Get_CPT5_Data() != undefined &&
                <View style={{ height: '100%', alignItems: 'center', }}>

                    <TouchableOpacity activeOpacity={1} onPress={() => handleCompartmentClick(5)} style={{ height: '100%', }}>

                        <View style={{ paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                            <Text style={{ fontSize: FontSize.Size13, fontWeight: '700', color: colors.white, }}>CPT {Get_CPT5_Data()?.CompartmentNo}</Text>

                        </View>

                        <View style={{ height: '8%', marginTop: 2, alignItems: 'center', flexDirection: 'row', }}>

                            {
                                check_true(Get_CPT5_Data()?.IsShowDoor) && Get_CPT5_Data()?.VAlign == "T" &&

                                <View style={{ height: '90%', borderRadius: 5, borderWidth: 0, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 0, marginLeft: MarginLEFT_calculation(Get_CPT5_Data()?.LeftMargin), backgroundColor: 'rgba(0,0,0,0)' }}>

                                    <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                </View>

                            }

                        </View>

                        <View style={{ height: '72%', marginTop: 2, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                            {
                                Get_CPT5_Data()?.Locations.map((item) => {
                                    return (
                                        <View key={item.LocationNo} style={{ height: '100%', width: (Get_CPT5_Data()?.Locations.length == 1 ? (screenWidth / (TotalLocations - 1)) : ((screenWidth - 25) / TotalLocations)) }}>

                                            {
                                                item.RowArray == undefined ?
                                                    <View style={{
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
                                                                    <Text style={{ fontSize: FontSize.Size20, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                                    :
                                                                    <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                            }

                                                        </View>

                                                    </View>
                                                    :
                                                    item.RowArray.map((item, index) => {
                                                        return (
                                                            <View key={item.LocationNo} style={{
                                                                height: '50%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder,
                                                                backgroundColor: Bg_color(state, "", item)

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
                                                                            <Text style={{ fontSize: FontSize.Size20, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                                            :
                                                                            <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                                    }

                                                                </View>

                                                                {
                                                                    index == 1 &&
                                                                    <Text style={{ marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                                }

                                                            </View>
                                                        )
                                                    })
                                            }

                                        </View>
                                    )
                                })
                            }

                        </View>

                        <View style={{ height: '8%', alignItems: 'center', flexDirection: 'row', }}>

                            {
                                check_true(Get_CPT5_Data()?.IsShowDoor) && Get_CPT5_Data()?.VAlign == "B" &&

                                <View style={{ height: '90%', marginTop: 2, borderRadius: 5, borderWidth: 0, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 0, marginLeft: MarginLEFT_calculation(Get_CPT5_Data()?.LeftMargin), backgroundColor: 'rgba(0,0,0,0)' }}>

                                    <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                </View>

                            }

                        </View>

                    </TouchableOpacity>

                </View>
            }

            <View style={{ height: '100%', width: 3 }} />

            {/* <View style={{ height: '100%', marginLeft: 3, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}> */}

            {Get_CPT4_Data() != undefined &&
                <TouchableOpacity activeOpacity={1} onPress={() => handleCompartmentClick(4)} style={{ height: '100%', }}>

                    <View style={{ paddingHorizontal: 10, paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size13, fontWeight: '700', color: colors.white, }}>{state.FlightDetail.AircraftModel == "Narrow Body" ? "HOLD" : "CPT"} {Get_CPT4_Data()?.CompartmentNo}</Text>

                    </View>

                    <View style={{ height: '8%', marginTop: 2, alignItems: 'center', flexDirection: 'row', }}>

                        {
                            check_true(Get_CPT4_Data()?.IsShowDoor) && Get_CPT4_Data()?.VAlign == "T" &&

                            <View style={{ height: '90%', borderRadius: 5, borderWidth: 0, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 0, marginLeft: MarginLEFT_calculation(Get_CPT4_Data()?.LeftMargin), backgroundColor: 'rgba(0,0,0,0)' }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                            </View>

                        }

                    </View>

                    <View style={{ height: '72%', marginTop: 2, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT4_Data()?.Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: ((screenWidth - 25) / TotalLocations) }}>

                                        {

                                            item.RowArray == undefined ?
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
                                                                <Text style={{ fontSize: FontSize.Size20, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                                :
                                                                <Text style={{ fontSize: FontSize.Size9, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                        }

                                                    </View>

                                                </View>
                                                :
                                                item.RowArray.map((item, index) => {
                                                    return (
                                                        <View key={item.LocationNo} style={{
                                                            height: '50%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder,
                                                            backgroundColor: Bg_color(state, "", item)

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
                                                                        <Text style={{ fontSize: FontSize.Size20, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                                        :
                                                                        <Text numberOfLines={4} style={{ fontSize: FontSize.Size9, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                                }

                                                            </View>

                                                            {
                                                                index == 1 &&
                                                                <Text style={{ marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                            }

                                                        </View>
                                                    )
                                                })
                                        }

                                    </View>
                                )
                            })
                        }

                    </View>

                    <View style={{ height: '8%', marginTop: 2, alignItems: 'center', flexDirection: 'row', }}>

                        {
                            check_true(Get_CPT4_Data()?.IsShowDoor) && Get_CPT4_Data()?.VAlign == "B" &&

                            <View style={{ height: '90%', borderRadius: 5, borderWidth: 0, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 0, marginLeft: MarginLEFT_calculation(Get_CPT4_Data()?.LeftMargin), backgroundColor: 'rgba(0,0,0,0)' }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                            </View>

                        }

                    </View>

                </TouchableOpacity>
            }

            {Get_CPT3_Data() != undefined &&
                <TouchableOpacity activeOpacity={1} onPress={() => handleCompartmentClick(3)} style={{ height: '100%', }}>

                    <View style={{ paddingHorizontal: 10, paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size13, fontWeight: '700', color: colors.white, }}>{state.FlightDetail.AircraftModel == "Narrow Body" ? "HOLD" : "CPT"} {Get_CPT3_Data()?.CompartmentNo}</Text>

                    </View>

                    <View style={{ height: '8%', marginTop: 2, alignItems: 'center', flexDirection: 'row', }}>

                        {
                            check_true(Get_CPT3_Data()?.IsShowDoor) && Get_CPT3_Data()?.VAlign == "T" &&

                            <View style={{ height: '90%', borderRadius: 5, borderWidth: 0, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 0, marginLeft: MarginLEFT_calculation(Get_CPT3_Data()?.LeftMargin), backgroundColor: 'rgba(0,0,0,0)' }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                            </View>

                        }

                    </View>

                    <View style={{ height: '72%', marginTop: 2, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT3_Data()?.Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: (Get_CPT3_Data()?.Locations.length == 1 ? (screenWidth / (TotalLocations - 1)) : ((screenWidth - 25) / TotalLocations)) }}>

                                        {

                                            item.RowArray == undefined ?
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
                                                                <Text style={{ fontSize: FontSize.Size20, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                                :
                                                                <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                        }

                                                    </View>

                                                </View>
                                                :
                                                item.RowArray.map((item, index) => {
                                                    return (
                                                        <View key={item.LocationNo} style={{
                                                            height: '50%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item)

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
                                                                        <Text style={{ fontSize: FontSize.Size20, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                                        :
                                                                        <Text numberOfLines={4} style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                                }

                                                            </View>

                                                            {
                                                                index == 1 &&
                                                                <Text style={{ marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                            }

                                                        </View>
                                                    )
                                                })
                                        }

                                    </View>
                                )
                            })
                        }

                    </View>

                    <View style={{ height: '8%', marginTop: 2, alignItems: 'center', flexDirection: 'row', }}>

                        {
                            check_true(Get_CPT3_Data()?.IsShowDoor) && Get_CPT3_Data()?.VAlign == "B" &&

                            <View style={{ height: '90%', borderRadius: 5, borderWidth: 0, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 0, marginLeft: MarginLEFT_calculation(Get_CPT3_Data()?.LeftMargin), backgroundColor: 'rgba(0,0,0,0)' }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                            </View>

                        }

                    </View>

                </TouchableOpacity>
            }

            {/* </View> */}

            <View style={{ height: '100%', width: 3 }} />

            {/* <View style={{ height: '100%', marginLeft: 3, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}> */}

            {Get_CPT2_Data() != undefined &&
                <TouchableOpacity activeOpacity={1} onPress={() => handleCompartmentClick(2)} style={{ height: '100%', }}>

                    <View style={{ paddingHorizontal: 10, paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size13, fontWeight: '700', color: colors.white, }}>{state.FlightDetail.AircraftModel == "Narrow Body" ? "HOLD" : "CPT"} {Get_CPT2_Data()?.CompartmentNo}</Text>

                    </View>

                    <View style={{ height: '8%', marginTop: 2, alignItems: 'center', flexDirection: 'row', }}>

                        {
                            check_true(Get_CPT2_Data()?.IsShowDoor) && Get_CPT2_Data()?.VAlign == "T" &&

                            <View style={{ height: '90%', borderRadius: 5, borderWidth: 0, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 0, marginLeft: MarginLEFT_calculation(Get_CPT2_Data()?.LeftMargin), backgroundColor: 'rgba(0,0,0,0)' }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                            </View>

                        }

                    </View>

                    <View style={{ height: '72%', marginTop: 2, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT2_Data()?.Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: ((screenWidth - 25) / TotalLocations) }}>

                                        {

                                            item.RowArray == undefined ?
                                                <View key={item.LocationNo} style={{
                                                    height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item)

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
                                                                <Text style={{ fontSize: FontSize.Size20, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                                :
                                                                <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                        }

                                                    </View>

                                                </View>
                                                :
                                                item.RowArray.map((item, index) => {
                                                    return (
                                                        <View key={item.LocationNo} style={{
                                                            height: '50%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item)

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
                                                                        <Text style={{ fontSize: FontSize.Size20, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                                        :
                                                                        <Text numberOfLines={4} style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                                }

                                                            </View>

                                                            {
                                                                index == 1 &&
                                                                <Text style={{ marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                            }

                                                        </View>
                                                    )
                                                })
                                        }

                                    </View>
                                )
                            })
                        }

                    </View>

                    <View style={{ height: '8%', marginTop: 2, alignItems: 'center', flexDirection: 'row', }}>

                        {
                            check_true(Get_CPT2_Data()?.IsShowDoor) && Get_CPT2_Data()?.VAlign == "B" &&

                            <View style={{ height: '90%', borderRadius: 5, borderWidth: 0, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 0, marginLeft: MarginLEFT_calculation(Get_CPT2_Data()?.LeftMargin), backgroundColor: 'rgba(0,0,0,0)' }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                            </View>

                        }

                    </View>

                </TouchableOpacity>
            }

            {Get_CPT1_Data() != undefined &&
                <TouchableOpacity activeOpacity={1} onPress={() => handleCompartmentClick(1)} style={{ height: '100%', }}>

                    <View style={{ paddingHorizontal: 10, paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size13, fontWeight: '700', color: colors.white, }}>{state.FlightDetail.AircraftModel == "Narrow Body" ? "HOLD" : "CPT"} {Get_CPT1_Data()?.CompartmentNo}</Text>

                    </View >

                    <View style={{ height: '8%', marginTop: 2, alignItems: 'center', flexDirection: 'row', }}>

                        {
                            check_true(Get_CPT1_Data()?.IsShowDoor) && Get_CPT1_Data()?.VAlign == "T" &&

                            <View style={{ height: '90%', borderRadius: 5, borderWidth: 0, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 0, marginLeft: MarginLEFT_calculation(Get_CPT1_Data()?.LeftMargin), backgroundColor: 'rgba(0,0,0,0)' }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                            </View>

                        }

                    </View>

                    <View style={{ height: '72%', marginTop: 2, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT1_Data()?.Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: ((screenWidth - 25) / TotalLocations) }}>

                                        {

                                            item.RowArray == undefined ?
                                                <View key={item.LocationNo} style={{
                                                    height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item)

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
                                                                <Text style={{ fontSize: FontSize.Size20, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                                :
                                                                <Text style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                        }

                                                    </View>

                                                </View>
                                                :
                                                item.RowArray.map((item, index) => {
                                                    return (
                                                        <View key={item.LocationNo} style={{
                                                            height: '50%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item)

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
                                                                        <Text style={{ fontSize: FontSize.Size20, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                                        :
                                                                        <Text numberOfLines={4} style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                                }

                                                            </View>

                                                            {
                                                                index == 1 &&
                                                                <Text style={{ marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                            }

                                                        </View>
                                                    )
                                                })
                                        }

                                    </View>
                                )
                            })
                        }
                    </View>

                    <View style={{ height: '8%', marginTop: 2, alignItems: 'center', flexDirection: 'row', }}>

                        {
                            check_true(Get_CPT1_Data()?.IsShowDoor) && Get_CPT1_Data()?.VAlign == "B" &&

                            <View style={{ height: '90%', borderRadius: 5, borderWidth: 0, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 0, marginLeft: MarginLEFT_calculation(Get_CPT1_Data()?.LeftMargin), backgroundColor: 'rgba(0,0,0,0)' }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                            </View>

                        }

                    </View>

                </TouchableOpacity>
            }

            {/* </View> */}

        </View>
    )
}

export default connect()(Index);
