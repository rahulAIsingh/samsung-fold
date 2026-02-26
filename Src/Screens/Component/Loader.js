import {
    View,
    LogBox,
    Text,
    ActivityIndicator
} from 'react-native';

import * as Color from '../../Utility/Colors';
import FontSize from '../../Utility/FontSize';

const Loader = (props) => {

    LogBox.ignoreAllLogs(true);
    LogBox.ignoreLogs(['Remote debugger',
        'ViewPropTypes will be removed from React Native. Migrate to ViewPropTypes exported from \'deprecated-react-native-prop-types\'.',
        'NativeBase: The contrast ratio of',
        "[react-native-gesture-handler] Seems like you\'re using an old API with gesture components, check out new Gestures system!",

    ]);
    return (
        <>

            <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', position: 'absolute', justifyContent: 'center', alignItems: 'center', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999999, elevation: 0 }}>

                <View style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2, }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5, paddingLeft: 30, paddingRight: 30, paddingTop: 20, paddingBottom: 20, justifyContent: 'center', alignItems: 'center', flexDirection: 'row', backgroundColor: Color.white, borderRadius: 10 }}>

                    <ActivityIndicator size={'large'} color={Color.RED} />

                    <Text style={{ fontSize: FontSize.Size18, color: Color.black, marginLeft: 10 }}>Please wait...!</Text>

                </View>

            </View>

        </>
    );
};

export default Loader;