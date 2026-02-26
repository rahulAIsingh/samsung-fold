import { Text, TouchableOpacity, View, Image } from 'react-native';
import images from '../../../../Utility/Images';
import FontSize from '../../../../Utility/FontSize';
import * as colors from '../../../../Utility/Colors'

import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';

import * as Action from '../../../../Utility/Redux/actions';

import { connect, useDispatch, useSelector } from 'react-redux';
import { Bg_color } from '../../../../Utility/Bg_color';
import BlinkBox from '../../../Component/BlinkBox';
import { Restructure } from '../../../../Utility/CargoUpperDeck';

const Index = (props) => {
    const state = useSelector(state => state);
    const dispatch = useDispatch();

    const Compartments = Restructure(state.TopDeck_Info.Compartments[0]) || [{ Locations: [] }];

    const blinkingCompartments = useSelector(
        (state) => state.blinkingCompartments
    ); // ✅ directly from your reducer

    const { navigation, onPress, onLongPress } = props

    const check_false = (Value) => {
        return String(Value).toLowerCase() === "false";
    }

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    // Check oldValue
    const OldValue = (item) => {

        let flag = false;

        if (item.OldValue != null && item.OldValue != "" && item.OldValue != item.Remarks) {
            flag = true;
        }

        return flag;
    }

    const Navigate_To_Single_Compartment = async () => {

        dispatch(Action.Set_Deck("Top"));
        navigation.push("Cargo_SingleCompartment");

    }

    return (

        <TouchableOpacity activeOpacity={1} onPress={() => { Navigate_To_Single_Compartment() }} style={{ width: "99%", alignSelf: 'center', height: '38%', flexDirection: 'row', alignItems: 'center' }}>

            {
                Compartments[0]?.Locations.map((item, index) => {
                    return (

                        <View key={index} style={{ height: '100%', width: (parseInt('100%') - 0) / Compartments[0]?.Locations.length + "%" }}>

                            {

                                item.RowArray == undefined ?
                                    <BlinkBox
                                        item={item}
                                        onLongPress={() => onLongPress(item)}
                                        Navigate_To_Single_Compartment={() => {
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

        </TouchableOpacity>

    )
}

export default connect()(Index);
