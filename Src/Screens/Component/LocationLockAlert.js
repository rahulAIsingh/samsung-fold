import { Text, TouchableOpacity, View, Platform, Dimensions, Image, , useWindowDimensions} from 'react-native'
import { useEffect, useState } from 'react'
import images from '../../Utility/Images';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import Entypo from 'react-native-vector-icons/Entypo';
import Foundation from 'react-native-vector-icons/Foundation';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

const {height: screenHeight} = useWindowDimensions();

import { connect } from 'react-redux';

import DeviceInfo from 'react-native-device-info';

const LocationLockAlert = (props) => {

    const { Title, Message, Close, onPress, setBrockenLock, BrockenLock, ShowAlertTitle, onPressCamera, } = props;

    const [IsTablet, setIsTablet] = useState(false);

    useEffect(() => {
        setIsTablet(DeviceInfo.isTablet())
        return () => {

        }
    }, [])

    return (

        <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)' }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ width: IsTablet ? '50%' : '94%', backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ paddingHorizontal: 13, paddingVertical: 10 }}>

                            <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                        </TouchableOpacity>

                    </View>

                    <Text style={{ width: '60%', alignSelf: 'center', marginTop: Platform.OS == "android" ? -25 : 0, fontSize: FontSize.Size15, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>{Title}</Text>

                    {ShowAlertTitle == "unlocked" &&
                        <View style={{ flexDirection: 'row', marginTop: 10, marginBottom: -20, alignItems: 'center', alignSelf: 'center', }}>

                            <Foundation name='alert' size={FontSize.Size24} color={"orange"} />

                            <Text style={{ fontSize: FontSize.Size16, fontWeight: '600', marginLeft: 8, color: "orange" }}>Lock Not Found</Text>

                        </View>
                    }

                    <Image source={images.unlock} style={{ alignSelf: 'center', height: screenHeight / 3.5, width: screenHeight / 3.5, resizeMode: IsTablet ? 'contain' : 'stretch', marginTop: 30, marginLeft: '10%' }} />

                    <Text style={{ width: '60%', alignSelf: 'center', marginTop: IsTablet ? 15 : 10, fontSize: FontSize.Size15, color: colors.black, fontWeight: '700', textAlign: 'center' }}>{Message}</Text>

                    <TouchableOpacity activeOpacity={1} onPress={() => { setBrockenLock(x => !x) }} style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'center', marginTop: IsTablet ? 7 : 10, }}>

                        {BrockenLock ?
                            <FontAwesome name='check-square' size={IsTablet ? 30 : 20} color={colors.DotActive} />
                            :
                            <FontAwesome name='square-o' size={IsTablet ? 30 : 20} color={colors.gray} style={{ marginTop: 0 }} />
                        }

                        <Text style={{ fontSize: FontSize.Size15, color: colors.black, fontWeight: '700', marginLeft: 13, }}>{"Broken Lock"}</Text>

                    </TouchableOpacity>

                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>

                        <TouchableOpacity activeOpacity={1} onPress={onPress} style={{ marginTop: 20, alignSelf: 'center', height: 48, width: '40%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center', marginBottom: 15 }}>

                            <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Confirm</Text>

                        </TouchableOpacity>


                        <TouchableOpacity activeOpacity={1} onPress={onPressCamera} style={{ marginLeft: 20 }}>

                            <Entypo name='camera' style={{ fontSize: FontSize.Size30, color: colors.BackArrow, }} />

                        </TouchableOpacity>


                    </View>

                </View>

            </View>

        </View>

    )
}

export default connect()(LocationLockAlert);
