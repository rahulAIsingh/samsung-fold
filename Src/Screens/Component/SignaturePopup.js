import { Text, TouchableOpacity, View, Dimensions , useWindowDimensions} from 'react-native'
import { useEffect, useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

const {width: screenWidth} = useWindowDimensions();
const {height: screenHeight} = useWindowDimensions();

import { connect } from 'react-redux';
import SignaturePad from 'react-native-signature-pad';

import DeviceInfo from 'react-native-device-info';

const SignaturePopup = (props) => {

    const [Image, setImage] = useState("");
    const { Close, onPress } = props;

    const [IsTablet, setIsTablet] = useState(false);

    useEffect(() => {
        setIsTablet(DeviceInfo.isTablet())
        return () => {

        }
    }, [])

    const _signaturePadError = ({ }) => {
        console.log('error');
    };

    const _signaturePadChange = ({ base64DataUrl }) => {
        setImage(base64DataUrl)

    };

    return (

        <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)' }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ width: IsTablet ? '70%' : screenWidth - 10, backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ paddingHorizontal: 13, paddingVertical: 10 }}>

                            <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                        </TouchableOpacity>

                    </View>

                    <Text style={{ width: '60%', alignSelf: 'center', marginTop: IsTablet ? 0 : -30, fontSize: IsTablet ? FontSize.Size15 : FontSize.Size16, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>Signature</Text>

                    <View style={{ width: '100%', }}>

                        <View style={{ width: "100%", marginTop: 20, justifyContent: 'center' }}>

                            <View style={{ width: IsTablet ? "70%" : screenWidth - 30, alignSelf: 'center', justifyContent: 'center' }}>

                                <View style={{ width: "100%", marginTop: 4, height: screenHeight / 2.3, borderRadius: 6, borderColor: colors.InputBorder, borderWidth: 1, padding: 6 }}>

                                    <SignaturePad
                                        penColor={colors.DotActive}
                                        onError={_signaturePadError}
                                        onChange={_signaturePadChange}
                                        style={{ flex: 1, backgroundColor: 'transparent' }}
                                        dataURL={""} />

                                </View>

                            </View>

                        </View>

                    </View>

                    <TouchableOpacity activeOpacity={1} onPress={() => onPress(Image)} style={{ marginTop: "7%", alignSelf: 'center', height: 48, width: '40%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center', marginBottom: 20 }}>

                        <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Confirm</Text>

                    </TouchableOpacity>

                </View>

            </View>

        </View>

    )
}

export default connect()(SignaturePopup);
