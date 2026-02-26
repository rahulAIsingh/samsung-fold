import {
    View,
    LogBox,
    TouchableOpacity,
    Dimensions
, useWindowDimensions} from 'react-native';

import QRCodeScanner from 'react-native-qrcode-scanner';

import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

import * as colors from '../../Utility/Colors';
import FontSize from '../../Utility/FontSize';

import DeviceInfo from 'react-native-device-info';

const Scanner = (props) => {

    const {width: screenWidth} = useWindowDimensions();
    const {height: screenHeight} = useWindowDimensions();

    const { onSuccess, Close } = props;

    LogBox.ignoreAllLogs(true);
    LogBox.ignoreLogs(['Remote debugger',
        'ViewPropTypes will be removed from React Native. Migrate to ViewPropTypes exported from \'deprecated-react-native-prop-types\'.',
        'NativeBase: The contrast ratio of',
        "[react-native-gesture-handler] Seems like you\'re using an old API with gesture components, check out new Gestures system!",

    ]);

    return (
        <View style={{ flex: 1, position: 'absolute', zIndex: 999999, top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)' }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ width: screenWidth, height: DeviceInfo.isTablet() ? screenHeight / 1 : screenHeight, backgroundColor: colors.WhiteOpacity5, }}>

                    <QRCodeScanner

                        cameraStyle={{ width: screenWidth, height: DeviceInfo.isTablet() ? screenHeight / 1 : screenHeight, }}
                        showMarker
                        onRead={onSuccess}
                        markerStyle={{ borderColor: colors.AlertCloseCircleo, borderRadius: 20, borderWidth: 4 }}

                    />

                    <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ position: 'absolute', right: 0, zIndex: 9999999, paddingHorizontal: 13, paddingVertical: 10, top: 14 }}>

                        <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                    </TouchableOpacity>

                </View>

            </View>

        </View >
    );
};

export default Scanner;