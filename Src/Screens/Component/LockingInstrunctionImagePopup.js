import { TouchableOpacity, View, Dimensions, Image , useWindowDimensions} from 'react-native'
import React from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors';
import AntDesign from 'react-native-vector-icons/AntDesign';

const {height: screenHeight} = useWindowDimensions();

import { connect } from 'react-redux';

const LockingInstrunctionImagePopup = React.memo((props) => {

    const { Close, img } = props;

    return (

        <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)', zIndex: 999999 }}>

            <View style={{ position: 'absolute', bottom: 0, width: '100%', height: screenHeight / 3.5, backgroundColor: colors.white, }}>
                <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ position: 'absolute', right: 0, zIndex: 2, paddingHorizontal: 13, paddingVertical: 10 }}>

                    <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                </TouchableOpacity>

                <View style={{ flex: 1, width: '100%', marginTop: (screenHeight / 15) }}>

                    <Image
                        style={{ width: "100%", flex: 1, resizeMode: 'contain' }}
                        source={{ uri: `data:image/png;base64,${img}` }} />

                </View>

            </View>

        </View>

    )
})

export default connect()(LockingInstrunctionImagePopup);
