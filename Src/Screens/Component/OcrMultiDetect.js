import { Text, TouchableOpacity, View, FlatList, Dimensions, Image , useWindowDimensions} from 'react-native';
import { useEffect, useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

import { connect, useSelector, } from 'react-redux';

import DeviceInfo from 'react-native-device-info';
import { Rolls } from '../../Utility/Rollids';
import images from '../../Utility/Images';

const OcrMultiDetect = (props) => {
    const state = useSelector(state => state);

    const { Close, onPress, ShowMultipledetection } = props;

    const [IsTablet, setIsTablet] = useState(false);

    const {height: screenHeight} = useWindowDimensions();

    useEffect(() => {
        setIsTablet(DeviceInfo.isTablet())

        return () => {

        }
    }, [])

    const filter = (item) => {
        return item.length > 5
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

                <View style={{ width: IsTablet ? Rolls[state.RoleName] == "Assistant" ? '60%' : '40%' : '90%', backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <Text style={{ width: '60%', alignSelf: 'center', marginTop: 10, fontSize: IsTablet ? FontSize.Size15 : FontSize.Size16, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>Select</Text>

                    <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ position: 'absolute', right: 0, zIndex: 1, paddingHorizontal: 13, paddingVertical: 10 }}>

                        <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                    </TouchableOpacity>

                    <View style={{ width: '80%', backgroundColor: "rgba(0, 163, 176, 0.07)", borderWidth: 1, borderColor: "rgba(0, 163, 176, 1)", borderRadius: 15, marginVertical: 15, alignSelf: 'center', maxHeight: screenHeight / 2 }}>

                        <FlatList
                            data={ShowMultipledetection}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item, index }) => {
                                return (
                                    <TouchableOpacity activeOpacity={1} onPress={() => { onPress(item) }} style={{ width: '90%', alignSelf: 'center', paddingLeft: 10, paddingVertical: 13, borderBottomWidth: index == ShowMultipledetection.length - 1 ? 0 : 1, borderStyle: 'dashed', borderColor: "rgba(0, 0, 0, 0.2)", flexDirection: 'row', alignItems: 'center' }}>

                                        {
                                            filter(item) ?
                                                <Image source={images.OcrULD} style={{ height: 36, width: 36 }} />
                                                :
                                                <Image source={images.OcrLocation} style={{ height: 34, width: 34 }} />
                                        }

                                        <Text style={{ fontSize: FontSize.Size15, color: colors.black, marginLeft: 12 }}>{item}</Text>

                                    </TouchableOpacity>
                                )
                            }}
                        />
                    </View>

                </View>

            </View>

        </View >

    )
}

export default connect()(OcrMultiDetect);
