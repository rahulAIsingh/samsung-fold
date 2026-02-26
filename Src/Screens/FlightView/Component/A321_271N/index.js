import { Text, View, Dimensions, Image, FlatList , useWindowDimensions} from 'react-native'
import { useEffect, useState } from 'react'
import images from '../../../../Utility/Images';
import FontSize from '../../../../Utility/FontSize';
import * as colors from '../../../../Utility/Colors'

import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';

const {width: screenWidth} = useWindowDimensions();

import { connect, useSelector } from 'react-redux';
import { Bg_color } from '../../../../Utility/Bg_color';

const Index = (props) => {
    const state = useSelector(state => state);

    const { RefreshOnChange } = props;

    const [CompartmentArray, setCompartmentArray] = useState([]);

    useEffect(() => {
        let array = [...[], ...state.SelectedFlight].reverse()
        setCompartmentArray(array);
        return () => {

        }
    }, [RefreshOnChange]);

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    const check_false = (Value) => {
        return String(Value).toLowerCase() === "false";
    }


    return (

        <View style={{ width: (screenWidth - 85), backgroundColor: 'rgba(255, 255, 255, 0)' }}>

            <FlatList
                style={{}}
                data={CompartmentArray}
                showsHorizontalScrollIndicator={false}
                horizontal
                renderItem={({ item, index }) => {
                    let items = item;
                    if (items.CompartmentNo == 5) {
                        return null;
                    }
                    return (
                        <View key={index} style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', }}>
                            {
                                items.Locations.map((item, index) => {
                                    return (
                                        <View key={index} style={{ width: (screenWidth - 85) / 9, marginLeft: 5 }}>

                                            {
                                                item.RowArray != undefined ?
                                                    item.RowArray.map((item, index) => {
                                                        return (
                                                            item.LocationNo.slice(-1) == "P" ?
                                                                <View key={item.LocationNo}>

                                                                    <View style={{ width: '100%', borderRadius: 4, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", item), marginTop: 0, paddingVertical: 3, alignItems: 'center', justifyContent: 'center' }}>

                                                                        <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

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

                                                                        <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                                    </View>

                                                                    <View style={{ width: '100%', borderRadius: 4, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", item), paddingVertical: 3, alignItems: 'center', justifyContent: 'center', marginTop: 6 }}>

                                                                        <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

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

                                                                        <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                                    </View>

                                                                </View>
                                                                :
                                                                <View key={item.LocationNo} style={{ width: '100%', borderRadius: 4, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", item), marginTop: index == 1 ? 6 : 0, paddingVertical: 3, alignItems: 'center', justifyContent: 'center' }}>

                                                                    <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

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

                                                                    <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                                </View>
                                                        )
                                                    })
                                                    :

                                                    <View key={item.LocationNo}>

                                                        <View style={{ width: '100%', borderRadius: 4, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", item), marginTop: 0, paddingVertical: 3, alignItems: 'center', justifyContent: 'center' }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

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

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                        </View>

                                                        <View style={{ width: '100%', borderRadius: 4, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", item), paddingVertical: 3, alignItems: 'center', justifyContent: 'center', marginTop: 6 }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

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

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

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
