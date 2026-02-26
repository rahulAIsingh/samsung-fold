import {
    ImageBackground, BackHandler,
    View, Platform, SafeAreaView, StatusBar, Dimensions, Image, useWindowDimensions
} from 'react-native'
import { useEffect, useState } from 'react'
import images from '../../Utility/Images';
import * as colors from '../../Utility/Colors'

import NetInfo from "@react-native-community/netinfo";

import * as Action from '../../Utility/Redux/actions';

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { connect } from 'react-redux';

import DeviceInfo from 'react-native-device-info';

const Splash = (props) => {
    const { width: screenWidth, height: screenHeight } = useWindowDimensions();

    const [IsTablet, setIsTablet] = useState(false);

    const Check_Tablet = async () => {
        setIsTablet(DeviceInfo.isTablet())
    }

    useEffect(() => {
        Check_Tablet();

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

        BackHandler.exitApp();
        return true;
    }

    useEffect(() => {
        setTimeout(() => {
            check_Login();
        }, 1000);
        return () => {

        }
    }, [])

    const check_Login = async () => {

        if (DeviceInfo.isTablet()) {
            props.navigation.navigate("Login");
        }
        else if (!DeviceInfo.isTablet()) {
            props.navigation.navigate("Mobile_Login");
        }

    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.white }} >

            <View style={{ height: Platform.OS == 'android' ? 0 : STATUSBAR_HEIGHT, }}>
                <SafeAreaView >
                    <StatusBar hidden={true} barStyle='dark-content' backgroundColor={colors.white} animated={true} />
                </SafeAreaView>
            </View>

            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', }} >

                {
                    IsTablet ?
                        <>
                            <Image
                                source={images.login_bgs}
                                style={{ height: screenHeight + 100, width: screenWidth + 100, resizeMode: 'stretch', position: 'absolute', top: -100, bottom: 0, right: 0, zIndex: 0 }} />

                            <ImageBackground
                                // source={images.login_bgs}
                                resizeMode='stretch' style={{ height: screenHeight, width: screenWidth, justifyContent: 'center', alignItems: 'center', }} >

                                <Image source={images.Logo} style={{ height: screenWidth / 8, marginTop: '5%', width: screenWidth / 4, resizeMode: 'stretch' }} />

                            </ImageBackground>
                        </>
                        :
                        <ImageBackground
                            // source={images.login_bg}
                            resizeMode='stretch' style={{ height: screenHeight, width: screenWidth * 2.5, justifyContent: 'center', alignItems: 'center', }} >

                            <Image source={images.Logo} style={{ height: screenWidth / 4, marginTop: 12, width: screenWidth / 2, resizeMode: 'stretch' }} />

                        </ImageBackground>
                }

            </View>

        </View>
    )
}

export default connect()(Splash);
