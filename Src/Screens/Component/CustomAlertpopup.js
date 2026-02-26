import { Text, TouchableOpacity, View } from 'react-native'
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'
import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

import { connect } from 'react-redux';

const CustomAlertpopup = (props) => {

    const { Title, Close, onPress, type, ongoBackPress } = props;

    return (

        <View style={{ flex: 1, position: 'absolute', zIndex: 999999, top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)' }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ width: '40%', backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ paddingHorizontal: 13, paddingVertical: 10 }}>

                            <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                        </TouchableOpacity>

                    </View>

                    <Text style={{ width: '60%', alignSelf: 'center', marginTop: '8%', fontSize: FontSize.Size15, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>{Title}</Text>

                    {type == "unsubback" ?
                        <View style={{ flexDirection: 'row', justifyContent: 'center' }}>

                            <TouchableOpacity activeOpacity={1} onPress={ongoBackPress} style={{ marginTop: "10.5%", marginBottom: "10.5%", alignSelf: 'center', height: 48, width: '30%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>GoBack</Text>

                            </TouchableOpacity>

                            <TouchableOpacity activeOpacity={1} onPress={onPress} style={{ marginLeft: 20, marginTop: "10.5%", marginBottom: "10.5%", alignSelf: 'center', height: 48, width: '30%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Cancel</Text>

                            </TouchableOpacity>
                        </View>
                        :
                        <>
                            <TouchableOpacity activeOpacity={1} onPress={onPress} style={{ marginTop: "10.5%", marginBottom: "10.5%", alignSelf: 'center', height: 48, width: '40%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Confirm</Text>

                            </TouchableOpacity>
                        </>
                    }
                </View>

            </View>

        </View>

    )
}

export default connect()(CustomAlertpopup);
