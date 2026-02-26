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

    const Get_CPT_Pallete = (value, items) => {

        return items.Pallets.find((item) => item.LocationNo == value);

    }

    return (

        <View style={{ width: (screenWidth - 85), backgroundColor: 'rgba(255, 255, 255, 0)' }}>


            <FlatList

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

                                        <View key={index} style={{ width: (screenWidth - 85) / 11, marginLeft: 5 }}>

                                            {
                                                item.RowArray != undefined ?
                                                    item.RowArray.map((item, index) => {
                                                        return (
                                                            item.Remarks.length == 0 || item.Remarks == "" ?
                                                                <View key={item.LocationNo} style={{ width: '100%', borderRadius: 5, marginTop: index == 1 ? 6 : 0, paddingVertical: 3, }}>

                                                                    <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}></Text>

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
                                                    item.Remarks.length == 0 ?
                                                        <View key={item.LocationNo} style={{ width: '100%', borderRadius: 5, marginTop: index == 1 ? 6 : 0, paddingVertical: 3, }}>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}></Text>

                                                        </View>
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

                            {
                                items.Pallets.length != 0 &&

                                <View style={{ width: (screenWidth - 85), height: '100%', position: 'absolute', zIndex: 1, alignItems: 'center', flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0)', left: 0, right: 0 }}>

                                    {
                                        items.CompartmentNo == 1 &&
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                            {
                                                Get_CPT_Pallete("13P", items) != undefined && Get_CPT_Pallete("13P", items).Remarks.length > 0 ?
                                                    <View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: 5,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("13P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("13P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("13P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("13P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("13P", items).LocationNo}</Text>

                                                        </View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: 5,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("13P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("13P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("13P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("13P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("13P", items).LocationNo}</Text>

                                                        </View>

                                                    </View>
                                                    :
                                                    <View style={{ display: "none", width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 5 : 0, }}>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                        </View>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                        </View>

                                                    </View>

                                            }

                                            {
                                                Get_CPT_Pallete("12P", items) != undefined && Get_CPT_Pallete("12P", items).Remarks.length > 0 ?
                                                    <View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 5 : 10,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("12P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("12P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("12P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("12P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("12P", items).LocationNo}</Text>

                                                        </View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 5 : 10,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("12P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("12P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("12P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("12P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("12P", items).LocationNo}</Text>

                                                        </View>

                                                    </View>
                                                    :
                                                    <View style={{ width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 10 : 0, }}>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                        </View>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                        </View>

                                                    </View>

                                            }

                                            {
                                                Get_CPT_Pallete("11P", items) != undefined && Get_CPT_Pallete("11P", items).Remarks.length > 0 ?
                                                    <View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: 10,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("11P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("11P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("11P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("11P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("11P", items).LocationNo}</Text>

                                                        </View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: 10,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("11P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("11P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("11P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("11P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("11P", items).LocationNo}</Text>

                                                        </View>

                                                    </View>
                                                    :
                                                    <View style={{ width: (((screenWidth - 85) / 11) * 1.5) - 0, marginRight: items.Pallets.length > 1 ? 10 : 0, }}>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                        </View>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                        </View>

                                                    </View>

                                            }
                                        </View>
                                    }

                                    {
                                        items.CompartmentNo == 2 &&
                                        <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 10 }}>
                                            {
                                                Get_CPT_Pallete("24P", items) != undefined && Get_CPT_Pallete("24P", items).Remarks.length > 0 ?
                                                    <View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 10 : 0,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("24P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("24P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("24P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("24P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("24P", items).LocationNo}</Text>

                                                        </View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 10 : 0,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("24P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("24P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("24P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("24P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("24P", items).LocationNo}</Text>

                                                        </View>

                                                    </View>
                                                    :
                                                    <View style={{ width: (((screenWidth - 85) / 11) * 1.5) - 0, marginRight: items.Pallets.length > 1 ? 10 : 0, }}>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                        </View>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                        </View>

                                                    </View>

                                            }

                                            {
                                                Get_CPT_Pallete("23P", items) != undefined && Get_CPT_Pallete("23P", items).Remarks.length > 0 ?
                                                    <View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 10 : 0,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("23P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("23P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("23P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("23P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("23P", items).LocationNo}</Text>

                                                        </View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 10 : 0,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("23P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("23P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("23P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("23P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("23P", items).LocationNo}</Text>

                                                        </View>

                                                    </View>
                                                    :
                                                    <View style={{ width: (((screenWidth - 85) / 11) * 1.5) - 0, marginRight: items.Pallets.length > 1 ? 10 : 0, }}>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                        </View>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                        </View>

                                                    </View>

                                            }

                                            {
                                                Get_CPT_Pallete("22P", items) != undefined && Get_CPT_Pallete("22P", items).Remarks.length > 0 ?
                                                    <View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 10 : 0,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("22P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("22P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("22P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("22P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("22P", items).LocationNo}</Text>

                                                        </View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 10 : 0,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("22P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("22P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("22P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("22P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("22P", items).LocationNo}</Text>

                                                        </View>

                                                    </View>
                                                    :
                                                    <View style={{ width: (((screenWidth - 85) / 11) * 1.5) - 0, marginRight: items.Pallets.length > 1 ? 10 : 0, }}>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                        </View>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                        </View>

                                                    </View>

                                            }

                                            {
                                                Get_CPT_Pallete("21P", items) != undefined && Get_CPT_Pallete("21P", items).Remarks.length > 0 ?
                                                    <View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 10 : 0,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("21P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("21P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("21P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("21P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("21P", items).LocationNo}</Text>

                                                        </View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 10 : 0,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("21P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("21P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("21P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("21P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("21P", items).LocationNo}</Text>

                                                        </View>

                                                    </View>
                                                    :
                                                    <View style={{ width: (((screenWidth - 85) / 11) * 1.5) - 0, marginRight: items.Pallets.length > 1 ? 10 : 0, }}>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                        </View>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                        </View>

                                                    </View>

                                            }
                                        </View>
                                    }

                                    {
                                        items.CompartmentNo == 3 &&
                                        <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 10 }}>

                                            {
                                                Get_CPT_Pallete("33P", items) != undefined && Get_CPT_Pallete("33P", items).Remarks.length > 0 ?
                                                    <View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 6 : 0,
                                                            marginLeft: 6,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("33P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("33P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("33P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("33P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("33P", items).LocationNo}</Text>

                                                        </View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 6 : 0,
                                                            marginLeft: 6,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("33P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("33P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("33P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("33P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("33P", items).LocationNo}</Text>

                                                        </View>

                                                    </View>
                                                    :
                                                    <View style={{ width: (((screenWidth - 85) / 11) * 1.5) - 0, marginRight: items.Pallets.length > 1 ? 10 : 0, }}>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                        </View>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                        </View>

                                                    </View>

                                            }

                                            {
                                                Get_CPT_Pallete("32P", items) != undefined && Get_CPT_Pallete("32P", items).Remarks.length > 0 ?
                                                    <View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 6 : 0,
                                                            marginLeft: 6,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("32P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("32P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("32P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("32P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("32P", items).LocationNo}</Text>

                                                        </View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 6 : 0,
                                                            marginLeft: 6,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("32P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("32P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("32P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("32P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("32P", items).LocationNo}</Text>

                                                        </View>

                                                    </View>
                                                    :
                                                    <View style={{ width: (((screenWidth - 85) / 11) * 1.5) - 0, marginRight: items.Pallets.length > 1 ? 10 : 0, }}>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                        </View>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                        </View>

                                                    </View>

                                            }

                                            {
                                                Get_CPT_Pallete("31P", items) != undefined && Get_CPT_Pallete("31P", items).Remarks.length > 0 ?
                                                    <View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.2) - 10, marginRight: items.Pallets.length > 1 ? 6 : 0,
                                                            marginLeft: 6,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("31P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("31P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("31P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("31P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("31P", items).LocationNo}</Text>

                                                        </View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.2) - 10, marginRight: items.Pallets.length > 1 ? 6 : 0,
                                                            marginLeft: 6,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("31P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("31P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("31P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("31P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("31P", items).LocationNo}</Text>

                                                        </View>

                                                    </View>
                                                    :
                                                    <View style={{ width: (((screenWidth - 85) / 11) * 1.5) - 0, marginRight: items.Pallets.length > 1 ? 10 : 0, }}>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                        </View>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                        </View>

                                                    </View>

                                            }
                                        </View>
                                    }

                                    {
                                        items.CompartmentNo == 4 &&
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                            {
                                                Get_CPT_Pallete("43P", items) != undefined && Get_CPT_Pallete("43P", items).Remarks.length > 0 ?
                                                    <View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 10 : 5,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("43P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("43P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("43P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("43P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("43P", items).LocationNo}</Text>

                                                        </View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 10 : 5,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("43P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("43P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("43P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("43P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("43P", items).LocationNo}</Text>

                                                        </View>

                                                    </View>
                                                    :
                                                    <View style={{ width: (((screenWidth - 85) / 11) * 1.5) - 0, marginRight: 10, }}>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                        </View>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                        </View>

                                                    </View>

                                            }

                                            {
                                                Get_CPT_Pallete("42P", items) != undefined && Get_CPT_Pallete("42P", items).Remarks.length > 0 ?
                                                    <View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 10 : 5,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("42P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("42P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("42P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("42P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("42P", items).LocationNo}</Text>

                                                        </View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 10 : 5,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("42P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("42P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("42P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("42P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("42P", items).LocationNo}</Text>

                                                        </View>

                                                    </View>
                                                    :
                                                    <View style={{ width: (((screenWidth - 85) / 11) * 1.5) - 0, marginRight: 10, }}>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                        </View>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                        </View>

                                                    </View>

                                            }

                                            {
                                                Get_CPT_Pallete("41P", items) != undefined && Get_CPT_Pallete("41P", items).Remarks.length > 0 ?
                                                    <View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 10 : 0,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("41P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("41P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("41P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("41P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("41P", items).LocationNo}</Text>

                                                        </View>

                                                        <View style={{
                                                            width: (((screenWidth - 85) / 11) * 1.5) - 10, marginRight: items.Pallets.length > 1 ? 10 : 0,
                                                            borderRadius: 5, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: Bg_color(state, "", Get_CPT_Pallete("41P", items)), paddingVertical: 3, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                            <View style={{ flexDirection: 'row', alignItems: 'center', position: 'absolute', zIndex: 1, top: 2, left: 5, }}>

                                                                {check_true(state.FlightDetail.LockIcon) ?
                                                                    check_true(Get_CPT_Pallete("41P", items).IsBroken) ?
                                                                        <Image source={images.Brokenlockpng} style={{ resizeMode: 'stretch', height: 10, width: 10, tintColor: colors.BackArrow, }} />
                                                                        :
                                                                        check_true(Get_CPT_Pallete("41P", items).IsLocked) &&
                                                                        <FontAwesome name='lock' style={{ fontSize: FontSize.Size9, color: colors.BackArrow }} />
                                                                    :
                                                                    null
                                                                }

                                                                {check_true(state.FlightDetail.ImageIcon) &&
                                                                    Get_CPT_Pallete("41P", items).LocationImage != "0" &&
                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size8, color: colors.BackArrow, marginLeft: 5 }} />

                                                                }

                                                            </View>

                                                            <Text style={{ fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{Get_CPT_Pallete("41P", items).LocationNo}</Text>

                                                        </View>

                                                    </View>
                                                    :
                                                    <View style={{ width: (((screenWidth - 85) / 11) * 1.5) - 0, marginRight: items.Pallets.length > 1 ? 10 : 0, }}>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center'
                                                        }}>

                                                        </View>

                                                        <View style={{
                                                            width: "100%", borderRadius: 5, alignItems: 'center', justifyContent: 'center', marginTop: 6
                                                        }}>

                                                        </View>

                                                    </View>

                                            }

                                        </View>
                                    }


                                </View>
                            }

                        </View>
                    )
                }}
            />

        </View>
    )
}

export default connect()(Index);
