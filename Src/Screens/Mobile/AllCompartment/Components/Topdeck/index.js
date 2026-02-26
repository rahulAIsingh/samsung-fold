import {
    Text, TouchableOpacity,
    View, Image, ScrollView,
} from 'react-native'
import { useEffect, useState, useRef } from 'react'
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

    const scrollViewRef = useRef(null);

    const [contentWidth, setContentWidth] = useState(0);
    const [containerWidth, setContainerWidth] = useState(0);

    useEffect(() => {
        if (contentWidth > 0 && containerWidth > 0) {
            const x = contentWidth - containerWidth;
            requestAnimationFrame(() => {
                scrollViewRef.current?.scrollTo({ x, y: 0, animated: false });
            });
        }
    }, [contentWidth, containerWidth]);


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
        <View style={{ width: "100%", marginTop: 0, height: '100%', flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>

            <View style={{ height: '90%', flexDirection: 'row', alignItems: 'center', width: screenWidth - 15, justifyContent: 'center', }}>

                <ScrollView
                    ref={scrollViewRef}
                    horizontal={true}
                    onContentSizeChange={(w) => setContentWidth(w)}
                    onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ flexDirection: "row", }}>

                    {
                        [...state.TopDeck_Info?.Compartments[0]?.Locations ?? []].reverse().map((item, index) => {
                            return (

                                <TouchableOpacity key={index} activeOpacity={1} onPress={() => navigateToSingle(0)} style={{ height: '100%', width: 80 }}>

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

                                </TouchableOpacity>
                            )
                        })}

                </ScrollView>

            </View>

        </View>
    )
}

export default connect()(Index);
