import {
    BackHandler, Text, TouchableOpacity,
    View, Platform, SafeAreaView, StatusBar, Dimensions, Image
, useWindowDimensions} from 'react-native'
import { useEffect } from 'react'
import images from '../../../Utility/Images';
import FontSize from '../../../Utility/FontSize';
import * as colors from '../../../Utility/Colors'

import NetInfo from "@react-native-community/netinfo";
import Ionicons from 'react-native-vector-icons/Ionicons';

import * as Action from '../../../Utility/Redux/actions';

const {width: screenWidth} = useWindowDimensions();
const {height: screenHeight} = useWindowDimensions();

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { connect, useSelector } from 'react-redux';

import A350900 from './Component/A350-900';
import TopDeck from './Component/TopDeck';

const Index = (props) => {
    const state = useSelector(state => state);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            props.dispatch(Action.NetworkConnection(state.isConnected));
        });
        BackHandler.addEventListener('hardwareBackPress', handleBackButton);
        return () => {
            unsubscribe();
            BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
        }
    }, []);

    const handleBackButton = () => {
        return true;
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.white }} >

            <View style={{ height: Platform.OS == 'android' ? 0 : STATUSBAR_HEIGHT, }}>
                <SafeAreaView >
                    <StatusBar hidden={false} barStyle='dark-content' backgroundColor={colors.TopNavBar} animated={true} />
                </SafeAreaView>
            </View>

            <Image source={images.login_bg} style={{ resizeMode: 'stretch', height: screenHeight, width: screenWidth * 2.5, justifyContent: 'center', alignItems: 'center', alignSelf: 'center', zIndex: -1, position: 'absolute' }} />

            <View style={{ width: screenWidth, paddingTop: 3, paddingLeft: 5, paddingRight: 10, flexDirection: 'row', alignItems: 'center', backgroundColor: colors.TopNavBar }}>

                <TouchableOpacity activeOpacity={1} style={{ height: 45, width: 45, justifyContent: 'center', alignItems: 'center' }} onPress={() => { props.navigation.navigate("Mobile_FlightView") }}>

                    <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.black, marginRight: 5 }} />

                </TouchableOpacity>

                <Text style={{ fontSize: FontSize.Size18, marginLeft: 0, marginBottom: 2, fontWeight: '700', color: colors.black, }}>Locking Status</Text>

            </View>

            <View style={{ flex: 1, }} >

                <View style={{ width: screenWidth, marginTop: 10, marginBottom: 10 }}>

                    {
                        state.Deck == "LOWER" ?
                            <A350900
                                navigation={props.navigation}
                            />
                            :
                            state.Deck == "TOP" &&
                            <TopDeck />
                    }

                </View>

            </View>

        </View>
    )
}

export default connect()(Index);
