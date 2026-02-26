import { Text, TouchableOpacity, View, FlatList } from 'react-native'
import { useEffect, useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors';
import * as Action from '../../Utility/Redux/actions';
import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

import { connect, useDispatch } from 'react-redux';

import DeviceInfo from 'react-native-device-info';
import moment from 'moment';

const ImageNotificationPopup = (props) => {

    const dispatch = useDispatch();

    const { data, onPress, refreshing, onRefresh } = props;

    const [IsTablet, setIsTablet] = useState(false);

    useEffect(() => {
        setIsTablet(DeviceInfo.isTablet())
        return () => {

        }
    }, [])

    const Confirm = () => {
        props.dispatch(Action.Set_ImageNotificationMessage(""));
        dispatch(Action.Set_ShowNotificationDot(false));
    }

    const Color = (item) => {

        // let color = "";

        // if (item.IsRead) {
        //     color = colors.primaryopacity77;
        // }
        // else {
        //     color = colors.primaryopacity77;
        // }

        return colors.primaryopacity77
    }

    const FontWeight = (item) => {
        let val = "";

        if (item.IsRead) {
            val = "normal";
        }
        else {
            val = "bold";
        }

        return val
    }




    return (

        <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)', zIndex: 999999 }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', }}>

                <View style={{ flex: 1, width: IsTablet ? '50%' : '90%', backgroundColor: colors.white, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 2, position: 'absolute', top: 0, bottom: 0, right: 0, height: '100%', }}>

                    <View style={{ alignItems: 'center' }}>

                        < Text style={{ alignSelf: 'center', marginTop: 8, fontSize: FontSize.Size19, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>Notification</Text>

                        <TouchableOpacity activeOpacity={1} onPress={() => { Confirm() }} style={{ position: 'absolute', right: 0, zIndex: 2, paddingHorizontal: 13, paddingVertical: 10 }}>

                            <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                        </TouchableOpacity>


                    </View>

                    <View style={{ flex: 1, padding: 5 }}>

                        <FlatList
                            style={{}}
                            data={data}
                            showsVerticalScrollIndicator={false}
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                            renderItem={({ item }) => (

                                <TouchableOpacity activeOpacity={1} onPress={() => { onPress(item) }} style={{

                                    borderBottomWidth: 1,
                                    borderBottomColor: colors.InputBorder,
                                    borderRadius: 8,
                                    paddingHorizontal: 15,
                                    paddingVertical: 10,
                                    marginBottom: 10,

                                }}>

                                    <Text style={{
                                        fontSize: FontSize.Size14,
                                        fontWeight: FontWeight(item),
                                        color: Color(item),
                                    }}>{item.Message}</Text>

                                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 5 }}>

                                        <Text style={{
                                            fontSize: FontSize.Size14,
                                            color: item.IsRead ? '#6c757d' : colors.black,
                                        }}>Created By: {item.CreatedBy}</Text>

                                        <Text style={{
                                            fontSize: 12,
                                            color: item.IsRead ? '#6c757d' : colors.black,
                                        }}>Date: {moment(item.DateTime, "MM/DD/YYYY hh:mm:ss a").format("DD MMM YY, hh:mm a").toString()}</Text>

                                    </View>

                                </TouchableOpacity>
                            )}
                        />

                    </View>

                </View>

            </View>

        </View>

    )
}

export default connect()(ImageNotificationPopup);
