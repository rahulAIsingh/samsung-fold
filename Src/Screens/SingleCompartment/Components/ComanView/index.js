import {
    Text, TouchableOpacity,
    View, Dimensions, Image, ScrollView,
, useWindowDimensions} from 'react-native';
import images from '../../../../Utility/Images';
import FontSize from '../../../../Utility/FontSize';
import * as colors from '../../../../Utility/Colors'

import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';

const {width: screenWidth} = useWindowDimensions();
import { connect, useSelector } from 'react-redux';

import BaggageImage from '../../../Component/BaggageImage';
import OperationClose from '../../../Component/OperationClose';
import { Bg_color } from '../../../../Utility/Bg_color';
import { Rolls } from '../../../../Utility/Rollids';
import BlinkBox from '../../../Component/BlinkBox';
import SpecialTags from '../../../Component/SpecialTags';

const Index = (props) => {
    const state = useSelector(state => state);

    const blinkingCompartments = useSelector(
        (state) => state.blinkingCompartments
    ); // ✅ directly from your reducer

    const { RefreshOnChange, ShowConfirmationAlert, DynamicJsonData, ClickOn_CameraIcon, Select, Selected, setSelected_OBJ, setShowAlertPopup, ShowInfoAlert, Showedit, setSelectedPallet, setShowSettings, Navigate_to_Scanner_screen, Get_BRSBagTagList, Operation_Close } = props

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

            <View style={{ width: '100%', height: '10%', alignItems: 'center', flexDirection: 'row' }}>

                {
                    check_true(DynamicJsonData?.IsShowDoor) && DynamicJsonData?.VAlign == "T" &&

                    <View style={{ height: '100%', width: DynamicJsonData?.DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: DynamicJsonData?.LeftMargin + "%" }}>

                        <Image source={images.Door} style={{ height: 15, width: 10, }} />

                        <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                    </View>

                }

            </View>

            <View style={{ width: '100%', height: '70%', marginTop: check_true(DynamicJsonData?.IsShowDoor) && DynamicJsonData?.VAlign == "T" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0)' }}>

                {
                    DynamicJsonData?.Locations.map((item, index) => {
                        return (

                            <View key={index} style={{ height: '100%', width: (screenWidth - 50) / DynamicJsonData?.NoOfColumns }}>

                                {
                                    item.RowArray == undefined ?
                                        <BlinkBox item={item} blinking={blinkingCompartments.includes(item.LocationNo)} screen="single">
                                            <TouchableOpacity key={item.LocationNo} activeOpacity={1} onPress={() => { !Showedit && Select(item) }} style={{ height: '100%', width: '100%', borderRadius: 5, backgroundColor: Bg_color(state, Selected, item), borderWidth: Selected == item.LocationNo ? 2 : OldValue(item) ? 1.5 : 1, borderColor: Selected == item.LocationNo ? colors.red : OldValue(item) ? colors.FinalReadback : colors.InputBorder, }} >

                                                <Text style={{ position: 'absolute', top: 2, left: 2, zIndex: 1, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                <View onStartShouldSetResponder={() => true} style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ justifyContent: 'center', alignItems: 'center', alignSelf: 'center', flexGrow: 1, }} >

                                                        {
                                                            item.Remarks.length == 1 ?
                                                                <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                                :
                                                                <>
                                                                    <Text onPress={() => { !Showedit && Select(item) }} style={{ fontSize: FontSize.Size12, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                                    <SpecialTags tags={item.SpecialTags} />
                                                                </>
                                                        }

                                                    </ScrollView>

                                                </View>

                                                <View style={{ flexDirection: 'row', width: '90%', justifyContent: 'space-between', alignItems: 'center', position: 'absolute', top: 3, right: 5, zIndex: 1, }}>

                                                    <View>

                                                        {
                                                            Rolls[state.RoleName] == "Assistant" ? null : state.FlightDetail.Signature.length > 10 ? null :
                                                                < TouchableOpacity activeOpacity={1} onPress={() => {
                                                                    setSelected_OBJ(item);
                                                                    setShowAlertPopup(true)
                                                                }} style={{}}>
                                                                    {
                                                                        check_true(item.IsLoaded) &&
                                                                        <Image source={images.Offload} style={{ height: 17, width: 17, tintColor: colors.BackArrow, marginHorizontal: 15, marginVertical: 10 }} />
                                                                    }
                                                                </TouchableOpacity>}

                                                    </View>

                                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>


                                                        {check_true(state.FlightDetail.LockIcon) ?
                                                            check_true(item.IsBroken) ?
                                                                <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 20, width: 20, tintColor: colors.BackArrow, marginHorizontal: 2, marginVertical: 0, }} />
                                                                :
                                                                check_true(item.IsLocked) &&
                                                                <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 5, marginVertical: 0 }} />
                                                            :
                                                            null
                                                        }


                                                        {check_true(state.FlightDetail.ImageIcon) &&
                                                            (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" && check_false(item.BOverride) &&
                                                            <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(item) }} style={{ paddingVertical: 5 }}>
                                                                <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                            </TouchableOpacity>


                                                        }


                                                        {Showedit &&
                                                            (item.Remarks.length > 0) &&
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                setSelectedPallet(item.LocationNo);
                                                                setShowSettings(true)
                                                            }} style={{ alignSelf: 'flex-start' }}>
                                                                <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 0 }} />
                                                            </TouchableOpacity>
                                                        }

                                                    </View>

                                                </View>

                                                {item.Remarks.length > 1 && item.CompartmentNo == "5" &&
                                                    <View style={{ flexDirection: 'row', position: 'absolute', bottom: 5, left: 5, zIndex: 1, alignItems: 'center', }}>

                                                        <Text style={{ fontSize: FontSize.Size15, fontWeight: '500', color: colors.black, }}>Loaded {item.BagTagCount}pcs</Text>

                                                    </View>}

                                                <View style={{ flexDirection: 'row', position: 'absolute', bottom: 0, right: 0, zIndex: 1, alignItems: 'center', }}>

                                                    {item.CompartmentNo == 5 && state.FlightDetail.Signature.length < 5 &&
                                                        <OperationClose item={item} onPress={() => { Operation_Close(item) }} />
                                                    }

                                                    {
                                                        check_true(state.FlightDetail.BrsValidation) && check_true(item.IsLoaded) &&
                                                        <BaggageImage onPress={() => { Get_BRSBagTagList(item) }} />
                                                    }

                                                    {
                                                        OldValue(item) &&
                                                        <TouchableOpacity onPress={() => { ShowInfoAlert(item) }} activeOpacity={0.9} style={{ paddingHorizontal: 10, paddingVertical: 5, justifyContent: 'center', alignItems: 'center', marginRight: 5 }}>
                                                            <Entypo name='info-with-circle' size={FontSize.Size18} color={colors.black} />
                                                        </TouchableOpacity>
                                                    }

                                                    {item.CompartmentNo == "5" && item.Remarks.toLowerCase() != "x" &&
                                                        <TouchableOpacity activeOpacity={1} onPress={() => { Navigate_to_Scanner_screen(item) }} style={{ paddingHorizontal: 10, paddingVertical: 5, justifyContent: 'center', alignItems: 'center', }}>
                                                            <Image source={images.Mobile_Scan} style={{ height: 26, width: 26, tintColor: colors.BackArrow, }} />
                                                        </TouchableOpacity>
                                                    }

                                                </View>
                                                {
                                                    (item.Remarks.toLowerCase() === "n" || item.Remarks.toLowerCase() === "x") && state.FlightDetail.Signature.length < 5 ?
                                                        check_false(item.NoFitConfirm) ?
                                                            <TouchableOpacity onPress={() => { ShowConfirmationAlert(true, item) }} activeOpacity={1} style={{ padding: 8, position: 'absolute', zIndex: 1, alignSelf: 'center', bottom: 0 }}>
                                                                <AntDesign name='checkcircle' size={FontSize.Size19} color={colors.black} />
                                                            </TouchableOpacity>
                                                            :
                                                            <TouchableOpacity onPress={() => { ShowConfirmationAlert(false, item) }} activeOpacity={1} style={{ padding: 8, position: 'absolute', zIndex: 1, alignSelf: 'center', bottom: 0 }}>
                                                                <AntDesign name='closecircle' size={FontSize.Size19} color={colors.black} />
                                                            </TouchableOpacity>
                                                        : null
                                                }

                                            </TouchableOpacity>
                                        </BlinkBox>
                                        :
                                        item.RowArray.map((item, index) => {

                                            return (
                                                item.LocationNo.slice(-1) == "P" ?
                                                    <BlinkBox item={item} key={item.LocationNo} blinking={blinkingCompartments.includes(item.LocationNo)} screen="single">
                                                        <TouchableOpacity key={item.LocationNo} activeOpacity={1} onPress={() => { !Showedit && Select(item) }} style={{ height: '100%', width: '100%', borderRadius: 5, backgroundColor: Bg_color(state, Selected, item), borderWidth: Selected == item.LocationNo ? 2 : OldValue(item) ? 1.5 : 1, borderColor: Selected == item.LocationNo ? colors.red : OldValue(item) ? colors.FinalReadback : colors.InputBorder, }} >

                                                            <Text style={{ position: 'absolute', top: 2, left: 2, zIndex: 1, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                            <View onStartShouldSetResponder={() => true} style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ justifyContent: 'center', alignItems: 'center', alignSelf: 'center', flexGrow: 1, }} >

                                                                    {
                                                                        item.Remarks.length == 1 ?
                                                                            <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                                            :
                                                                            <>
                                                                                <Text onPress={() => { !Showedit && Select(item) }} style={{ fontSize: FontSize.Size12, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                                                <SpecialTags tags={item.SpecialTags} />
                                                                            </>
                                                                    }

                                                                </ScrollView>

                                                            </View>

                                                            <View style={{ flexDirection: 'row', width: '90%', justifyContent: 'space-between', alignItems: 'center', position: 'absolute', top: 3, right: 5, zIndex: 1, }}>

                                                                <View>

                                                                    {
                                                                        Rolls[state.RoleName] == "Assistant" ? null : state.FlightDetail.Signature.length > 10 ? null :
                                                                            < TouchableOpacity activeOpacity={1} onPress={() => {
                                                                                setSelected_OBJ(item);
                                                                                setShowAlertPopup(true)
                                                                            }} style={{}}>
                                                                                {
                                                                                    check_true(item.IsLoaded) &&
                                                                                    <Image source={images.Offload} style={{ height: 17, width: 17, tintColor: colors.BackArrow, marginHorizontal: 12, marginVertical: 10 }} />
                                                                                }
                                                                            </TouchableOpacity>}

                                                                </View>

                                                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                                                    {check_true(state.FlightDetail.LockIcon) ?
                                                                        check_true(item.IsBroken) ?
                                                                            <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 20, width: 20, tintColor: colors.BackArrow, marginHorizontal: 2, marginVertical: 0, }} />
                                                                            :
                                                                            check_true(item.IsLocked) &&
                                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 2, marginVertical: 0 }} />
                                                                        :
                                                                        null
                                                                    }


                                                                    {check_true(state.FlightDetail.ImageIcon) &&
                                                                        (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" && check_false(item.BOverride) &&
                                                                        <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(item) }} style={{ paddingVertical: 5 }}>
                                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 5 }} />
                                                                        </TouchableOpacity>


                                                                    }


                                                                    {Showedit &&
                                                                        (item.Remarks.length > 0) &&
                                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                            setSelectedPallet(item.LocationNo);
                                                                            setShowSettings(true)
                                                                        }} style={{ alignSelf: 'flex-start' }}>
                                                                            <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 0 }} />
                                                                        </TouchableOpacity>
                                                                    }

                                                                </View>

                                                            </View>

                                                            {item.Remarks.length > 1 && item.CompartmentNo == "5" &&
                                                                <View style={{ flexDirection: 'row', position: 'absolute', bottom: 5, left: 5, zIndex: 1, alignItems: 'center', }}>

                                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '500', color: colors.black, }}>Loaded {item.BagTagCount}pcs</Text>

                                                                </View>}

                                                            <View style={{ flexDirection: 'row', position: 'absolute', bottom: 0, right: 0, zIndex: 1, alignItems: 'center', }}>

                                                                {item.CompartmentNo == 5 && state.FlightDetail.Signature.length < 5 &&
                                                                    <OperationClose item={item} onPress={() => { Operation_Close(item) }} />
                                                                }

                                                                {
                                                                    check_true(state.FlightDetail.BrsValidation) && check_true(item.IsLoaded) &&
                                                                    <BaggageImage onPress={() => { Get_BRSBagTagList(item) }} />
                                                                }

                                                                {
                                                                    OldValue(item) &&
                                                                    <TouchableOpacity onPress={() => { ShowInfoAlert(item) }} activeOpacity={0.9} style={{ paddingHorizontal: 10, paddingVertical: 5, justifyContent: 'center', alignItems: 'center', marginRight: 5 }}>
                                                                        <Entypo name='info-with-circle' size={FontSize.Size18} color={colors.black} />
                                                                    </TouchableOpacity>
                                                                }

                                                                {item.CompartmentNo == "5" && item.Remarks.toLowerCase() != "x" &&
                                                                    <TouchableOpacity activeOpacity={1} onPress={() => { Navigate_to_Scanner_screen(item) }} style={{ paddingHorizontal: 10, paddingVertical: 5, justifyContent: 'center', alignItems: 'center', }}>
                                                                        <Image source={images.Mobile_Scan} style={{ height: 26, width: 26, tintColor: colors.BackArrow, }} />
                                                                    </TouchableOpacity>
                                                                }

                                                            </View>
                                                            {
                                                                (item.Remarks.toLowerCase() === "n" || item.Remarks.toLowerCase() === "x") && state.FlightDetail.Signature.length < 5 ?
                                                                    check_false(item.NoFitConfirm) ?
                                                                        <TouchableOpacity onPress={() => { ShowConfirmationAlert(true, item) }} activeOpacity={1} style={{ padding: 8, position: 'absolute', zIndex: 1, alignSelf: 'center', bottom: 0 }}>
                                                                            <AntDesign name='checkcircle' size={FontSize.Size19} color={colors.black} />
                                                                        </TouchableOpacity>
                                                                        :
                                                                        <TouchableOpacity onPress={() => { ShowConfirmationAlert(false, item) }} activeOpacity={1} style={{ padding: 8, position: 'absolute', zIndex: 1, alignSelf: 'center', bottom: 0 }}>
                                                                            <AntDesign name='closecircle' size={FontSize.Size19} color={colors.black} />
                                                                        </TouchableOpacity>
                                                                    : null
                                                            }

                                                        </TouchableOpacity>
                                                    </BlinkBox>
                                                    :
                                                    <BlinkBox item={item} key={item.LocationNo} blinking={blinkingCompartments.includes(item.LocationNo)} screen="single" style={{ height: '50%', width: '100%', }}>
                                                        <TouchableOpacity key={item.LocationNo} activeOpacity={1} onPress={() => { Select(item) }} style={{ height: '100%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, backgroundColor: Bg_color(state, Selected, item), borderWidth: Selected == item.LocationNo ? 2 : OldValue(item) ? 1.5 : 1, borderColor: Selected == item.LocationNo ? colors.red : OldValue(item) ? colors.FinalReadback : colors.InputBorder, }}>

                                                            {
                                                                index == 0 &&
                                                                <Text style={{ position: 'absolute', top: 2, left: 2, zIndex: 1, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                            }

                                                            <View onStartShouldSetResponder={() => true} style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>

                                                                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ justifyContent: 'center', alignItems: 'center', alignSelf: 'center', flexGrow: 1, }} >

                                                                    {
                                                                        item.Remarks.length == 1 ?
                                                                            <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                                            :
                                                                            <>
                                                                                <Text onPress={() => { Select(item) }} style={{ fontSize: FontSize.Size12, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                                                <SpecialTags tags={item.SpecialTags} />
                                                                            </>
                                                                    }

                                                                </ScrollView>

                                                            </View>

                                                            <View style={{ flexDirection: 'row', width: '90%', justifyContent: 'space-between', alignItems: 'center', position: 'absolute', top: 3, right: 5, zIndex: 1, }}>

                                                                <View>

                                                                    {
                                                                        Rolls[state.RoleName] == "Assistant" ? null : state.FlightDetail.Signature.length > 10 ? null :
                                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                                setSelected_OBJ(item);
                                                                                setShowAlertPopup(true)
                                                                            }} style={{}}>
                                                                                {
                                                                                    check_true(item.IsLoaded) &&
                                                                                    <Image source={images.Offload} style={{ height: 17, width: 17, tintColor: colors.BackArrow, marginHorizontal: 12, marginVertical: 10 }} />
                                                                                }
                                                                            </TouchableOpacity>
                                                                    }

                                                                </View>

                                                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                                                    {check_true(state.FlightDetail.LockIcon) ?
                                                                        check_true(item.IsBroken) ?
                                                                            <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 20, width: 20, tintColor: colors.BackArrow, marginHorizontal: 2, marginVertical: 0, }} />
                                                                            :
                                                                            check_true(item.IsLocked) &&
                                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 2, marginVertical: 0 }} />
                                                                        :
                                                                        null
                                                                    }


                                                                    {check_true(state.FlightDetail.ImageIcon) &&
                                                                        (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" && check_false(item.BOverride) &&
                                                                        <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(item) }} style={{ paddingVertical: 0 }}>
                                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 5 }} />
                                                                        </TouchableOpacity>


                                                                    }

                                                                    {Showedit &&
                                                                        (item.Remarks.length > 0) &&
                                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                            setSelectedPallet(item.LocationNo);
                                                                            setShowSettings(true)
                                                                        }} style={{ alignSelf: 'flex-start' }}>
                                                                            <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 0 }} />
                                                                        </TouchableOpacity>
                                                                    }

                                                                </View>

                                                            </View>

                                                            {item.Remarks.length > 1 && item.CompartmentNo == "5" &&
                                                                <View style={{ flexDirection: 'row', position: 'absolute', bottom: 5, left: 5, zIndex: 1, alignItems: 'center', }}>

                                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '500', color: colors.black, }}>Loaded {item.BagTagCount}pcs</Text>

                                                                </View>}

                                                            <View style={{ flexDirection: 'row', position: 'absolute', bottom: 0, right: 0, zIndex: 1, alignItems: 'center', }}>

                                                                {item.CompartmentNo == 5 && state.FlightDetail.Signature.length < 5 &&
                                                                    <OperationClose item={item} onPress={() => { Operation_Close(item) }} />
                                                                }

                                                                {
                                                                    check_true(state.FlightDetail.BrsValidation) && check_true(item.IsLoaded) &&
                                                                    <BaggageImage onPress={() => { Get_BRSBagTagList(item) }} />
                                                                }

                                                                {OldValue(item) &&
                                                                    <TouchableOpacity onPress={() => { ShowInfoAlert(item) }} activeOpacity={0.9} style={{ paddingHorizontal: 10, paddingVertical: 5, justifyContent: 'center', alignItems: 'center', marginRight: 5 }}>
                                                                        <Entypo name='info-with-circle' size={FontSize.Size18} color={colors.black} />
                                                                    </TouchableOpacity>}

                                                                {item.CompartmentNo == "5" && item.Remarks.toLowerCase() != "x" &&
                                                                    <TouchableOpacity activeOpacity={1} onPress={() => { Navigate_to_Scanner_screen(item) }} style={{ paddingHorizontal: 10, paddingVertical: 5, justifyContent: 'center', alignItems: 'center', }}>
                                                                        <Image source={images.Mobile_Scan} style={{ height: 26, width: 26, tintColor: colors.BackArrow, }} />
                                                                    </TouchableOpacity>
                                                                }

                                                            </View>

                                                            {
                                                                index == 1 &&
                                                                <Text style={{ position: 'absolute', bottom: 2, left: 2, zIndex: 1, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                            }

                                                            {
                                                                (item.Remarks.toLowerCase() === "n" || item.Remarks.toLowerCase() === "x") && state.FlightDetail.Signature.length < 5 ?
                                                                    check_false(item.NoFitConfirm) ?
                                                                        <TouchableOpacity onPress={() => { ShowConfirmationAlert(true, item) }} activeOpacity={1} style={{ padding: 8, position: 'absolute', zIndex: 1, alignSelf: 'center', bottom: 0 }}>
                                                                            <AntDesign name='checkcircle' size={FontSize.Size19} color={colors.black} />
                                                                        </TouchableOpacity>
                                                                        :
                                                                        <TouchableOpacity onPress={() => { ShowConfirmationAlert(false, item) }} activeOpacity={1} style={{ padding: 8, position: 'absolute', zIndex: 1, alignSelf: 'center', bottom: 0 }}>
                                                                            <AntDesign name='closecircle' size={FontSize.Size19} color={colors.black} />
                                                                        </TouchableOpacity>
                                                                    : null
                                                            }

                                                        </TouchableOpacity>
                                                    </BlinkBox>
                                            )
                                        })
                                }

                            </View>
                        )
                    })
                }

            </View >

            <View style={{ width: '98.5%', height: '10%', marginTop: 2, alignSelf: 'center', alignItems: 'center', flexDirection: 'row' }}>

                {
                    check_true(DynamicJsonData?.IsShowDoor) && DynamicJsonData?.VAlign == "B" ?

                        <View style={{ height: '100%', width: DynamicJsonData?.DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: DynamicJsonData?.LeftMargin + "%" }}>

                            <Image source={images.Door} style={{ height: 15, width: 10, }} />

                            <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                        </View>
                        :

                        DynamicJsonData.Locations.map((item, index) => {
                            return (
                                <View key={index} style={{ height: '100%', width: (screenWidth - 50) / DynamicJsonData.NoOfColumns }}>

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

        </View >

    )
}

export default connect()(Index);
