import { Text, TouchableOpacity, View } from 'react-native'
import { useEffect, useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

import { connect, useSelector } from 'react-redux';
import Alertpopup from './Alertpopup';

import A350900 from '../AllCompartment/Component/A350-900';
import E777300ER from '../AllCompartment/Component/E777-300ER';

const PreviewPopup = (props) => {
    const state = useSelector(state => state);

    const [ShowAlertPopup, setShowAlertPopup] = useState();
    const [alerttitle, setAlertTitle] = useState("");

    const { Close, PreviewData, SetShowLoader } = props;

    useEffect(() => {

        SetShowLoader(false)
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

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>


                <View style={{ marginLeft: 30, marginRight: 30, backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ paddingHorizontal: 13, paddingVertical: 8, alignSelf: 'flex-end' }}>

                            <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                        </TouchableOpacity>

                    </View>
                    <Text style={{ textAlign: 'center', marginTop: 10, marginBottom: 20, fontSize: FontSize.Size22, color: colors.primary, fontWeight: '400' }}>Preview</Text>

                    {
                        state.FlightDetail.AircraftType == "A350-900" &&
                        <A350900 navigation={props.navigation}
                            PreviewData={PreviewData}
                        />
                    }

                    {
                        state.FlightDetail.AircraftType == "777-300ER" &&
                        <E777300ER navigation={props.navigation}
                            PreviewData={PreviewData}
                        />
                    }


                </View>


            </View>
            {
                ShowAlertPopup &&
                <Alertpopup
                    Title={alerttitle}
                    Close={() => {
                        setShowAlertPopup(false);
                        setAlertTitle("")
                    }}
                    onPress={() => {
                        setShowAlertPopup(false);
                        setAlertTitle("")
                    }} />
            }


        </View >

    )
}

export default connect()(PreviewPopup);

