import { Text, TouchableOpacity, View, Dimensions , useWindowDimensions} from 'react-native';
import { useEffect, useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

const {width: screenWidth} = useWindowDimensions();

import { connect, useSelector, } from 'react-redux';

import DeviceInfo from 'react-native-device-info';

const BRS_InformationPopup = (props) => {
    const state = useSelector(state => state);

    const { Close, BRSContainerRemarks, Selected_OBJ, onPress, Old } = props;

    const [IsTablet, setIsTablet] = useState(false);

    useEffect(() => {
        setIsTablet(DeviceInfo.isTablet())

        return () => {

        }
    }, [])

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

    return (

        <View style={{ flex: 1, position: 'absolute', zIndex: 999999, top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)' }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ width: DeviceInfo.isTablet() ? screenWidth / 1.6 : screenWidth - 20, backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ position: 'absolute', right: 0, zIndex: 1, paddingHorizontal: 13, paddingVertical: 10 }}>

                        <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                    </TouchableOpacity>

                    <Text style={{ width: '60%', alignSelf: 'center', marginTop: 10, fontSize: IsTablet ? FontSize.Size15 : FontSize.Size16, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>{"BRS Information"}</Text>

                    <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 20 }}>

                        <View style={{}}>

                            <View style={{}}>

                                <Text style={{ marginTop: '8%', fontSize: FontSize.Size19, color: colors.black, fontWeight: '700', textAlign: 'center' }}>LIR INFO</Text>

                            </View>

                            {state.FlightDetail.AircraftModel == "Wide Body" ?
                                <Text style={{ width: DeviceInfo.isTablet() ? (screenWidth / 4.2) : (screenWidth - 80) / 2, alignSelf: 'center', marginTop: '8%', fontSize: FontSize.Size16, color: colors.black, fontWeight: '700', textAlign: 'center' }}>{Selected_OBJ.Remarks}</Text>
                                :
                                <Text style={{ width: DeviceInfo.isTablet() ? (screenWidth / 4.2) : (screenWidth - 80) / 2, alignSelf: 'center', marginTop: '8%', fontSize: FontSize.Size16, color: colors.black, fontWeight: '700', textAlign: 'center' }}>{RemoveExtra(Selected_OBJ.Remarks)}</Text>
                            }

                        </View>

                        <View style={{ marginHorizontal: DeviceInfo.isTablet() ? 20 : 10, flexDirection: 'row', alignItems: 'center' }}>

                            <View style={{ width: DeviceInfo.isTablet() ? 40 : 25, height: 3, backgroundColor: colors.black, borderRadius: 1.5, }} />

                            <Ionicons name='chevron-forward-outline' size={DeviceInfo.isTablet() ? FontSize.Size30 : FontSize.Size25} color={colors.black} style={{ position: 'absolute', right: DeviceInfo.isTablet() ? -13 : -10, zIndex: 1 }} />

                        </View>

                        <View style={{}}>

                            <View style={{}}>

                                <Text style={{ marginTop: '8%', fontSize: FontSize.Size19, color: colors.black, fontWeight: '700', textAlign: 'center' }}>BRS INFO</Text>

                            </View>

                            {state.FlightDetail.AircraftModel == "Wide Body" ?
                                <Text style={{ width: DeviceInfo.isTablet() ? (screenWidth / 4.2) : (screenWidth - 80) / 2, alignSelf: 'center', marginTop: '8%', fontSize: FontSize.Size16, color: colors.black, fontWeight: '500', textAlign: 'center' }}>{BRSContainerRemarks}</Text>
                                :
                                <Text style={{ width: DeviceInfo.isTablet() ? (screenWidth / 4.2) : (screenWidth - 80) / 2, alignSelf: 'center', marginTop: '8%', fontSize: FontSize.Size16, color: colors.black, fontWeight: '500', textAlign: 'center' }}>{RemoveExtra(BRSContainerRemarks)}</Text>
                            }

                        </View>

                    </View>

                    <View style={{ width: '100%', alignSelf: 'center', alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row', marginTop: 30, marginBottom: 20, paddingHorizontal: 15 }}>

                        <TouchableOpacity activeOpacity={1} onPress={Old} style={{ alignSelf: 'center', height: 48, width: '40%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                            <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Load</Text>

                        </TouchableOpacity>

                        <TouchableOpacity activeOpacity={1} onPress={onPress} style={{ alignSelf: 'center', height: 48, width: '40%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                            <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Update & Load</Text>

                        </TouchableOpacity>

                    </View>

                </View>

            </View>

        </View>

    )
}

export default connect()(BRS_InformationPopup);
