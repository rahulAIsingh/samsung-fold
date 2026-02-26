import { Text, TouchableOpacity, View, Dimensions, TextInput, Keyboard , useWindowDimensions} from 'react-native'
import { useEffect, useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

import { connect } from 'react-redux';

import DeviceInfo from 'react-native-device-info';

const UploadLog = (props) => {

    const {width: screenWidth} = useWindowDimensions();
    const {height: screenHeight} = useWindowDimensions();

    const [text, settext] = useState("");

    const { Close, onPress, setShowAlertTitle, setShowAlert } = props;

    const [IsTablet, setIsTablet] = useState(false);

    useEffect(() => {
        setIsTablet(DeviceInfo.isTablet())
        return () => {

        }
    }, [])

    const confirm = () => {

        if (text.trim() == "") {
            setShowAlertTitle("Please enter reson");
            setShowAlert(true);
            return;
        }

        onPress(text);
    }


    return (

        <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)' }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <TouchableOpacity activeOpacity={1} onPress={() => Keyboard.dismiss()} style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ width: IsTablet ? '70%' : screenWidth - 10, backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ paddingHorizontal: 13, paddingVertical: 10 }}>

                            <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                        </TouchableOpacity>

                    </View>

                    <Text style={{ width: '60%', alignSelf: 'center', marginTop: -30, fontSize: IsTablet ? FontSize.Size17 : FontSize.Size16, color: colors.primary, fontWeight: '600', textAlign: 'center' }}>Add Reason</Text>

                    <View style={{ width: '100%', }}>

                        <View style={{ width: "100%", marginTop: 5, justifyContent: 'center' }}>

                            <View style={{ width: IsTablet ? "70%" : screenWidth - 30, alignSelf: 'center', justifyContent: 'center' }}>

                                <View style={{ width: "100%", marginTop: 4, height: screenHeight / 4, borderRadius: 6, borderColor: colors.InputBorder, borderWidth: 1, padding: 0 }}>

                                    <TextInput
                                        style={{ height: '100%', width: '100%', flex: 1, paddingHorizontal: 10, fontSize: FontSize.Size16, color: colors.primary }}
                                        textAlignVertical="top"
                                        multiline={true}
                                        returnKeyType='done'
                                        numberOfLines={6}
                                        onChangeText={(text) => {
                                            settext(text)
                                        }}
                                    />

                                </View>

                            </View>

                        </View>

                    </View>

                    <TouchableOpacity activeOpacity={1} onPress={() => confirm()} style={{ marginTop: 20, alignSelf: 'center', height: 48, width: '35%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center', marginBottom: 20 }}>

                        <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Send</Text>

                    </TouchableOpacity>

                </View>

            </TouchableOpacity>

        </View>

    )
}

export default connect()(UploadLog);
