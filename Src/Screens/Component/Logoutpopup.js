import { useEffect, useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity
} from 'react-native';
 
import { connect, useSelector } from 'react-redux';
 
import * as colors from '../../Utility/Colors';
import FontSize from '../../Utility/FontSize';
 
import { BlurView } from "@react-native-community/blur";

import DeviceInfo from 'react-native-device-info';
import { Rolls } from '../../Utility/Rollids';

const Logoutpopup = (props) => {

    const state = useSelector(state => state);
     
    const { Confirm, Cancel, Title } = props;

    const [IsTablet, setIsTablet] = useState(false);

    useEffect(() => {
        setIsTablet(DeviceInfo.isTablet())
        return () => {

        }
    }, [])
 

    return (
        <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)', zIndex: 9 }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={3}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ width: IsTablet ? Rolls[state.RoleName] == "Assistant" ? '60%' : '40%' : '90%', backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>
 
                    </View>
 
                    <Text style={{ width: IsTablet ? '60%' : '80%', alignSelf: 'center', marginTop: '8%', fontSize: FontSize.Size17, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>{Title}</Text>

                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => Cancel()} style={{ marginTop: "10.5%", marginBottom: "10.5%", alignSelf: 'center', height: 48, width: IsTablet ? '35%' : '40%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                            <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Cancel</Text>

                        </TouchableOpacity>

                        <TouchableOpacity activeOpacity={1} onPress={() => Confirm()} style={{ marginTop: "10.5%", marginBottom: "10.5%", alignSelf: 'center', height: 48, width: IsTablet ? '35%' : '40%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                            <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Confirm</Text>

                        </TouchableOpacity>

                    </View>

                </View>

            </View>

        </View>
    );
};

export default connect()(Logoutpopup);