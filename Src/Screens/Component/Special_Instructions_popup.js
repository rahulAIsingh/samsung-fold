import { Text, TouchableOpacity, View, Dimensions, TextInput, ScrollView , useWindowDimensions} from 'react-native'
import { useEffect, useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

const {height: screenHeight} = useWindowDimensions();

import { connect } from 'react-redux';

import DeviceInfo from 'react-native-device-info';

const Special_Instructions_popup = (props) => {

    const [text, settext] = useState("");

    const { Close, onPress, defaultValue } = props;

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

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', }}>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flex: 1, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                    <View style={{ width: IsTablet ? '70%' : '92%', backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                            <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ paddingHorizontal: 13, paddingVertical: 10 }}>

                                <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                            </TouchableOpacity>

                        </View>

                        <Text style={{ width: '60%', alignSelf: 'center', marginTop: IsTablet ? "-3%" : -30, fontSize: FontSize.Size15, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>Special Instructions</Text>

                        <View style={{ width: '100%', }}>

                            <View style={{ width: "100%", marginTop: 20, justifyContent: 'center' }}>

                                <View style={{ width: IsTablet ? "70%" : "85%", alignSelf: 'center', justifyContent: 'center' }}>

                                    <Text style={{ fontSize: FontSize.Size12, fontWeight: 'bold', color: colors.black, textAlign: 'left' }}>Remarks</Text>

                                    <View style={{ width: "100%", marginTop: 4, height: screenHeight / 2.7 }}>

                                        <TextInput
                                            style={{ color: colors.black, height: "100%", width: "100%", fontSize: FontSize.Size14, backgroundColor: colors.WhiteOpacity, borderRadius: 6, borderColor: colors.InputBorder, borderWidth: 1, paddingHorizontal: 8 }}
                                            maxLength={200}
                                            textAlignVertical="top"
                                            defaultValue={defaultValue}
                                            underlineColorAndroid="transparent"
                                            multiline={true}
                                            returnKeyType='done'
                                            numberOfLines={4}
                                            onChangeText={(text) => {
                                                settext(text)
                                            }}
                                        />

                                    </View>

                                </View>

                            </View>

                        </View>

                        <TouchableOpacity activeOpacity={1} onPress={() => onPress(text)} style={{ marginTop: 20, alignSelf: 'center', height: 48, width: '40%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center', marginBottom: 20, }}>

                            <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Confirm</Text>

                        </TouchableOpacity>

                    </View>

                </ScrollView>

            </View>

        </View>

    )
}

export default connect()(Special_Instructions_popup);
