import {
    Text, TouchableOpacity,
    View, Image
} from 'react-native'
import images from '../../../../Utility/Images';
import FontSize from '../../../../Utility/FontSize';
import * as colors from '../../../../Utility/Colors';
import LinearGradient from 'react-native-linear-gradient';

import { connect } from 'react-redux';
import moment from 'moment';

const AirlineCard = (props) => {

    const { item, onPress } = props;

    const Get_borderColor = () => {

        let color = "";

        if (item.IsLir) {

            if (item.LirStatus == 1) {
                color = "darkgray";
            }
            else if (item.LirStatus == 2) {
                color = colors.FinalReadback;
            }
            else if (item.LirStatus == 3) {
                color = colors.LightBlue;
            }
            else if (item.LirStatus == 4) {
                color = colors.LoadCompleted;
            }

        }
        else if (!item.IsLir) {
            color = "lightgray";
        }

        return color;

    }

    const Get_Color = () => {

        let color = "";

        if (item.IsLir) {

            if (item.LirStatus == 1) {
                color = "darkgray";
            }
            else if (item.LirStatus == 2) {
                color = colors.FinalReadback;
            }
            else if (item.LirStatus == 3) {
                color = colors.LightBlue;
            }
            else if (item.LirStatus == 4) {
                color = colors.LoadCompleted;
            }

        }
        else if (!item.IsLir) {
            color = "rgba(0, 0, 0, 0)";
        }

        return color;

    }

    const Get_Logo = () => {

        let image = "";

        if (item.FlightNo.slice(0, 2) == "SQ") {
            image = images.Singapor;
        }
        else if (item.FlightNo.slice(0, 2) == "OZ") {
            image = images.Oz;
        }
        else if (item.FlightNo.slice(0, 2) == "EY") {
            image = images.ETIHAD;
        }
        else if (item.FlightNo.slice(0, 2) == "CX") {
            image = images.CX;
        }
        else if (item.FlightNo.slice(0, 2) == "MH") {
            image = images.MH;
        }
        else if (item.FlightNo.slice(0, 2) == "PR") {
            image = images.PR;
        }
        else if (item.FlightNo.slice(0, 2) == "SV") {
            image = images.SV;
        }

        else if (item.FlightNo.slice(0, 2) == "QR") {
            image = images.QR;
        }
        else if (item.FlightNo.slice(0, 2) == "TG") {
            image = images.TG;
        }
        else if (item.FlightNo.slice(0, 2) == "VN") {
            image = images.VN;
        }
        else if (item.FlightNo.slice(0, 2) == "5J") {
            image = images.Cebu;
        }
        else if (item.FlightNo.slice(0, 2) == "DG") {
            image = images.Cebu;
        }
        else if (item.FlightNo.slice(0, 2) == "T6") {
            image = images.Cebu;
        }
        else if (item.FlightNo.slice(0, 2) == "SK") {
            image = images.SK;
        }
        else if (item.FlightNo.slice(0, 2) == "AC") {
            image = images.AC;
        }

        return image;
    }

    return (
        <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={{ width: '95%', borderRadius: 8, borderWidth: 2, borderColor: Get_borderColor(), }} >

            <LinearGradient
                colors={[
                    colors.Gray,
                    colors.Gray,
                    colors.white 
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}         // horizontal
                style={{ width: '100%', borderRadius: 8, padding: 14, overflow: 'hidden', }}>

                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                        <View style={{ height: 36, width: 36, borderWidth: 0, borderColor: colors.DotActive, borderRadius: 0, overflow: 'hidden' }}>

                            <Image source={Get_Logo()} style={{ height: "100%", width: "100%", resizeMode: 'contain', }} />

                        </View>

                        <View style={{ marginLeft: 6 }}>

                            <Text style={{ fontSize: FontSize.Size15, fontWeight: 'bold', color: colors.black }}>{item.AirlineName}</Text>

                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                <Image source={images.location} style={{ tintColor: colors.primary, height: 14, width: 14, resizeMode: 'contain' }} />

                                <Text style={{ fontSize: FontSize.Size14, marginLeft: 5, fontWeight: '600', color: colors.primary }}>{item.Origin}</Text>

                            </View>

                        </View>

                    </View>

                    <View style={{ backgroundColor: colors.RED, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 }}>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: 'normal', color: colors.white }}>Bay #</Text>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '600', color: colors.white }}>{item.Gate}</Text>

                    </View>

                </View>

                <View style={{ marginTop: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

                    <LinearGradient
                        colors={[
                            'rgba(80, 40, 79, 0.77)',   // #50284F @ 77%
                            'rgba(80, 40, 79, 0.77)',   // #50284F @ 77%
                            'rgba(182, 91, 180, 0.77)' // #B65BB4 @ 77%
                        ]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}         // horizontal
                        style={{ marginRight: 10, borderRadius: 10, borderColor: colors.primary, borderWidth: 0 }}>

                        <View style={{ borderRadius: 10, paddingVertical: 12, paddingLeft: 12, paddingRight: 40 }}>

                            <View style={{ flexDirection: 'row', }}>

                                <Image source={images.departure} style={{ tintColor: colors.white, height: 15, width: 15, marginTop: 4, resizeMode: 'contain' }} />

                                <View style={{ marginLeft: 5, }}>

                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', color: colors.white }}>Flight #</Text>

                                    <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', color: colors.white }}>{item.FlightNo}</Text>

                                </View>

                            </View>

                        </View>

                    </LinearGradient>

                    <LinearGradient
                        colors={[
                            'rgba(80, 40, 79, 0.77)',   // #50284F @ 77%
                            'rgba(80, 40, 79, 0.77)',   // #50284F @ 77%
                            'rgba(182, 91, 180, 0.77)' // #B65BB4 @ 77%
                        ]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}         // horizontal
                        style={{ marginRight: 10, borderRadius: 10, borderColor: colors.primary, borderWidth: 0 }}>

                        <View style={{ borderRadius: 10, paddingVertical: 12, paddingLeft: 12, paddingRight: 43 }}>

                            <View style={{ flexDirection: 'row', }}>

                                <Image source={images.form} style={{ tintColor: colors.white, height: 15, width: 15, marginTop: 3, resizeMode: 'contain' }} />

                                <View style={{ marginLeft: 5, }}>

                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', color: colors.white }}>Reg. #</Text>

                                    <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', color: colors.white }}>{item.RegNo}</Text>

                                </View>

                            </View>

                        </View>

                    </LinearGradient>

                </View>

                <View style={{ marginTop: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

                    <View style={{ marginRight: 10, paddingVertical: 12, paddingHorizontal: 12 }}>

                        <View style={{ flexDirection: 'row', }}>

                            <Image source={images.calendar} style={{ tintColor: colors.primary, height: 15, width: 15, marginTop: 3, resizeMode: 'contain' }} />

                            <View style={{ marginLeft: 5, }}>

                                <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', color: colors.primary }}>Date</Text>

                                <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', color: colors.primary }}>{moment(item.FlightDate, "MM/DD/YYYY hh:mm a").format("YYYY-MM-DD").toString()}</Text>

                            </View>

                        </View>

                    </View>

                    <View style={{ paddingVertical: 12, paddingHorizontal: 12 }}>

                        <View style={{ flexDirection: 'row', }}>

                            <Image source={images.clock} style={{ tintColor: colors.primary, height: 15, width: 15, marginTop: 3, resizeMode: 'contain' }} />

                            <View style={{ marginLeft: 5, }}>

                                <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', color: colors.primary }}>Time</Text>

                                <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', color: colors.primary }}>{item.FlightTime}</Text>

                            </View>

                        </View>

                    </View>

                </View>

            </LinearGradient>

            <View style={{ position: 'absolute', zIndex: 1, bottom: 0, left: 0, right: 0, height: 14, backgroundColor: Get_Color() }} />


        </TouchableOpacity>
    )
}

export default connect()(AirlineCard);
