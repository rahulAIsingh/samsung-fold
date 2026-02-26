import { Text, TouchableOpacity, View, Image } from 'react-native';
import images from '../../../../Utility/Images';
import FontSize from '../../../../Utility/FontSize';
import * as colors from '../../../../Utility/Colors'

import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';

import * as Action from '../../../../Utility/Redux/actions';
import { connect, useDispatch, useSelector } from 'react-redux';
import BlinkBox from '../../../Component/BlinkBox';
import { Bg_color } from '../../../../Utility/Bg_color';

const Index = (props) => {
    const state = useSelector(state => state);
    const dispatch = useDispatch();

    const blinkingCompartments = useSelector(
        (state) => state.blinkingCompartments
    ); // ✅ directly from your reducer

    const { navigation, onPress, onLongPress } = props

    const Get_CPT5_Data = () => {
        return state.SelectedFlight[4];
    }

    const Get_CPT4_Data = () => {
        return state.SelectedFlight[3];
    }

    const Get_CPT3_Data = () => {
        return state.SelectedFlight[2];
    }

    const Get_CPT2_Data = () => {
        return state.SelectedFlight[1];
    }

    const Get_CPT1_Data = () => {
        return state.SelectedFlight[0];
    }

    const GetEmpty_RowArray = (value) => {

        let filter = value.Locations.filter((item) => item.RowArray.length == 0);

        return filter.length;

    }

    const check_false = (Value) => {
        return String(Value).toLowerCase() === "false";
    }

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    const Navigate_To_Single_Compartment = async () => {

        dispatch(Action.Set_Deck("Lower"));
        navigation.push("Cargo_SingleCompartment");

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

        <View style={{ width: "100%", marginTop: 0, height: '60%', flexDirection: 'row', alignItems: 'center' }}>

            <View style={{ width: '45%', height: '100%', marginLeft: '1%', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>

                <TouchableOpacity activeOpacity={1} onPress={() => {
                    props.dispatch(Action.SetSelectedCompartment(0));
                    Navigate_To_Single_Compartment()
                }} style={{ width: '30%', height: '100%', }}>

                    <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>CPT {Get_CPT1_Data().CompartmentNo}</Text>

                    </View >

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT1_Data().IsShowDoor) && Get_CPT1_Data().VAlign == "B" &&

                            <View style={{ height: '100%', width: Get_CPT1_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginRight: Get_CPT1_Data().LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                    <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT1_Data().IsShowDoor) && Get_CPT1_Data().PositionOfDoor == "Top" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT1_Data().Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: item.RowArray != undefined && item.RowArray.length == 0 ? GetEmpty_RowArray(Get_CPT1_Data()) == 0 ? 20 : 10 : (parseInt('100%') - 0) / Get_CPT1_Data().Locations.length + "%" }}>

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

                                                    <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }} >

                                                        <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>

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

                                                            <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }}>

                                                                {
                                                                    index == 0 &&
                                                                    <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>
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
                                                                            <Text numberOfLines={3} style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                    }

                                                                </View>

                                                                {
                                                                    index == 1 &&
                                                                    <Text style={{ marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>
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
                            check_true(Get_CPT1_Data().IsShowDoor) && Get_CPT1_Data().VAlign == "T" &&

                            <View style={{ height: '100%', width: Get_CPT1_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginRight: Get_CPT1_Data().LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>
                        }
                    </View>

                </TouchableOpacity>

                <TouchableOpacity activeOpacity={1}
                    onPress={() => {
                        props.dispatch(Action.SetSelectedCompartment(1));
                        Navigate_To_Single_Compartment()
                    }}
                    style={{ width: '70%', height: '100%', }}>

                    <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>CPT {Get_CPT2_Data().CompartmentNo}</Text>

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT2_Data().IsShowDoor) && Get_CPT2_Data().VAlign == "B" &&

                            <View style={{ height: '100%', width: Get_CPT2_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginRight: Get_CPT2_Data().LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                    <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT2_Data().IsShowDoor) && Get_CPT2_Data().PositionOfDoor == "Top" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT2_Data().Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT2_Data().Locations.length + "%" }}>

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

                                                    <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }} >

                                                        <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>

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
                                                                props.dispatch(Action.SetSelectedCompartment(1));
                                                                Navigate_To_Single_Compartment()
                                                            }}
                                                            blinking={blinkingCompartments.includes(item.LocationNo)} onPress={() => onPress(item)} style={{ height: '50%', width: '100%', }}>

                                                            <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }}>

                                                                {
                                                                    index == 0 &&
                                                                    <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>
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
                                                                            <Text numberOfLines={3} style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                    }

                                                                </View>

                                                                {
                                                                    index == 1 &&
                                                                    <Text style={{ marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>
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
                            check_true(Get_CPT2_Data().IsShowDoor) && Get_CPT2_Data().VAlign == "T" &&

                            <View style={{ height: '100%', width: Get_CPT2_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginRight: Get_CPT2_Data().LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                </TouchableOpacity>

            </View>

            <View style={{ width: '40%', height: '100%', marginLeft: '1%', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>

                <TouchableOpacity activeOpacity={1} onPress={() => {
                    props.dispatch(Action.SetSelectedCompartment(2));
                    Navigate_To_Single_Compartment()
                }} style={{ width: '70%', height: '100%', }}>

                    <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>CPT {Get_CPT3_Data().CompartmentNo}</Text>

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT3_Data().IsShowDoor) && Get_CPT3_Data().VAlign == "B" &&

                            <View style={{ height: '100%', width: Get_CPT3_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginRight: Get_CPT3_Data().LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                    <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT3_Data().IsShowDoor) && Get_CPT3_Data().PositionOfDoor == "Top" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT3_Data().Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT3_Data().Locations.length + "%" }}>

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

                                                    <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }} >

                                                        <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>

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

                                                            <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }}>

                                                                {
                                                                    index == 0 &&
                                                                    <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>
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
                                                                            <Text numberOfLines={3} style={{ fontSize: FontSize.Size10, fontWeight: '400', textAlign: 'center', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                    }

                                                                </View>

                                                                {
                                                                    index == 1 &&
                                                                    <Text style={{ marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>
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
                            check_true(Get_CPT3_Data().IsShowDoor) && Get_CPT3_Data().VAlign == "T" &&

                            <View style={{ height: '100%', width: Get_CPT3_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginRight: Get_CPT3_Data().LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                </TouchableOpacity>

                <TouchableOpacity activeOpacity={1} onPress={() => {
                    props.dispatch(Action.SetSelectedCompartment(3));
                    Navigate_To_Single_Compartment()
                }} style={{ width: '30%', height: '100%', }}>

                    <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>CPT {Get_CPT4_Data().CompartmentNo}</Text>

                    </View>

                    <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        {
                            check_true(Get_CPT4_Data().IsShowDoor) && Get_CPT4_Data().VAlign == "B" &&

                            <View style={{ height: '100%', width: Get_CPT4_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginRight: Get_CPT4_Data().LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                    <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT4_Data().IsShowDoor) && Get_CPT4_Data().PositionOfDoor == "Top" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                        {
                            Get_CPT4_Data().Locations.map((item, index) => {
                                return (
                                    <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Get_CPT4_Data().Locations.length + "%" }}>

                                        {

                                            item.RowArray == undefined ?
                                                <BlinkBox item={item}
                                                    onLongPress={() => onLongPress(item)}
                                                    Navigate_To_Single_Compartment={() => {
                                                        props.dispatch(Action.SetSelectedCompartment(3));
                                                        Navigate_To_Single_Compartment()
                                                    }}
                                                    blinking={blinkingCompartments.includes(item.LocationNo)} onPress={() => onPress(item)}>

                                                    <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }} >

                                                        <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>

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

                                                            <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }}>

                                                                {
                                                                    index == 0 &&
                                                                    <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>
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
                                                                            <Text numberOfLines={3} style={{ fontSize: FontSize.Size9, fontWeight: '400', textAlign: 'center', color: check_true(item.IsCheckFlag) ? colors.CheckList : colors.black, }}>{item.Remarks}</Text>
                                                                    }

                                                                </View>

                                                                {
                                                                    index == 1 &&
                                                                    <Text style={{ marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>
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
                            check_true(Get_CPT4_Data().IsShowDoor) && Get_CPT4_Data().VAlign == "T" &&

                            <View style={{ height: '100%', width: Get_CPT4_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginRight: Get_CPT4_Data().LeftMargin + "%" }}>

                                <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                            </View>

                        }

                    </View>

                </TouchableOpacity>

            </View>

            <TouchableOpacity activeOpacity={1} onPress={() => {
                props.dispatch(Action.SetSelectedCompartment(4));
                Navigate_To_Single_Compartment()
            }} style={{ width: '11%', height: '100%', marginLeft: '1%', marginRight: '1%', alignItems: 'center', }}>

                <View style={{ width: '100%', paddingVertical: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primaryopacity77, borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder }}>

                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>CPT {Get_CPT5_Data().CompartmentNo}</Text>

                </View>

                <View style={{ width: "100%", height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                    {
                        check_true(Get_CPT5_Data().IsShowDoor) && Get_CPT5_Data().VAlign == "B" &&

                        <View style={{ height: '100%', width: Get_CPT5_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginRight: Get_CPT5_Data().LeftMargin + "%" }}>

                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                            <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                        </View>

                    }

                </View>

                <View style={{ width: '100%', height: '70%', marginTop: check_true(Get_CPT5_Data().IsShowDoor) && Get_CPT5_Data().PositionOfDoor == "Top" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0)' }}>

                    {
                        Get_CPT5_Data().Locations.map((item, index) => {
                            return (
                                <View key={index} style={{ height: '100%', width: item.RowArray != undefined && item.RowArray.length == 0 ? GetEmpty_RowArray(Get_CPT5_Data()) == 0 ? 20 : 10 : parseInt('100%') / Get_CPT5_Data().Locations.length }}>

                                    {

                                        item.RowArray == undefined ?
                                            <BlinkBox item={item}
                                                onLongPress={() => onLongPress(item)}
                                                Navigate_To_Single_Compartment={() => {
                                                    props.dispatch(Action.SetSelectedCompartment(4));
                                                    Navigate_To_Single_Compartment()
                                                }}
                                                blinking={false} onPress={() => onPress(item)}>

                                                <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderRadius: 5, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }} >

                                                    <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>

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

                                                        <View key={item.LocationNo} style={{ height: '100%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, borderWidth: OldValue(item) ? 1.5 : 1, borderColor: OldValue(item) ? colors.FinalReadback : colors.InputBorder, backgroundColor: Bg_color(state, "", item), }}>

                                                            {
                                                                index == 0 &&
                                                                <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>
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
                                                                <Text style={{ marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>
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
                        check_true(Get_CPT5_Data().IsShowDoor) && Get_CPT5_Data().VAlign == "T" &&

                        <View style={{ height: '100%', width: Get_CPT5_Data().DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginRight: Get_CPT5_Data().LeftMargin + "%" }}>

                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                            <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                        </View>

                    }

                </View>

            </TouchableOpacity>

        </View>

    )
}

export default connect()(Index);
