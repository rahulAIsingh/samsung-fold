import { Text, TouchableOpacity, View } from 'react-native'
import { useEffect, useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors';
import * as Action from '../../Utility/Redux/actions';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { BlurView } from "@react-native-community/blur";

import { connect, useSelector, } from 'react-redux';

import DeviceInfo from 'react-native-device-info';
import { Rolls } from '../../Utility/Rollids';

const NotificationPopup = (props) => {
    const state = useSelector(state => state);

    const [IsTablet, setIsTablet] = useState(false);

    useEffect(() => {
        setIsTablet(DeviceInfo.isTablet())
        return () => {

        }
    }, [])

    const Confirm = () => {

        AsyncStorage.setItem("LirVersion", String(state.FlightDetail.LirVersion));

        AsyncStorage.setItem("UpdatedOn", state.FlightDetail.UpdatedOn);

        AsyncStorage.getItem("RoleName").then((value) => {
            if (Rolls[value] == "Controller") {
                props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
            }

        })
        props.dispatch(Action.SetNotification_Date(""));
        props.dispatch(Action.SetShow_Notification(false));

    }

    const Get_Message = (val) => {
        let message = "";
        if (val == "CONTROLLER") {
            message = "Controller has made some changes in LIR. Please Check the all compartment view for more details.";
        }
        else if (val == "LIR") {
            message = "New LIR Edition has been updated. Please Check the all compartment view for more details.";
        }
        return message;
    }

    return (

        <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)', zIndex: 999999 }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ width: IsTablet ? Rolls[state.RoleName] == "Assistant" ? '60%' : '40%' : '90%', backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                    </View>

                    <Text style={{ width: '60%', alignSelf: 'center', marginTop: '8%', fontSize: FontSize.Size15, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>{Get_Message(state.Notification_data)}</Text>

                    <TouchableOpacity activeOpacity={1} onPress={() => Confirm()} style={{ marginTop: "10.5%", marginBottom: "10.5%", alignSelf: 'center', height: 48, width: '40%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                        <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Confirm</Text>

                    </TouchableOpacity>

                </View>

            </View>

        </View>

    )
}

export default connect()(NotificationPopup);
