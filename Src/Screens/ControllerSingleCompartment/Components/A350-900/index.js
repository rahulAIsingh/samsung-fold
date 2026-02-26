import { Text, TouchableOpacity, View, Dimensions, Image , useWindowDimensions} from 'react-native';
import images from '../../../../Utility/Images';
import FontSize from '../../../../Utility/FontSize';
import * as colors from '../../../../Utility/Colors'

import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';

const {width: screenWidth} = useWindowDimensions();
import { connect, useSelector } from 'react-redux';

const Index = (props) => {
    const state = useSelector(state => state);

    const { RefreshOnChange, DynamicJsonData, ClickOn_CameraIcon, Select, Selected, setSelectedPallet, setShowSettings, setInfoPopupTitle, setShowInfoPopup, setInfoPopupHeading, rolename } = props


    // For pallete

    const Get_CPT1_Pallete = (value) => {

        return state.SelectedFlight[0].Pallets.find((item) => item.LocationNo == value);

    }

    const Get_CPT2_Pallete = (value) => {

        return state.SelectedFlight[1].Pallets.find((item) => item.LocationNo == value);

    }

    const Get_CPT3_Pallete = (value) => {

        return state.SelectedFlight[2].Pallets.find((item) => item.LocationNo == value);

    }

    const Get_CPT4_Pallete = (value) => {

        return state.SelectedFlight[3].Pallets.find((item) => item.LocationNo == value);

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


    return (

        <View key={RefreshOnChange} style={{ width: '97%', marginTop: 10, alignSelf: 'center', height: '50%', }}>

            {
                DynamicJsonData.CompartmentNo == 5 &&
                <View style={{ width: (screenWidth - 50), height: '10%', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' }}>

                    <View style={{ height: '100%', width: (screenWidth - 50) / (DynamicJsonData.NoOfColumns == 1 ? 2 : DynamicJsonData.NoOfColumns), backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', }}>

                        <Image source={images.Door} style={{ height: 15, width: 10, }} />

                        <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                    </View>

                </View>

            }

            <View style={{ width: '100%', height: '80%', marginTop: DynamicJsonData.IsShowDoor && DynamicJsonData.PositionOfDoor == "Top" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0)' }}>

                {
                    DynamicJsonData.Locations.map((item, index) => {
                        return (

                            <View key={index} style={{ height: '100%', width: (screenWidth - 50) / DynamicJsonData.NoOfColumns }}>

                                {

                                    item.RowArray == undefined ?
                                        <TouchableOpacity key={item.LocationNo} activeOpacity={1} onPress={() => { Select(item) }} style={{
                                            height: '100%', width: '100%', borderRadius: 5,
                                            backgroundColor: check_false(item.IsLoaded) ? colors.LockingBG : colors.Locking_SeatBG,

                                            borderWidth: Selected == item.LocationNo ? 2 : OldValue(item) ? 1.5 : 1, borderColor: Selected == item.LocationNo ? colors.red : OldValue(item) ? colors.FinalReadback : colors.InputBorder,
                                        }} >

                                            <Text style={{ position: 'absolute', top: 2, left: 2, zIndex: 1, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                            <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                {
                                                    item.Remarks.length == 1 ?
                                                        <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                        :
                                                        <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                }

                                            </View>

                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', top: 5, right: 5, zIndex: 1 }}>

                                                {
                                                    check_true(item.IsLocked) &&

                                                    <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 5, marginVertical: 0 }} />
                                                }

                                                {
                                                    item.LocationImage.length > 5 &&
                                                    <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(item) }} style={{ paddingVertical: 5 }}>
                                                        <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                    </TouchableOpacity>
                                                }

                                                {
                                                    !state.Edit_LIR ? null :
                                                        (item.Remarks.length > 0) &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                            setSelectedPallet(item.LocationNo);
                                                            setShowSettings(true)
                                                        }} style={{ alignSelf: 'flex-start' }}>
                                                            <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 0 }} />
                                                        </TouchableOpacity>
                                                }

                                            </View>

                                            {OldValue(item) &&
                                                <TouchableOpacity
                                                    onPress={() => {
                                                        setInfoPopupTitle(item)
                                                        setShowInfoPopup(true)
                                                        setInfoPopupHeading("Old Value")
                                                    }} activeOpacity={0.9} style={{ paddingHorizontal: 10, paddingVertical: 4, position: 'absolute', bottom: 0, right: 0, zIndex: 1, justifyContent: 'center', alignItems: 'center', }}>
                                                    <Entypo name='info-with-circle' size={FontSize.Size18} color={colors.black} />
                                                </TouchableOpacity>}

                                        </TouchableOpacity>
                                        :
                                        item.RowArray.map((item, index) => {
                                            return (
                                                <TouchableOpacity key={item.LocationNo} activeOpacity={1} onPress={() => { Select(item) }} style={{
                                                    height: '50%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0,
                                                    backgroundColor: check_false(item.IsLoaded) ? colors.LockingBG : colors.Locking_SeatBG,

                                                    borderWidth: Selected == item.LocationNo ? 2 : OldValue(item) ? 1.5 : 1, borderColor: Selected == item.LocationNo ? colors.red : OldValue(item) ? colors.FinalReadback : colors.InputBorder,
                                                }}>

                                                    {
                                                        index == 0 &&
                                                        <Text style={{ position: 'absolute', top: 2, left: 2, zIndex: 1, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                    }

                                                    <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                        {
                                                            item.Remarks.length == 1 ?
                                                                <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                                :
                                                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                        }

                                                    </View>

                                                    <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', top: 5, right: 5, zIndex: 1 }}>

                                                        {
                                                            check_true(item.IsLocked) &&

                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 5, marginVertical: 0 }} />
                                                        }

                                                        {
                                                            item.LocationImage.length > 5 &&
                                                            <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(item) }} style={{ paddingVertical: 0 }}>
                                                                <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                            </TouchableOpacity>
                                                        }

                                                        {
                                                            !state.Edit_LIR ? null :
                                                                (item.Remarks.length > 0) &&
                                                                <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                    setSelectedPallet(item.LocationNo);
                                                                    setShowSettings(true)
                                                                }} style={{ alignSelf: 'flex-start' }}>
                                                                    <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 0 }} />
                                                                </TouchableOpacity>
                                                        }

                                                    </View>

                                                    {OldValue(item) &&
                                                        <TouchableOpacity
                                                            onPress={() => {
                                                                setInfoPopupTitle(item)
                                                                setInfoPopupHeading("Old Value")
                                                                setShowInfoPopup(true)
                                                            }} activeOpacity={0.9} style={{ paddingHorizontal: 10, paddingVertical: 4, position: 'absolute', bottom: 0, right: 0, zIndex: 1, justifyContent: 'center', alignItems: 'center', }}>
                                                            <Entypo name='info-with-circle' size={FontSize.Size18} color={colors.black} />
                                                        </TouchableOpacity>}

                                                    {
                                                        index == 1 &&
                                                        <Text style={{ position: 'absolute', bottom: 2, left: 2, zIndex: 1, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                    }

                                                </TouchableOpacity>
                                            )
                                        })
                                }

                            </View>
                        )
                    })
                }

                {
                    DynamicJsonData.Pallets.length != 0 &&

                    <View style={{ height: '100%', position: 'absolute', zIndex: 1, alignItems: 'center', flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0)', right: 10 }}>

                        {state.SelectedCompartmentIndex == 0 && <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                            {
                                Get_CPT1_Pallete("13P") != undefined &&

                                <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{
                                    height: "75%", width: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) - 0, borderRadius: 5, position: 'absolute', zIndex: 1, right: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) * 1.67,
                                    backgroundColor: colors.white,
                                    borderWidth: Selected == Get_CPT1_Pallete("13P").LocationNo ? 2 : OldValue(Get_CPT1_Pallete("13P")) ? 1.5 : 1, borderColor: Selected == Get_CPT1_Pallete("13P").LocationNo ? colors.red : OldValue(Get_CPT1_Pallete("13P")) ? colors.FinalReadback : colors.InputBorder,
                                }}>

                                    <View style={{ height: "100%", width: "100%", backgroundColor: Selected == Get_CPT1_Pallete("13P").LocationNo ? colors.SelectedHighlight : check_false(Get_CPT1_Pallete("13P").IsLoaded) ? colors.LockingBG : colors.Locking_SeatBG }} >

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                            <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT1_Pallete("13P").LocationNo}</Text>
                                            {(rolename == "Controller" && Get_CPT1_Pallete("13P").Remarks.length >= 1) &&


                                                <View style={{ flexDirection: 'row' }}>

                                                    {check_true(Get_CPT1_Pallete("13P").IsLocked) &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                        }} style={{ alignSelf: 'flex-start' }}>

                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                        </TouchableOpacity>

                                                    }

                                                    {
                                                        Get_CPT1_Pallete("13P").LocationImage.length > 5 &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(Get_CPT1_Pallete("13P")) }} style={{ paddingVertical: 5 }}>
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                        </TouchableOpacity>
                                                    }

                                                    {
                                                        !state.Edit_LIR ? null :
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                setSelectedPallet("13P");
                                                                setShowSettings(true)
                                                            }} style={{ alignSelf: 'flex-start' }}>


                                                                <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                            </TouchableOpacity>

                                                    }

                                                </View>


                                            }
                                        </View>
                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                            {
                                                Get_CPT1_Pallete("13P").Remarks.length == 1 ?
                                                    <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{Get_CPT1_Pallete("13P").Remarks}</Text>
                                                    :
                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT1_Pallete("13P").Remarks}</Text>
                                            }

                                        </View>

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                                            {OldValue(Get_CPT1_Pallete("13P")) &&
                                                <TouchableOpacity activeOpacity={1} onPress={() => {

                                                    setInfoPopupTitle(Get_CPT1_Pallete("13P"))
                                                    setInfoPopupHeading("Old Value")
                                                    setShowInfoPopup(true)
                                                }} style={{ alignSelf: 'flex-start' }}>

                                                    <Entypo name='info-with-circle' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                </TouchableOpacity>

                                            }

                                        </View>

                                    </View>

                                </TouchableOpacity>

                            }

                            {
                                Get_CPT1_Pallete("12P") != undefined &&

                                <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{
                                    height: "75%", width: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) - 0, borderRadius: 5, position: 'absolute', zIndex: 1, right: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) * 1,
                                    backgroundColor: colors.white,
                                    borderWidth: Selected == Get_CPT1_Pallete("12P").LocationNo ? 2 : OldValue(Get_CPT1_Pallete("12P")) ? 1.5 : 1, borderColor: Selected == Get_CPT1_Pallete("12P").LocationNo ? colors.red : OldValue(Get_CPT1_Pallete("12P")) ? colors.FinalReadback : colors.InputBorder,
                                }}>

                                    <View style={{ height: "100%", width: "100%", backgroundColor: Selected == Get_CPT1_Pallete("12P").LocationNo ? colors.SelectedHighlight : check_false(Get_CPT1_Pallete("12P").IsLoaded) ? colors.LockingBG : colors.Locking_SeatBG }} >

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                            <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT1_Pallete("12P").LocationNo}</Text>
                                            {(rolename == "Controller" && Get_CPT1_Pallete("12P").Remarks.length >= 1) &&


                                                <View style={{ flexDirection: 'row' }}>

                                                    {check_true(Get_CPT1_Pallete("12P").IsLocked) &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                        }} style={{ alignSelf: 'flex-start' }}>

                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                        </TouchableOpacity>

                                                    }

                                                    {
                                                        Get_CPT1_Pallete("12P").LocationImage.length > 5 &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(Get_CPT1_Pallete("12P")) }} style={{ paddingVertical: 5 }}>
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                        </TouchableOpacity>
                                                    }

                                                    {
                                                        !state.Edit_LIR ? null :
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                setSelectedPallet("12P");
                                                                setShowSettings(true)
                                                            }} style={{ alignSelf: 'flex-start' }}>

                                                                <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                            </TouchableOpacity>

                                                    }
                                                </View>

                                            }
                                        </View>
                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                            {
                                                Get_CPT1_Pallete("12P").Remarks.length == 1 ?
                                                    <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{Get_CPT1_Pallete("12P").Remarks}</Text>
                                                    :
                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT1_Pallete("12P").Remarks}</Text>
                                            }

                                        </View>

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <View style={{ marginBottom: 3, flexDirection: 'row', alignSelf: 'flex-end' }}>

                                                <Text style={{ textAlign: 'center', marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}></Text>
                                            </View>
                                            {OldValue(Get_CPT1_Pallete("12P")) &&
                                                <TouchableOpacity activeOpacity={1} onPress={() => {

                                                    setInfoPopupTitle(Get_CPT1_Pallete("12P"))
                                                    setShowInfoPopup(true)
                                                    setInfoPopupHeading("Old Value")
                                                }} style={{ alignSelf: 'flex-start' }}>

                                                    <Entypo name='info-with-circle' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                </TouchableOpacity>

                                            }

                                        </View>

                                    </View>

                                </TouchableOpacity>

                            }

                            {
                                Get_CPT1_Pallete("11P") != undefined &&

                                <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{
                                    height: "75%", width: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) - 0, borderRadius: 5, position: 'absolute', zIndex: 1, right: 0,

                                    backgroundColor: colors.white,
                                    borderWidth: Selected == Get_CPT1_Pallete("11P").LocationNo ? 2 : OldValue(Get_CPT1_Pallete("11P")) ? 1.5 : 1, borderColor: Selected == Get_CPT1_Pallete("11P").LocationNo ? colors.red : OldValue(Get_CPT1_Pallete("11P")) ? colors.FinalReadback : colors.InputBorder,
                                }}>

                                    <View style={{ height: "100%", width: "100%", backgroundColor: Selected == Get_CPT1_Pallete("11P").LocationNo ? colors.SelectedHighlight : check_false(Get_CPT1_Pallete("11P").IsLoaded) ? colors.LockingBG : colors.Locking_SeatBG }} >
                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                            <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT1_Pallete("11P").LocationNo}</Text>
                                            {(rolename == "Controller" && Get_CPT1_Pallete("11P").Remarks.length >= 1) &&
                                                <View style={{ flexDirection: 'row' }}>

                                                    {check_true(Get_CPT1_Pallete("11P").IsLocked) &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                        }} style={{ alignSelf: 'flex-start' }}>

                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                        </TouchableOpacity>

                                                    }

                                                    {
                                                        Get_CPT1_Pallete("11P").LocationImage.length > 5 &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(Get_CPT1_Pallete("11P")) }} style={{ paddingVertical: 5 }}>
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                        </TouchableOpacity>
                                                    }

                                                    {
                                                        !state.Edit_LIR ? null :
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                setSelectedPallet("11P");
                                                                setShowSettings(true)
                                                            }} style={{ alignSelf: 'flex-start' }}>

                                                                <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                            </TouchableOpacity>

                                                    }
                                                </View>
                                            }
                                        </View>

                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                            {
                                                Get_CPT1_Pallete("11P").Remarks.length == 1 ?
                                                    <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{Get_CPT1_Pallete("11P").Remarks}</Text>
                                                    :
                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT1_Pallete("11P").Remarks}</Text>
                                            }

                                        </View>

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <View style={{ marginBottom: 3, flexDirection: 'row', alignSelf: 'flex-end' }}>

                                                <Text style={{ textAlign: 'center', marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}></Text>
                                            </View>
                                            {OldValue(Get_CPT1_Pallete("11P")) &&
                                                <TouchableOpacity activeOpacity={1} onPress={() => {

                                                    setInfoPopupTitle(Get_CPT1_Pallete("11P"))
                                                    setShowInfoPopup(true)
                                                    setInfoPopupHeading("Old Value")
                                                }} style={{ alignSelf: 'flex-start' }}>

                                                    <Entypo name='info-with-circle' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                </TouchableOpacity>

                                            }

                                        </View>

                                    </View>

                                </TouchableOpacity>

                            }

                        </View>}

                        {state.SelectedCompartmentIndex == 1 && <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                            {
                                Get_CPT2_Pallete("24P") != undefined &&
                                <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{
                                    height: "75%", width: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) - 0, borderRadius: 5, position: 'absolute', zIndex: 1, right: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) * 3,
                                    backgroundColor: colors.white,
                                    borderWidth: Selected == Get_CPT2_Pallete("24P").LocationNo ? 2 : OldValue(Get_CPT2_Pallete("24P")) ? 1.5 : 1, borderColor: Selected == Get_CPT2_Pallete("24P").LocationNo ? colors.red : OldValue(Get_CPT2_Pallete("24P")) ? colors.FinalReadback : colors.InputBorder,
                                }}>

                                    <View style={{ height: "100%", width: "100%", backgroundColor: Selected == Get_CPT2_Pallete("24P").LocationNo ? colors.SelectedHighlight : check_false(Get_CPT2_Pallete("24P").IsLoaded) ? colors.LockingBG : colors.Locking_SeatBG }} >

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                            <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT2_Pallete("24P").LocationNo}</Text>
                                            {(rolename == "Controller" && Get_CPT2_Pallete("24P").Remarks.length >= 1) &&

                                                <>
                                                    <View style={{ flexDirection: 'row' }}>

                                                        {check_true(Get_CPT2_Pallete("24P").IsLocked) &&
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                            }} style={{ alignSelf: 'flex-start' }}>

                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                            </TouchableOpacity>

                                                        }

                                                        {
                                                            Get_CPT2_Pallete("24P").LocationImage.length > 5 &&
                                                            <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(Get_CPT2_Pallete("24P")) }} style={{ paddingVertical: 5 }}>
                                                                <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                            </TouchableOpacity>
                                                        }

                                                        {
                                                            !state.Edit_LIR ? null :
                                                                <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                    setSelectedPallet("24P");
                                                                    setShowSettings(true)
                                                                }} style={{ alignSelf: 'flex-start' }}>

                                                                    <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                                </TouchableOpacity>

                                                        }
                                                    </View>

                                                </>

                                            }
                                        </View>
                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                            {
                                                Get_CPT2_Pallete("24P").Remarks.length == 1 ?
                                                    <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{Get_CPT2_Pallete("24P").Remarks}</Text>
                                                    :
                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT2_Pallete("24P").Remarks}</Text>
                                            }

                                        </View>
                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <View style={{ marginBottom: 3, flexDirection: 'row', alignSelf: 'flex-end' }}>

                                                <Text style={{ textAlign: 'center', marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}></Text>
                                            </View>
                                            {OldValue(Get_CPT2_Pallete("24P")) &&
                                                <TouchableOpacity activeOpacity={1} onPress={() => {

                                                    setInfoPopupTitle(Get_CPT2_Pallete("24P"))
                                                    setInfoPopupHeading("Old Value")
                                                    setShowInfoPopup(true)
                                                }} style={{ alignSelf: 'flex-start' }}>

                                                    <Entypo name='info-with-circle' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                </TouchableOpacity>

                                            }

                                        </View>


                                    </View>

                                </TouchableOpacity>

                            }

                            {
                                Get_CPT2_Pallete("23P") != undefined &&
                                <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{
                                    height: "75%", width: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) - 0, borderRadius: 5, position: 'absolute', zIndex: 1, right: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) * 2,
                                    backgroundColor: colors.white,

                                    borderWidth: Selected == Get_CPT2_Pallete("23P").LocationNo ? 2 : OldValue(Get_CPT2_Pallete("23P")) ? 1.5 : 1, borderColor: Selected == Get_CPT2_Pallete("23P").LocationNo ? colors.red : OldValue(Get_CPT2_Pallete("23P")) ? colors.FinalReadback : colors.InputBorder,
                                }}>

                                    <View style={{ height: "100%", width: "100%", backgroundColor: Selected == Get_CPT2_Pallete("23P").LocationNo ? colors.SelectedHighlight : check_false(Get_CPT2_Pallete("23P").IsLoaded) ? colors.LockingBG : colors.Locking_SeatBG }} >

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                            <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT2_Pallete("23P").LocationNo}</Text>
                                            {(rolename == "Controller" && Get_CPT2_Pallete("23P").Remarks.length >= 1) &&
                                                <View style={{ flexDirection: 'row' }}>

                                                    {check_true(Get_CPT2_Pallete("23P").IsLocked) &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                        }} style={{ alignSelf: 'flex-start' }}>

                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                        </TouchableOpacity>

                                                    }

                                                    {
                                                        Get_CPT2_Pallete("23P").LocationImage.length > 5 &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(Get_CPT2_Pallete("23P")) }} style={{ paddingVertical: 5 }}>
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                        </TouchableOpacity>
                                                    }

                                                    {
                                                        !state.Edit_LIR ? null :
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                setSelectedPallet("23P");
                                                                setShowSettings(true)
                                                            }} style={{ alignSelf: 'flex-start' }}>

                                                                <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                            </TouchableOpacity>

                                                    }
                                                </View>


                                            }
                                        </View>
                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                            {
                                                Get_CPT2_Pallete("23P").Remarks.length == 1 ?
                                                    <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{Get_CPT2_Pallete("23P").Remarks}</Text>
                                                    :
                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT2_Pallete("23P").Remarks}</Text>
                                            }

                                        </View>
                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <View style={{ marginBottom: 3, flexDirection: 'row', alignSelf: 'flex-end' }}>

                                                <Text style={{ textAlign: 'center', marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}></Text>
                                            </View>
                                            {OldValue(Get_CPT2_Pallete("23P")) &&
                                                <TouchableOpacity activeOpacity={1} onPress={() => {

                                                    setInfoPopupTitle(Get_CPT2_Pallete("23P"))
                                                    setInfoPopupHeading("Old Value")
                                                    setShowInfoPopup(true)
                                                }} style={{ alignSelf: 'flex-start' }}>

                                                    <Entypo name='info-with-circle' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                </TouchableOpacity>

                                            }

                                        </View>


                                    </View>

                                </TouchableOpacity>

                            }

                            {
                                Get_CPT2_Pallete("22P") != undefined &&
                                <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{
                                    height: "75%", width: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) - 0, borderRadius: 5, position: 'absolute', zIndex: 1, right: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) * 1,
                                    backgroundColor: colors.white,
                                    borderWidth: Selected == Get_CPT2_Pallete("22P").LocationNo ? 2 : OldValue(Get_CPT2_Pallete("22P")) ? 1.5 : 1, borderColor: Selected == Get_CPT2_Pallete("22P").LocationNo ? colors.red : OldValue(Get_CPT2_Pallete("22P")) ? colors.FinalReadback : colors.InputBorder,
                                }}>

                                    <View style={{ height: "100%", width: "100%", backgroundColor: Selected == Get_CPT2_Pallete("22P").LocationNo ? colors.SelectedHighlight : check_false(Get_CPT2_Pallete("22P").IsLoaded) ? colors.LockingBG : colors.Locking_SeatBG }} >

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                            <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT2_Pallete("22P").LocationNo}</Text>
                                            {(rolename == "Controller" && Get_CPT2_Pallete("22P").Remarks.length >= 1) &&

                                                <View style={{ flexDirection: 'row' }}>

                                                    {check_true(Get_CPT2_Pallete("22P").IsLocked) &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                        }} style={{ alignSelf: 'flex-start' }}>

                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                        </TouchableOpacity>

                                                    }

                                                    {
                                                        Get_CPT2_Pallete("22P").LocationImage.length > 5 &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(Get_CPT2_Pallete("22P")) }} style={{ paddingVertical: 5 }}>
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                        </TouchableOpacity>
                                                    }

                                                    {
                                                        !state.Edit_LIR ? null :
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                setSelectedPallet("22P");
                                                                setShowSettings(true)
                                                            }} style={{ alignSelf: 'flex-start' }}>

                                                                <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                            </TouchableOpacity>

                                                    }
                                                </View>

                                            }
                                        </View>
                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                            {
                                                Get_CPT2_Pallete("22P").Remarks.length == 1 ?
                                                    <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{Get_CPT2_Pallete("22P").Remarks}</Text>
                                                    :
                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT2_Pallete("22P").Remarks}</Text>
                                            }

                                        </View>

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <View style={{ marginBottom: 3, flexDirection: 'row', alignSelf: 'flex-end' }}>

                                                <Text style={{ textAlign: 'center', marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}></Text>
                                            </View>
                                            {OldValue(Get_CPT2_Pallete("22P")) &&
                                                <TouchableOpacity activeOpacity={1} onPress={() => {

                                                    setInfoPopupTitle(Get_CPT2_Pallete("22P"))
                                                    setShowInfoPopup(true)
                                                    setInfoPopupHeading("Old Value")
                                                }} style={{ alignSelf: 'flex-start' }}>

                                                    <Entypo name='info-with-circle' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                </TouchableOpacity>

                                            }

                                        </View>


                                    </View>

                                </TouchableOpacity>

                            }

                            {
                                Get_CPT2_Pallete("21P") != undefined &&
                                <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{
                                    height: "75%", width: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) - 0, borderRadius: 5, position: 'absolute', zIndex: 1, right: 0,
                                    backgroundColor: colors.white,
                                    borderWidth: Selected == Get_CPT2_Pallete("21P").LocationNo ? 2 : OldValue(Get_CPT2_Pallete("21P")) ? 1.5 : 1, borderColor: Selected == Get_CPT2_Pallete("21P").LocationNo ? colors.red : OldValue(Get_CPT2_Pallete("21P")) ? colors.FinalReadback : colors.InputBorder,
                                }}>

                                    <View style={{ height: "100%", width: "100%", backgroundColor: Selected == Get_CPT2_Pallete("21P").LocationNo ? colors.SelectedHighlight : check_false(Get_CPT2_Pallete("21P").IsLoaded) ? colors.LockingBG : colors.Locking_SeatBG }} >

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                            <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT2_Pallete("21P").LocationNo}</Text>
                                            {(rolename == "Controller" && Get_CPT2_Pallete("21P").Remarks.length >= 1) &&

                                                <View style={{ flexDirection: 'row' }}>

                                                    {check_true(Get_CPT2_Pallete("21P").IsLocked) &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                        }} style={{ alignSelf: 'flex-start' }}>

                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                        </TouchableOpacity>

                                                    }

                                                    {
                                                        Get_CPT2_Pallete("21P").LocationImage.length > 5 &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(Get_CPT2_Pallete("21P")) }} style={{ paddingVertical: 5 }}>
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                        </TouchableOpacity>
                                                    }

                                                    {
                                                        !state.Edit_LIR ? null :
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                setSelectedPallet("21P");
                                                                setShowSettings(true)
                                                            }} style={{ alignSelf: 'flex-start' }}>

                                                                <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                            </TouchableOpacity>

                                                    }
                                                </View>

                                            }
                                        </View>
                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                            {
                                                Get_CPT2_Pallete("21P").Remarks.length == 1 ?
                                                    <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{Get_CPT2_Pallete("21P").Remarks}</Text>
                                                    :
                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT2_Pallete("21P").Remarks}</Text>
                                            }

                                        </View>

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <View style={{ marginBottom: 3, flexDirection: 'row', alignSelf: 'flex-end' }}>

                                                <Text style={{ textAlign: 'center', marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}></Text>
                                            </View>
                                            {OldValue(Get_CPT2_Pallete("21P")) &&
                                                <TouchableOpacity activeOpacity={1} onPress={() => {

                                                    setInfoPopupTitle(Get_CPT2_Pallete("21P"))
                                                    setInfoPopupHeading("Old Value")
                                                    setShowInfoPopup(true)
                                                }} style={{ alignSelf: 'flex-start' }}>

                                                    <Entypo name='info-with-circle' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                </TouchableOpacity>

                                            }

                                        </View>


                                    </View>

                                </TouchableOpacity>

                            }

                        </View>}

                        {state.SelectedCompartmentIndex == 2 && <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                            {
                                Get_CPT3_Pallete("32P") != undefined &&
                                <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{
                                    height: "75%", width: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) - 0, borderRadius: 5, position: 'absolute', zIndex: 1, right: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) * 1,
                                    backgroundColor: colors.white,
                                    borderWidth: Selected == Get_CPT3_Pallete("32P").LocationNo ? 2 : OldValue(Get_CPT3_Pallete("32P")) ? 1.5 : 1, borderColor: Selected == Get_CPT3_Pallete("32P").LocationNo ? colors.red : OldValue(Get_CPT3_Pallete("32P")) ? colors.FinalReadback : colors.InputBorder,
                                }}>

                                    <View style={{ height: "100%", width: "100%", backgroundColor: Selected == Get_CPT3_Pallete("32P").LocationNo ? colors.SelectedHighlight : check_false(Get_CPT3_Pallete("32P").IsLoaded) ? colors.LockingBG : colors.Locking_SeatBG }} >

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                            <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT3_Pallete("32P").LocationNo}</Text>
                                            {(rolename == "Controller" && Get_CPT3_Pallete("32P").Remarks.length >= 1) &&


                                                <View style={{ flexDirection: 'row' }}>

                                                    {check_true(Get_CPT3_Pallete("32P").IsLocked) &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                        }} style={{ alignSelf: 'flex-start' }}>

                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                        </TouchableOpacity>

                                                    }

                                                    {
                                                        Get_CPT3_Pallete("32P").LocationImage.length > 5 &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(Get_CPT3_Pallete("32P")) }} style={{ paddingVertical: 5 }}>
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                        </TouchableOpacity>
                                                    }

                                                    {
                                                        !state.Edit_LIR ? null :
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                setSelectedPallet("32P");
                                                                setShowSettings(true)
                                                            }} style={{ alignSelf: 'flex-start' }}>

                                                                <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                            </TouchableOpacity>

                                                    }
                                                </View>

                                            }
                                        </View>
                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                            {
                                                Get_CPT3_Pallete("32P").Remarks.length == 1 ?
                                                    <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{Get_CPT3_Pallete("32P").Remarks}</Text>
                                                    :
                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT3_Pallete("32P").Remarks}</Text>
                                            }

                                        </View>

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <View style={{ marginBottom: 3, flexDirection: 'row', alignSelf: 'flex-end' }}>

                                                <Text style={{ textAlign: 'center', marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}></Text>
                                            </View>
                                            {OldValue(Get_CPT3_Pallete("32P")) &&
                                                <TouchableOpacity activeOpacity={1} onPress={() => {

                                                    setInfoPopupTitle(Get_CPT3_Pallete("32P"))
                                                    setInfoPopupHeading("Old Value")
                                                    setShowInfoPopup(true)
                                                }} style={{ alignSelf: 'flex-start' }}>

                                                    <Entypo name='info-with-circle' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                </TouchableOpacity>

                                            }

                                        </View>

                                    </View>

                                </TouchableOpacity>

                            }

                            {
                                Get_CPT3_Pallete("31P") != undefined &&
                                <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{
                                    height: "75%", width: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) - 0, borderRadius: 5, position: 'absolute', zIndex: 1, right: 0,
                                    backgroundColor: colors.white,
                                    borderWidth: Selected == Get_CPT3_Pallete("31P").LocationNo ? 2 : OldValue(Get_CPT3_Pallete("31P")) ? 1.5 : 1, borderColor: Selected == Get_CPT3_Pallete("31P").LocationNo ? colors.red : OldValue(Get_CPT3_Pallete("31P")) ? colors.FinalReadback : colors.InputBorder,
                                }}>

                                    <View style={{ height: "100%", width: "100%", backgroundColor: Selected == Get_CPT3_Pallete("31P").LocationNo ? colors.SelectedHighlight : check_false(Get_CPT3_Pallete("31P").IsLoaded) ? colors.LockingBG : colors.Locking_SeatBG }} >

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                            <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT3_Pallete("31P").LocationNo}</Text>
                                            {(rolename == "Controller" && Get_CPT3_Pallete("31P").Remarks.length >= 1) &&

                                                <View style={{ flexDirection: 'row' }}>

                                                    {check_true(Get_CPT3_Pallete("31P").IsLocked) &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                        }} style={{ alignSelf: 'flex-start' }}>

                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                        </TouchableOpacity>

                                                    }

                                                    {
                                                        Get_CPT3_Pallete("31P").LocationImage.length > 5 &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(Get_CPT3_Pallete("31P")) }} style={{ paddingVertical: 5 }}>
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                        </TouchableOpacity>
                                                    }

                                                    {
                                                        !state.Edit_LIR ? null :
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                setSelectedPallet("31P");
                                                                setShowSettings(true)
                                                            }} style={{ alignSelf: 'flex-start' }}>

                                                                <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                            </TouchableOpacity>

                                                    }
                                                </View>

                                            }
                                        </View>
                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                            {
                                                Get_CPT3_Pallete("31P").Remarks.length == 1 ?
                                                    <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{Get_CPT3_Pallete("31P").Remarks}</Text>
                                                    :
                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT3_Pallete("31P").Remarks}</Text>
                                            }

                                        </View>

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <View style={{ marginBottom: 3, flexDirection: 'row', alignSelf: 'flex-end' }}>

                                                <Text style={{ textAlign: 'center', marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}></Text>
                                            </View>
                                            {OldValue(Get_CPT3_Pallete("31P")) &&
                                                <TouchableOpacity activeOpacity={1} onPress={() => {

                                                    setInfoPopupTitle(Get_CPT3_Pallete("31P"))
                                                    setInfoPopupHeading("Old Value")
                                                    setShowInfoPopup(true)
                                                }} style={{ alignSelf: 'flex-start' }}>

                                                    <Entypo name='info-with-circle' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                </TouchableOpacity>

                                            }

                                        </View>


                                    </View>

                                </TouchableOpacity>

                            }

                        </View>}

                        {state.SelectedCompartmentIndex == 3 && <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                            {
                                Get_CPT4_Pallete("43P") != undefined &&
                                <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{
                                    height: "75%", width: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) - 0, borderRadius: 5, position: 'absolute', zIndex: 1, right: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) * 2,
                                    backgroundColor: colors.white,
                                    borderWidth: Selected == Get_CPT4_Pallete("43P").LocationNo ? 2 : OldValue(Get_CPT4_Pallete("43P")) ? 1.5 : 1, borderColor: Selected == Get_CPT4_Pallete("43P").LocationNo ? colors.red : OldValue(Get_CPT4_Pallete("43P")) ? colors.FinalReadback : colors.InputBorder,
                                }}>

                                    <View style={{ height: "100%", width: "100%", backgroundColor: Selected == Get_CPT4_Pallete("43P").LocationNo ? colors.SelectedHighlight : check_false(Get_CPT4_Pallete("43P").IsLoaded) ? colors.LockingBG : colors.Locking_SeatBG }} >

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                            <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT4_Pallete("43P").LocationNo}</Text>
                                            {(rolename == "Controller" && Get_CPT4_Pallete("43P").Remarks.length >= 1) &&

                                                <View style={{ flexDirection: 'row' }}>

                                                    {check_true(Get_CPT4_Pallete("43P").IsLocked) &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                        }} style={{ alignSelf: 'flex-start' }}>

                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                        </TouchableOpacity>

                                                    }

                                                    {
                                                        Get_CPT4_Pallete("43P").LocationImage.length > 5 &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(Get_CPT4_Pallete("43P")) }} style={{ paddingVertical: 5 }}>
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                        </TouchableOpacity>
                                                    }

                                                    {
                                                        !state.Edit_LIR ? null :
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                setSelectedPallet("43P");
                                                                setShowSettings(true)
                                                            }} style={{ alignSelf: 'flex-start' }}>

                                                                <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                            </TouchableOpacity>

                                                    }
                                                </View>

                                            }
                                        </View>
                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                            {
                                                Get_CPT4_Pallete("43P").Remarks.length == 1 ?
                                                    <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{Get_CPT4_Pallete("43P").Remarks}</Text>
                                                    :
                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT4_Pallete("43P").Remarks}</Text>
                                            }

                                        </View>

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <View style={{ marginBottom: 3, flexDirection: 'row', alignSelf: 'flex-end' }}>

                                                <Text style={{ textAlign: 'center', marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}></Text>
                                            </View>
                                            {OldValue(Get_CPT4_Pallete("43P")) &&
                                                <TouchableOpacity activeOpacity={1} onPress={() => {

                                                    setInfoPopupTitle(Get_CPT4_Pallete("43P"))
                                                    setInfoPopupHeading("Old Value")
                                                    setShowInfoPopup(true)
                                                }} style={{ alignSelf: 'flex-start' }}>

                                                    <Entypo name='info-with-circle' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                </TouchableOpacity>

                                            }

                                        </View>


                                    </View>

                                </TouchableOpacity>

                            }

                            {
                                Get_CPT4_Pallete("42P") != undefined &&
                                <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{
                                    height: "75%", width: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) - 0, borderRadius: 5, position: 'absolute', zIndex: 1, right: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) * 1,
                                    backgroundColor: colors.white,
                                    borderWidth: Selected == Get_CPT4_Pallete("42P").LocationNo ? 2 : OldValue(Get_CPT4_Pallete("42P")) ? 1.5 : 1, borderColor: Selected == Get_CPT4_Pallete("42P").LocationNo ? colors.red : OldValue(Get_CPT4_Pallete("42P")) ? colors.FinalReadback : colors.InputBorder,
                                }}>

                                    <View style={{ height: "100%", width: "100%", backgroundColor: Selected == Get_CPT4_Pallete("42P").LocationNo ? colors.SelectedHighlight : check_false(Get_CPT4_Pallete("42P").IsLoaded) ? colors.LockingBG : colors.Locking_SeatBG }} >

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                            <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT4_Pallete("42P").LocationNo}</Text>
                                            {(rolename == "Controller" && Get_CPT4_Pallete("42P").Remarks.length >= 1) &&

                                                <View style={{ flexDirection: 'row' }}>

                                                    {check_true(Get_CPT4_Pallete("42P").IsLocked) &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                        }} style={{ alignSelf: 'flex-start' }}>

                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                        </TouchableOpacity>

                                                    }

                                                    {
                                                        Get_CPT4_Pallete("42P").LocationImage.length > 5 &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(Get_CPT4_Pallete("42P")) }} style={{ paddingVertical: 5 }}>
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                        </TouchableOpacity>
                                                    }

                                                    {
                                                        !state.Edit_LIR ? null :
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                setSelectedPallet("42P");
                                                                setShowSettings(true)
                                                            }} style={{ alignSelf: 'flex-start' }}>

                                                                <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                            </TouchableOpacity>

                                                    }
                                                </View>

                                            }
                                        </View>
                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                            {
                                                Get_CPT4_Pallete("42P").Remarks.length == 1 ?
                                                    <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{Get_CPT4_Pallete("42P").Remarks}</Text>
                                                    :
                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT4_Pallete("42P").Remarks}</Text>
                                            }

                                        </View>

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <View style={{ marginBottom: 3, flexDirection: 'row', alignSelf: 'flex-end' }}>

                                                <Text style={{ textAlign: 'center', marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}></Text>
                                            </View>
                                            {OldValue(Get_CPT4_Pallete("42P")) &&
                                                <TouchableOpacity activeOpacity={1} onPress={() => {

                                                    setInfoPopupTitle(Get_CPT4_Pallete("42P"))
                                                    setInfoPopupHeading("Old Value")
                                                    setShowInfoPopup(true)
                                                }} style={{ alignSelf: 'flex-start' }}>

                                                    <Entypo name='info-with-circle' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                </TouchableOpacity>

                                            }

                                        </View>


                                    </View>

                                </TouchableOpacity>

                            }

                            {
                                Get_CPT4_Pallete("41P") != undefined &&
                                <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{
                                    height: "75%", width: (((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 1.5) - 0, borderRadius: 5, position: 'absolute', zIndex: 1, right: 0,
                                    backgroundColor: colors.white,
                                    borderWidth: Selected == Get_CPT4_Pallete("41P").LocationNo ? 2 : OldValue(Get_CPT4_Pallete("41P")) ? 1.5 : 1, borderColor: Selected == Get_CPT4_Pallete("41P").LocationNo ? colors.red : OldValue(Get_CPT4_Pallete("41P")) ? colors.FinalReadback : colors.InputBorder,
                                }}>

                                    <View style={{ height: "100%", width: "100%", backgroundColor: Selected == Get_CPT4_Pallete("41P").LocationNo ? colors.SelectedHighlight : check_false(Get_CPT4_Pallete("41P").IsLoaded) ? colors.LockingBG : colors.Locking_SeatBG }} >

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                            <Text style={{ marginLeft: 2, marginTop: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT4_Pallete("41P").LocationNo}</Text>
                                            {(rolename == "Controller" && Get_CPT4_Pallete("41P").Remarks.length >= 1) &&

                                                <View style={{ flexDirection: 'row' }}>

                                                    {check_true(Get_CPT4_Pallete("41P").IsLocked) &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                        }} style={{ alignSelf: 'flex-start' }}>

                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                        </TouchableOpacity>

                                                    }

                                                    {
                                                        Get_CPT4_Pallete("41P").LocationImage.length > 5 &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(Get_CPT4_Pallete("41P")) }} style={{ paddingVertical: 5 }}>
                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                        </TouchableOpacity>
                                                    }

                                                    {
                                                        !state.Edit_LIR ? null :
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                setSelectedPallet("41P");
                                                                setShowSettings(true)
                                                            }} style={{ alignSelf: 'flex-start' }}>

                                                                <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                            </TouchableOpacity>

                                                    }
                                                </View>

                                            }
                                        </View>
                                        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                            {
                                                Get_CPT4_Pallete("41P").Remarks.length == 1 ?
                                                    <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{Get_CPT4_Pallete("41P").Remarks}</Text>
                                                    :
                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{Get_CPT4_Pallete("41P").Remarks}</Text>
                                            }

                                        </View>

                                        <View style={{ marginLeft: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <View style={{ marginBottom: 3, flexDirection: 'row', alignSelf: 'flex-end' }}>

                                                <Text style={{ textAlign: 'center', marginLeft: 2, marginBottom: 2, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}></Text>
                                            </View>
                                            {OldValue(Get_CPT4_Pallete("41P")) &&
                                                <TouchableOpacity activeOpacity={1} onPress={() => {

                                                    setInfoPopupTitle(Get_CPT4_Pallete("41P"))
                                                    setInfoPopupHeading("Old Value")
                                                    setShowInfoPopup(true)
                                                }} style={{ alignSelf: 'flex-start' }}>

                                                    <Entypo name='info-with-circle' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 5 }} />

                                                </TouchableOpacity>

                                            }

                                        </View>


                                    </View>

                                </TouchableOpacity>

                            }

                        </View>}

                    </View>

                }

            </View>

            {

                DynamicJsonData.CompartmentNo == 1 && DynamicJsonData.PositionOfDoor != "Top" ?

                    <View style={{ width: (screenWidth - 50), height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        <View style={{ height: '100%', width: (screenWidth - 50) / DynamicJsonData.NoOfColumns, backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', marginLeft: DynamicJsonData.PositionOfDoor == "Middle" ? (screenWidth - 50) / 2.5 : DynamicJsonData.PositionOfDoor == "Start" ? 10 : DynamicJsonData.PositionOfDoor == "End" ? ((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 2 : '26%' }}>

                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                            <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                        </View>

                    </View>
                    :
                    DynamicJsonData.CompartmentNo == 4 &&
                    <View style={{ width: (screenWidth - 50), height: '10%', marginTop: 2, flexDirection: 'row', alignItems: 'center' }}>

                        <View style={{ height: '100%', width: (screenWidth - 50) / DynamicJsonData.NoOfColumns, backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', marginLeft: DynamicJsonData.PositionOfDoor == "Middle" ? (screenWidth - 50) / 2.5 : DynamicJsonData.PositionOfDoor == "Start" ? 10 : DynamicJsonData.PositionOfDoor == "End" ? ((screenWidth - 50) / DynamicJsonData.NoOfColumns) * 2 : 10 }}>

                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                            <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                        </View>

                    </View>

            }

        </View>

    )
}

export default connect()(Index);
