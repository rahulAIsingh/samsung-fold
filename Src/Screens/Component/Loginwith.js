import { Text, TouchableOpacity, View } from 'react-native';
import { useEffect, useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import { BlurView } from "@react-native-community/blur";

import { connect, useSelector, } from 'react-redux';

import DeviceInfo from 'react-native-device-info';
import { Rolls } from '../../Utility/Rollids';

const Loginwith = (props) => {
    const state = useSelector(state => state);

    const { onPress, responseJson } = props;

    const [IsTablet, setIsTablet] = useState(false);

    // 4 for master and 5 for assistant
    const [Selected, setSelected] = useState(responseJson.UserDetails.IsDeviceMode);

    useEffect(() => {
        setIsTablet(DeviceInfo.isTablet())


        return () => {

        }
    }, [])

    return (

        <View style={{ flex: 1, position: 'absolute', zIndex: 999999, top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)' }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ width: IsTablet ? Rolls[state.RoleName] == "Assistant" ? '60%' : '40%' : '90%', backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <Text style={{ width: '60%', alignSelf: 'center', marginTop: 10, fontSize: IsTablet ? FontSize.Size15 : FontSize.Size18, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>Login As</Text>

                    <View style={{ width: '65%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', alignSelf: 'center', marginVertical: 25, }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => { setSelected("4") }} style={{ flexDirection: 'row', alignItems: 'center', }}>

                            <View style={{ height: 16, width: 16, borderRadius: 8, backgroundColor: Selected == "4" ? colors.DotActive : 'transparent', borderWidth: 2, borderColor: Selected == "4" ? colors.DotActive : colors.gray, justifyContent: 'center', alignItems: 'center' }} />

                            <Text style={{ marginLeft: 8, fontSize: FontSize.Size16, color: colors.primary, fontWeight: '600', }}>MASTER</Text>

                        </TouchableOpacity>

                        <TouchableOpacity activeOpacity={1} onPress={() => { setSelected("5") }} style={{ flexDirection: 'row', alignItems: 'center', }}>

                            <View style={{ height: 16, width: 16, borderRadius: 8, backgroundColor: Selected == "5" ? colors.DotActive : 'transparent', borderWidth: 2, borderColor: Selected == "5" ? colors.DotActive : colors.gray, justifyContent: 'center', alignItems: 'center' }} />

                            <Text style={{ marginLeft: 8, fontSize: FontSize.Size16, color: colors.primary, fontWeight: '600', }}>ASSISTANT</Text>

                        </TouchableOpacity>

                    </View>


                    <View style={{ marginTop: 10, marginBottom: 18, alignSelf: 'center', height: 48, width: '80%', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => { onPress(Selected) }} style={{ height: "100%", width: '80%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                            <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Confirm</Text>

                        </TouchableOpacity>

                    </View>

                </View>

            </View>

        </View >

    )
}

export default connect()(Loginwith);
