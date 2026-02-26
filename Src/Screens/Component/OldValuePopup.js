import { Text, TouchableOpacity, ScrollView, View, Dimensions } from 'react-native'
import { useEffect, useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

import { connect, useSelector, } from 'react-redux';

import DeviceInfo from 'react-native-device-info';
import { Rolls } from '../../Utility/Rollids';

const OldValuePopup = (props) => {
    const state = useSelector(state => state);

    const { Title, onPress, Override } = props;

    const [screenWidth, setscreenWidth] = useState(0);
    const [screenHeight, setscreenHeight] = useState(0);

    useEffect(() => {
        setscreenWidth(Dimensions.get('window').width);
        setscreenHeight(Dimensions.get('window').height);
    }, []);


    const RemoveExtra = (Remarks) => {

        let data = Remarks;

        let index = Remarks.indexOf("CPT");

        if (index != -1) {
            data = Remarks.slice(0, index)
        }

        let split = [];

        if (data.includes("\n")) {
            split = data.split("\n");
            split = split.map((item) => item.trim()).join(" ");
        }
        else if (data.includes("\r\n")) {
            split = data.split("\r\n");
            split = split.map((item) => item.trim()).join(" ");
        }
        else {
            split = data.replace(/\s+/g, ' ').trim();
        }

        return split;

    }

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    return (

        <View style={{ flex: 1, position: 'absolute', zIndex: 999, top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)' }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ width: DeviceInfo.isTablet() ? screenWidth / 1.6 : screenWidth - 20, maxHeight: screenHeight / 1.4, backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 25, marginBottom: 30 }}>

                        <View style={{}}>

                            <View style={{}}>

                                <Text style={{ marginTop: 0, fontSize: FontSize.Size19, color: colors.FinalReadback, fontWeight: '700', textAlign: 'center' }}>Previous</Text>

                            </View>

                            <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: DeviceInfo.isTablet() ? screenHeight / 2.5 : screenHeight / 2, }}>

                                {state.FlightDetail.AircraftModel == "Wide Body" ?
                                    <Text style={{ width: DeviceInfo.isTablet() ? (screenWidth / 4.2) : (screenWidth - 80) / 2, alignSelf: 'center', marginTop: 10, fontSize: FontSize.Size16, color: colors.FinalReadback, fontWeight: '700', textAlign: 'center' }}>{Title.OldValue}</Text>
                                    :
                                    <Text style={{ width: DeviceInfo.isTablet() ? (screenWidth / 4.2) : (screenWidth - 80) / 2, alignSelf: 'center', marginTop: 10, fontSize: FontSize.Size16, color: colors.FinalReadback, fontWeight: '700', textAlign: 'center' }}>{RemoveExtra(Title.OldValue)}</Text>
                                }

                            </ScrollView>

                        </View>

                        <View style={{ marginHorizontal: DeviceInfo.isTablet() ? 20 : 10, flexDirection: 'row', alignItems: 'center' }}>

                            <View style={{ width: DeviceInfo.isTablet() ? 40 : 25, height: 3, backgroundColor: colors.black, borderRadius: 1.5, }} />

                            <Ionicons name='chevron-forward-outline' size={DeviceInfo.isTablet() ? FontSize.Size30 : FontSize.Size25} color={colors.black} style={{ position: 'absolute', right: DeviceInfo.isTablet() ? -13 : -10, zIndex: 1 }} />

                        </View>

                        <View style={{}}>

                            <View style={{}}>

                                <Text style={{ marginTop: 0, fontSize: FontSize.Size19, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>Current</Text>

                            </View>

                            <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: DeviceInfo.isTablet() ? screenHeight / 2.5 : screenHeight / 2, }}>

                                {state.FlightDetail.AircraftModel == "Wide Body" ?
                                    <Text style={{ width: DeviceInfo.isTablet() ? (screenWidth / 4.2) : (screenWidth - 80) / 2, alignSelf: 'center', marginTop: 10, fontSize: FontSize.Size16, color: colors.primary, fontWeight: '500', textAlign: 'center' }}>{Title.Remarks}</Text>
                                    :
                                    <Text style={{ width: DeviceInfo.isTablet() ? (screenWidth / 4.2) : (screenWidth - 80) / 2, alignSelf: 'center', marginTop: 10, fontSize: FontSize.Size16, color: colors.primary, fontWeight: '500', textAlign: 'center' }}>{RemoveExtra(Title.Remarks)}</Text>
                                }

                            </ScrollView>

                        </View>

                    </View>

                    <TouchableOpacity activeOpacity={1} onPress={() => { onPress() }} style={{ position: 'absolute', right: 0, zIndex: 1, paddingHorizontal: 13, paddingVertical: 10, }}>

                        <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                    </TouchableOpacity>

                    {Rolls[state.RoleName] != "Assistant" && check_true(Title.BOverride) &&
                        <TouchableOpacity activeOpacity={1} onPress={Override} style={{ marginTop: 0, marginBottom: 20, alignSelf: 'center', height: 48, width: DeviceInfo.isTablet() ? '35%' : '45%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                            <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Override</Text>

                        </TouchableOpacity>}

                </View>

            </View>

        </View>

    )
}

export default connect()(OldValuePopup);
