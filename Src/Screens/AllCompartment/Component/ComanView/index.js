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
import BlinkBox from '../../../Component/BlinkBox';

const Index = (props) => {
    const state = useSelector(state => state);

    const blinkingCompartments = useSelector(
        (state) => state.blinkingCompartments
    ); // ✅ directly from your reducer

    const { navigation, PreviewData, onPress, onLongPress } = props;
 
    const compartmentIndexMap = state.SelectedFlight.reduce((acc, item, index) => {
        acc[item.CompartmentNo] = index;
        return acc;
    }, {});

    // Get container data from Compartment 5
    const Get_CPT5_Data = () => {
        if (PreviewData != undefined) {
            return PreviewData[4];
        }
        else {
            return state.SelectedFlight.find((item) => item.CompartmentNo == 5) || null;
        }
    }

    // Get container data from Compartment 4
    const Get_CPT4_Data = () => {
        if (PreviewData != undefined) {
            return PreviewData[3];
        }
        else {
            return state.SelectedFlight.find((item) => item.CompartmentNo == 4) || null;
        }
    }

    // Get container data from Compartment 3
    const Get_CPT3_Data = () => {
        if (PreviewData != undefined) {
            return PreviewData[2];
        }
        else {
            return state.SelectedFlight.find((item) => item.CompartmentNo == 3) || null;
        }
    }

    // Get container data from Compartment 2
    const Get_CPT2_Data = () => {
        if (PreviewData != undefined) {
            return PreviewData[1];
        }
        else {
            return state.SelectedFlight.find((item) => item.CompartmentNo == 2) || null;
        }
    }

    // Get container data from Compartment 1
    const Get_CPT1_Data = () => {
        if (PreviewData != undefined) {
            return PreviewData[0];
        }
        else {
            return state.SelectedFlight.find((item) => item.CompartmentNo == 1) || null;
        }
    }

    // Check empty rowarray
    const GetEmpty_RowArray = (value) => {

        let filter = value.Locations.filter((item) => item.RowArray.length == 0);

        return filter.length;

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

    const handleCompartmentClick = (cptNo) => {
        const index = compartmentIndexMap[cptNo];

        if (index === undefined) {
            // console.log("Compartment not found");
            return;
        }
        props.dispatch(Action.SetSelectedCompartment(index));
        Navigate_To_Single_Compartment()

        // console.log("Clicked index:", index);
    };

    return (

        <View style={{ flex: 1.7, marginTop: 5, height: '100%', flexDirection: 'row', alignItems: 'center' }}>

            {Get_CPT5_Data() != undefined &&
                <TouchableOpacity activeOpacity={1} onPress={() => {
                    handleCompartmentClick(5);
                }} style={{ flex: 1, height: '100%', marginLeft: '1%', alignItems: 'center', }}>

                    <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>CPT {Get_CPT5_Data()?.CompartmentNo}</Text>

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT5_Data()?.IsShowDoor) && Get_CPT5_Data()?.VAlign == "T" &&

                            <View style={{ height: '100%', width: Get_CPT5_Data()?.DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT5_Data()?.LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                    <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT5_Data()?.IsShowDoor) && Get_CPT5_Data()?.PositionOfDoor == "Top" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT5_Data()?.Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT5_Data()?.NoOfColumns + "%" }}>

                                        {

                                            item.RowArray == undefined ?
                                                <BlinkBox item={item}
                                                    onLongPress={() => onLongPress(item)}
                                                    Navigate_To_Single_Compartment={() => {
                                                        handleCompartmentClick(5)
                                                    }}
                                                    blinking={false} onPress={() => onPress(item)}>

                                                    <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }} >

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
                                                                handleCompartmentClick(5);
                                                            }}
                                                            blinking={false} onPress={() => onPress(item)} style={{ height: '50%', width: '100%', }}>

                                                            <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }}>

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
                            check_true(Get_CPT5_Data()?.IsShowDoor) && Get_CPT5_Data()?.VAlign == "B" ?

                                <View style={{ height: '100%', width: Get_CPT5_Data()?.DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT5_Data()?.LeftMargin + "%" }}>

                                    <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                    <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                </View>

                                :
                                Get_CPT5_Data()?.Locations.map((item) => {
                                    return (
                                        <View key={item.LocationNo} style={{ height: '100%', width: item.RowArray != undefined && item.RowArray.length == 0 ? GetEmpty_RowArray(Get_CPT5_Data()) == 0 ? 20 : 10 : parseInt('100%') / Get_CPT5_Data()?.NoOfColumns }}>

                                            {

                                                item.RowArray == undefined ?
                                                    check_true(item.IsDoor) ?
                                                        <View style={{ height: '100%', width: '100%', backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 }}>

                                                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                                            <Text style={{ fontSize: FontSize.Size9, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                                        </View>
                                                        :
                                                        <View />
                                                    :
                                                    item.RowArray.map((item) => {
                                                        return (

                                                            check_true(item.IsDoor) ?
                                                                <View style={{ height: '100%', width: '100%', backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 }}>

                                                                    <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                                                    <Text style={{ fontSize: FontSize.Size9, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                                                </View>
                                                                :
                                                                <View />

                                                        )
                                                    })
                                            }

                                        </View>
                                    )
                                })
                        }

                    </View>

                </TouchableOpacity>
            }

            <View style={{ height: '100%', width: '1%' }} />

            {/* <View style={{ flex: 1, height: '100%', marginLeft: '1%', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}> */}

            {Get_CPT4_Data() != undefined &&
                <TouchableOpacity activeOpacity={1} onPress={() => {
                    handleCompartmentClick(4);
                }} style={{ flex: 1, height: '100%', }}>

                    <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>COMPARTMENT {Get_CPT4_Data()?.CompartmentNo}</Text>

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT4_Data()?.IsShowDoor) && Get_CPT4_Data()?.VAlign == "T" &&

                            <View style={{ height: '100%', width: Get_CPT4_Data()?.DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT4_Data()?.LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                    <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT4_Data()?.IsShowDoor) && Get_CPT4_Data()?.PositionOfDoor == "Top" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT4_Data()?.Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT4_Data()?.NoOfColumns + "%" }}>

                                        {

                                            item.RowArray == undefined ?
                                                <BlinkBox item={item}
                                                    onLongPress={() => onLongPress(item)}
                                                    Navigate_To_Single_Compartment={() => {
                                                        handleCompartmentClick(4);
                                                    }}
                                                    blinking={blinkingCompartments.includes(item.LocationNo)} onPress={() => onPress(item)}>

                                                    <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }} >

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
                                                        item.LocationNo.slice(-1) == "P" ?
                                                            <BlinkBox item={item}
                                                                key={item.LocationNo}
                                                                onLongPress={() => onLongPress(item)}
                                                                Navigate_To_Single_Compartment={() => {
                                                                    handleCompartmentClick(4);
                                                                }}
                                                                blinking={blinkingCompartments.includes(item.LocationNo)} onPress={() => onPress(item)}>

                                                                <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }} >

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
                                                            <BlinkBox item={item}
                                                                key={item.LocationNo}
                                                                onLongPress={() => onLongPress(item)}
                                                                Navigate_To_Single_Compartment={() => {
                                                                    handleCompartmentClick(4);
                                                                }}
                                                                blinking={blinkingCompartments.includes(item.LocationNo)} onPress={() => onPress(item)} style={{ height: '50%', width: '100%', }}>

                                                                <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }}>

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

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT4_Data()?.IsShowDoor) && Get_CPT4_Data()?.VAlign == "B" ?

                                <View style={{ height: '100%', width: Get_CPT4_Data()?.DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT4_Data()?.LeftMargin + "%" }}>

                                    <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                    <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                </View>

                                :
                                Get_CPT4_Data()?.Locations.map((item, index) => {
                                    return (
                                        <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT4_Data()?.NoOfColumns + "%" }}>

                                            {

                                                item.RowArray == undefined ?
                                                    check_true(item.IsDoor) ?
                                                        <View style={{ height: '100%', width: '100%', backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 }}>

                                                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                                            <Text style={{ fontSize: FontSize.Size9, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                                        </View>
                                                        :
                                                        <View />
                                                    :
                                                    item.RowArray.map((item) => {
                                                        return (

                                                            check_true(item.IsDoor) ?
                                                                <View style={{ height: '100%', width: '100%', backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 }}>

                                                                    <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                                                    <Text style={{ fontSize: FontSize.Size9, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                                                </View>
                                                                :
                                                                <View />

                                                        )
                                                    })
                                            }

                                        </View>
                                    )
                                })
                        }

                    </View>

                </TouchableOpacity>
            }

            {Get_CPT3_Data() != undefined &&
                <TouchableOpacity activeOpacity={1} onPress={() => {
                    handleCompartmentClick(3);
                }} style={{ flex: 1, height: '100%', }}>

                    <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>COMPARTMENT {Get_CPT3_Data()?.CompartmentNo}</Text>

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT3_Data()?.IsShowDoor) && Get_CPT3_Data()?.VAlign == "T" &&

                            <View style={{ height: '100%', width: Get_CPT3_Data()?.DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT3_Data()?.LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                    <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT3_Data()?.IsShowDoor) && Get_CPT3_Data()?.PositionOfDoor == "Top" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT3_Data()?.Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT3_Data()?.NoOfColumns + "%" }}>

                                        {

                                            item.RowArray == undefined ?
                                                <BlinkBox
                                                    item={item}
                                                    onLongPress={() => onLongPress(item)}
                                                    Navigate_To_Single_Compartment={() => {
                                                        handleCompartmentClick(3);
                                                    }}
                                                    blinking={blinkingCompartments.includes(item.LocationNo)} onPress={() => onPress(item)}>

                                                    <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }} >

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
                                                        item.LocationNo.slice(-1) == "P" ?
                                                            <BlinkBox
                                                                item={item}
                                                                key={item.LocationNo}
                                                                onLongPress={() => onLongPress(item)}
                                                                Navigate_To_Single_Compartment={() => {
                                                                    handleCompartmentClick(3);
                                                                }}
                                                                blinking={blinkingCompartments.includes(item.LocationNo)} onPress={() => onPress(item)}>

                                                                <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }} >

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
                                                            <BlinkBox
                                                                item={item}
                                                                key={item.LocationNo}
                                                                onLongPress={() => onLongPress(item)}
                                                                Navigate_To_Single_Compartment={() => {
                                                                    handleCompartmentClick(3);
                                                                }}
                                                                blinking={blinkingCompartments.includes(item.LocationNo)} onPress={() => onPress(item)} style={{ height: '50%', width: '100%', }}>

                                                                <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }}>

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

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT3_Data()?.IsShowDoor) && Get_CPT3_Data()?.VAlign == "B" ?

                                <View style={{ height: '100%', width: Get_CPT3_Data()?.DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT3_Data()?.LeftMargin + "%" }}>

                                    <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                    <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                </View>

                                :
                                Get_CPT3_Data()?.Locations.map((item, index) => {
                                    return (
                                        <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT3_Data()?.NoOfColumns + "%" }}>

                                            {

                                                item.RowArray == undefined ?
                                                    check_true(item.IsDoor) ?
                                                        <View style={{ height: '100%', width: '100%', backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 }}>

                                                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                                            <Text style={{ fontSize: FontSize.Size9, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                                        </View>
                                                        :
                                                        <View />
                                                    :
                                                    item.RowArray.map((item) => {
                                                        return (

                                                            check_true(item.IsDoor) ?
                                                                <View style={{ height: '100%', width: '100%', backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 }}>

                                                                    <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                                                    <Text style={{ fontSize: FontSize.Size9, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                                                </View>
                                                                :
                                                                <View />

                                                        )
                                                    })
                                            }

                                        </View>
                                    )
                                })
                        }

                    </View>

                </TouchableOpacity>
            }
 
            <View style={{ height: '100%', width: '1%' }} />
 
            {Get_CPT2_Data() != undefined &&
                <TouchableOpacity activeOpacity={1} onPress={() => {
                    handleCompartmentClick(2);
                }} style={{ flex: 1, height: '100%', }}>

                    <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>COMPARTMENT {Get_CPT2_Data()?.CompartmentNo}</Text>

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT2_Data()?.IsShowDoor) && Get_CPT2_Data()?.VAlign == "T" &&

                            <View style={{ height: '100%', width: Get_CPT2_Data()?.DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT2_Data()?.LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                    <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT2_Data()?.IsShowDoor) && Get_CPT2_Data()?.PositionOfDoor == "Top" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT2_Data()?.Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT2_Data()?.NoOfColumns + "%" }}>

                                        {

                                            item.RowArray == undefined ?
                                                <BlinkBox
                                                    item={item}
                                                    onLongPress={() => onLongPress(item)}
                                                    Navigate_To_Single_Compartment={() => {
                                                        handleCompartmentClick(2);
                                                    }}
                                                    blinking={blinkingCompartments.includes(item.LocationNo)} onPress={() => onPress(item)}>

                                                    <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }} >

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
                                                        item.LocationNo.slice(-1) == "P" ?
                                                            <BlinkBox
                                                                item={item}
                                                                key={item.LocationNo}
                                                                onLongPress={() => onLongPress(item)}
                                                                Navigate_To_Single_Compartment={() => {
                                                                    handleCompartmentClick(2);
                                                                }}
                                                                blinking={blinkingCompartments.includes(item.LocationNo)} onPress={() => onPress(item)}>

                                                                <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }} >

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
                                                            <BlinkBox
                                                                item={item}
                                                                key={item.LocationNo}
                                                                onLongPress={() => onLongPress(item)}
                                                                Navigate_To_Single_Compartment={() => {
                                                                    handleCompartmentClick(2);
                                                                }}
                                                                blinking={blinkingCompartments.includes(item.LocationNo)} onPress={() => onPress(item)} style={{ height: '50%', width: '100%', }}>

                                                                <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }}>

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

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT2_Data()?.IsShowDoor) && Get_CPT2_Data()?.VAlign == "B" ?

                                <View style={{ height: '100%', width: Get_CPT2_Data()?.DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT2_Data()?.LeftMargin + "%" }}>

                                    <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                    <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                </View>

                                :
                                Get_CPT2_Data()?.Locations.map((item, index) => {
                                    return (
                                        <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT2_Data()?.NoOfColumns + "%" }}>

                                            {

                                                item.RowArray == undefined ?
                                                    check_true(item.IsDoor) ?
                                                        <View style={{ height: '100%', width: '100%', backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 }}>

                                                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                                            <Text style={{ fontSize: FontSize.Size9, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                                        </View>
                                                        :
                                                        <View />
                                                    :
                                                    item.RowArray.map((item) => {
                                                        return (

                                                            check_true(item.IsDoor) ?
                                                                <View style={{ height: '100%', width: '100%', backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 }}>

                                                                    <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                                                    <Text style={{ fontSize: FontSize.Size9, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                                                </View>
                                                                :
                                                                <View />

                                                        )
                                                    })
                                            }

                                        </View>
                                    )
                                })
                        }

                    </View>

                </TouchableOpacity>
            }

            {Get_CPT1_Data() != undefined &&
                <TouchableOpacity activeOpacity={1} onPress={() => {
                    handleCompartmentClick(1);
                }} style={{ flex: 1, height: '100%', }}>

                    <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>COMPARTMENT {Get_CPT1_Data()?.CompartmentNo}</Text>

                    </View >

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT1_Data()?.IsShowDoor) && Get_CPT1_Data()?.VAlign == "T" &&

                            <View style={{ height: '100%', width: Get_CPT1_Data()?.DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT1_Data()?.LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                    <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT1_Data()?.IsShowDoor) && Get_CPT1_Data()?.PositionOfDoor == "Top" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT1_Data()?.Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: item.RowArray != undefined && item.RowArray.length == 0 ? GetEmpty_RowArray(Get_CPT1_Data()) == 0 ? 20 : 10 : (parseInt('100%') - 0) / Get_CPT1_Data()?.NoOfColumns + "%" }}>

                                        {

                                            item.RowArray == undefined ?
                                                <BlinkBox
                                                    item={item}
                                                    blinking={blinkingCompartments.includes(item.LocationNo)}
                                                    onPress={() => onPress(item)}
                                                    onLongPress={() => onLongPress(item)}
                                                    Navigate_To_Single_Compartment={() => {
                                                        handleCompartmentClick(1);
                                                    }}>

                                                    <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }} >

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
                                                        item.LocationNo.slice(-1) == "P" ?
                                                            <BlinkBox
                                                                item={item}
                                                                key={item.LocationNo}
                                                                blinking={blinkingCompartments.includes(item.LocationNo)}
                                                                onPress={() => onPress(item)}
                                                                onLongPress={() => onLongPress(item)}
                                                                Navigate_To_Single_Compartment={() => {
                                                                    handleCompartmentClick(1);
                                                                }}>

                                                                <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }} >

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
                                                            <BlinkBox
                                                                item={item}
                                                                key={item.LocationNo}
                                                                blinking={blinkingCompartments.includes(item.LocationNo)}
                                                                onPress={() => onPress(item)}
                                                                style={{ height: '50%', width: '100%', }}
                                                                onLongPress={() => onLongPress(item)}
                                                                Navigate_To_Single_Compartment={() => {
                                                                    handleCompartmentClick(1);
                                                                }}>

                                                                <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }}>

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

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT1_Data()?.IsShowDoor) && Get_CPT1_Data()?.VAlign == "B" ?

                                <View style={{ height: '100%', width: Get_CPT1_Data()?.DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: Get_CPT1_Data()?.LeftMargin + "%" }}>

                                    <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                    <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                </View>

                                :
                                Get_CPT1_Data()?.Locations.map((item, index) => {
                                    return (
                                        <View key={index} style={{ height: '100%', width: item.RowArray != undefined && item.RowArray.length == 0 ? GetEmpty_RowArray(Get_CPT1_Data()) == 0 ? 20 : 10 : (parseInt('100%') - 0) / Get_CPT1_Data()?.NoOfColumns + "%" }}>

                                            {

                                                item.RowArray == undefined ?
                                                    check_true(item.IsDoor) ?
                                                        <View style={{ height: '100%', width: '100%', backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 }}>

                                                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                                            <Text style={{ fontSize: FontSize.Size9, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                                        </View>
                                                        :
                                                        <View />
                                                    :
                                                    item.RowArray.map((item) => {
                                                        return (

                                                            check_true(item.IsDoor) ?
                                                                <View style={{ height: '100%', width: '100%', backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 }}>

                                                                    <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                                                    <Text style={{ fontSize: FontSize.Size9, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                                                </View>
                                                                :
                                                                <View />

                                                        )
                                                    })
                                            }

                                        </View>
                                    )
                                })
                        }

                    </View>

                </TouchableOpacity>
            }

            <View style={{ height: '100%', width: '1%' }} />
 
        </View>

    )
}

export default connect()(Index);
