import {
    Text, View, Dimensions, Image, FlatList
, useWindowDimensions} from 'react-native';
import images from '../../../../../Utility/Images';
import FontSize from '../../../../../Utility/FontSize';
import * as colors from '../../../../../Utility/Colors'

import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';

const {width: screenWidth} = useWindowDimensions();

import { connect, useSelector } from 'react-redux';
import { Camera_icon_color } from '../../../../../Utility/Camera_icon_color';

const Index = (props) => {
    const state = useSelector(state => state);

    const check_false = (Value) => {
        return String(Value).toLowerCase() === "false";
    }

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    return (

        <View style={{ width: screenWidth, backgroundColor: 'rgba(255, 255, 255, 0)' }}>

            <FlatList
                style={{ alignSelf: 'center' }}
                data={state.SelectedFlight}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => {
                    let items = item;
                    if (items.CompartmentNo == 5) {
                        return null;
                    }
                    return (
                        <View style={{}}>
                            {
                                items.Locations.map((item, index) => {
                                    return (
                                        <View key={index} style={{ width: screenWidth - 15, justifyContent: 'center', marginTop: 10 }}>
                                            {
                                                item.RowArray != undefined ?
                                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                        {item.RowArray.map((item, index) => {
                                                            return (
                                                                <View key={item.LocationNo} style={{ width: '50%', height: 60, padding: 10, alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row', borderWidth: 1.5, borderColor: colors.InputBorder, borderTopLeftRadius: index == 0 ? 8 : 0, borderBottomLeftRadius: index == 0 ? 8 : 0, borderTopRightRadius: index == 1 ? 8 : 0, borderBottomRightRadius: index == 1 ? 8 : 0 }}>

                                                                    {index == 0 &&
                                                                        <View style={{ height: 38, width: 38, borderWidth: 1.5, borderColor: colors.InputBorder, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.LockingInstructionsLRBG }}>

                                                                            <Text style={{ fontSize: FontSize.Size18, fontWeight: '400', color: colors.black }}>L</Text>

                                                                        </View>
                                                                    }

                                                                    <View key={item.LocationNo} style={{ minWidth: 84, maxWidth: 100, height: 36, borderRadius: 8, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Locking_SeatBG, paddingVertical: 3, alignItems: 'center', justifyContent: 'center' }}>

                                                                        <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', justifyContent: 'space-between', zIndex: 1, top: 2, left: 5, right: 5 }}>

                                                                            {
                                                                                check_true(item.IsBroken) ?
                                                                                    <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 14, width: 14, tintColor: colors.BackArrow, }} />
                                                                                    :
                                                                                    check_true(item.IsLocked) &&
                                                                                    <FontAwesome name='lock' style={{ fontSize: FontSize.Size12, color: colors.BackArrow }} />
                                                                            }

                                                                            {
                                                                                item.LocationImage != "0" &&
                                                                                <Entypo name='camera' style={{ fontSize: FontSize.Size11, color: Camera_icon_color(item), marginLeft: 5 }} />
                                                                            }

                                                                        </View>

                                                                        <Text style={{ fontSize: FontSize.Size14, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>

                                                                    </View>

                                                                    {index == 1 &&
                                                                        <View style={{ height: 38, width: 38, borderWidth: 1.5, borderColor: colors.InputBorder, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.LockingInstructionsLRBG }}>

                                                                            <Text style={{ fontSize: FontSize.Size18, fontWeight: '400', color: colors.black }}>R</Text>

                                                                        </View>
                                                                    }

                                                                </View>
                                                            )
                                                        })
                                                        }
                                                    </View>
                                                    :
                                                    <View key={item.LocationNo} style={{ flexDirection: 'row', alignItems: 'center' }}>

                                                        <View style={{ width: '50%', height: 60, padding: 10, alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row', borderWidth: 1.5, borderColor: colors.InputBorder, borderTopLeftRadius: 8, borderBottomLeftRadius: 8, }}>

                                                            <View style={{ height: 38, width: 38, borderWidth: 1.5, borderColor: colors.InputBorder, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.LockingInstructionsLRBG }}>

                                                                <Text style={{ fontSize: FontSize.Size18, fontWeight: '400', color: colors.black }}>L</Text>

                                                            </View>

                                                            <View style={{ minWidth: 84, maxWidth: 100, height: 36, borderRadius: 8, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Locking_SeatBG, paddingVertical: 3, alignItems: 'center', justifyContent: 'center' }}>

                                                                <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', justifyContent: 'space-between', zIndex: 1, top: 2, left: 5, right: 5 }}>

                                                                    {
                                                                        check_true(item.IsBroken) ?
                                                                            <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 14, width: 14, tintColor: colors.BackArrow, }} />
                                                                            :
                                                                            check_true(item.IsLocked) &&
                                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size12, color: colors.BackArrow }} />
                                                                    }

                                                                    {
                                                                        item.LocationImage != "0" &&
                                                                        <Entypo name='camera' style={{ fontSize: FontSize.Size11, color: Camera_icon_color(item), marginLeft: 5 }} />
                                                                    }

                                                                </View>

                                                                <Text style={{ fontSize: FontSize.Size14, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>

                                                            </View>

                                                        </View>

                                                        <View style={{ width: '50%', height: 60, padding: 10, alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row', borderWidth: 1.5, borderColor: colors.InputBorder, borderTopRightRadius: 8, borderBottomRightRadius: 8, }}>

                                                            <View style={{ minWidth: 84, maxWidth: 100, height: 36, borderRadius: 8, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Locking_SeatBG, paddingVertical: 3, alignItems: 'center', justifyContent: 'center', }}>

                                                                <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', justifyContent: 'space-between', zIndex: 1, top: 2, left: 5, right: 5 }}>

                                                                    {
                                                                        check_true(item.IsBroken) ?
                                                                            <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 14, width: 14, tintColor: colors.BackArrow, }} />
                                                                            :
                                                                            check_true(item.IsLocked) &&
                                                                            <FontAwesome name='lock' style={{ fontSize: FontSize.Size12, color: colors.BackArrow }} />
                                                                    }

                                                                    {
                                                                        item.LocationImage != "0" &&
                                                                        <Entypo name='camera' style={{ fontSize: FontSize.Size11, color: Camera_icon_color(item), marginLeft: 5 }} />
                                                                    }

                                                                </View>

                                                                <Text style={{ fontSize: FontSize.Size14, color: colors.black, fontWeight: '700', }}>{item.LocationNo}</Text>

                                                            </View>

                                                            <View style={{ height: 38, width: 38, borderWidth: 1.5, borderColor: colors.InputBorder, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.LockingInstructionsLRBG }}>

                                                                <Text style={{ fontSize: FontSize.Size18, fontWeight: '400', color: colors.black }}>R</Text>

                                                            </View>

                                                        </View>

                                                    </View>
                                            }

                                        </View>
                                    )
                                })
                            }

                        </View>

                    )

                }}
            />

        </View>
    )
}

export default connect()(Index);
