import {
    View,
    Image,
    LogBox,
    Text,
    Dimensions,
    TouchableOpacity
, useWindowDimensions} from 'react-native';

const {width: screenWidth} = useWindowDimensions();

import * as Color from '../../Utility/Colors';
import FontSize from '../../Utility/FontSize';
import Images from '../../Utility/Images';
import Const from '../../Utility/Const';

const InternetAlert = (props) => {

    const { onPress } = props;

    LogBox.ignoreAllLogs(true);
    LogBox.ignoreLogs(['Remote debugger',
        'ViewPropTypes will be removed from React Native. Migrate to ViewPropTypes exported from \'deprecated-react-native-prop-types\'.',
        'NativeBase: The contrast ratio of',
        "[react-native-gesture-handler] Seems like you\'re using an old API with gesture components, check out new Gestures system!",

    ]);
    return (
        <>
            <View style={{ backgroundColor: Color.white, position: 'absolute', justifyContent: 'center', alignItems: 'center', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999, elevation: 0, }}>

                <Image source={Images.No_Internet_Connection_UI} style={{ height: screenWidth / 2, width: screenWidth / 2, resizeMode: 'stretch' }} />

                <Text style={{ marginTop: 10, fontSize: FontSize.Size20, color: Color.primary, fontWeight: 'bold' }}>Whoops</Text>

                <Text style={{ marginTop: 5, fontSize: FontSize.Size15, color: Color.gray, textAlign: 'center' }}>{Const.NoInternet}</Text>

                <TouchableOpacity activeOpacity={0.7} onPress={onPress} style={{ paddingHorizontal: 35, paddingVertical: 15, backgroundColor: Color.background, borderRadius: 7, marginTop: 25 }}>

                    <Text style={{ fontSize: FontSize.Size16, color: Color.white, }}>Try Again</Text>

                </TouchableOpacity>



            </View>
        </>
    );
};

export default InternetAlert;