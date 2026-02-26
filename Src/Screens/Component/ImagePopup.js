import { Text, TouchableOpacity, View, Image } from 'react-native';
import images from '../../Utility/Images';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

import { connect } from 'react-redux';

const ImagePopup = (props) => {

    const { Title, Close, onPress, ImageURI } = props;

    return (

        <View style={{ flex: 1, position: 'absolute', zIndex: 1, top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)' }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ width: '50%', backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>

                        <Text style={{ marginTop: 12, fontSize: FontSize.Size15, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>{Title}</Text>

                        <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ paddingHorizontal: 13, paddingVertical: 10, position: 'absolute', right: 0, top: 0 }}>

                            <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                        </TouchableOpacity>

                    </View>

                    <TouchableOpacity activeOpacity={1} onPress={() => { onPress(ImageURI) }} style={{ height: '40%', width: "40%", marginTop: '7%', }}>
                        <Image source={ImageURI == "" ? images.camera : { uri: 'data:image/png;base64,' + ImageURI }} style={{ height: '100%', width: "100%", resizeMode: 'contain', }} />
                    </TouchableOpacity>

                </View>

            </View>

        </View>

    )
}

export default connect()(ImagePopup);
