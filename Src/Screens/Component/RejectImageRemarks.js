import { Text, TouchableOpacity, View, TextInput, Keyboard, StyleSheet, } from 'react-native';
import { useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import { BlurView } from "@react-native-community/blur";

import AntDesign from 'react-native-vector-icons/AntDesign';

import { connect, useSelector, } from 'react-redux';

import DeviceInfo from 'react-native-device-info';
import { Rolls } from '../../Utility/Rollids';
import { Dropdown } from 'react-native-element-dropdown';

const RejectImageRemarks = (props) => {
    const state = useSelector(state => state);

    const { Close, onPress, setShowAlertTitle, setShowAlert } = props;

    const IsTablet = DeviceInfo.isTablet();

    const [value, setValue] = useState(null);

    const [RejectedRemarks, setRejectedRemarks] = useState("");

    const dropdownData = state.RejectionsList.map(item => ({
        label: item,
        value: item
    }));

    const Confirm = () => {

        if (value == null) {
            setShowAlertTitle("Rejection Remarks Required!");
            setShowAlert(true);
            return;
        }
        else if (value == "Other" && RejectedRemarks.trim() == "") {
            setShowAlertTitle("Enter Rejection Remarks!");
            setShowAlert(true);
            return;
        }

        if (value == "Other") {
            onPress(RejectedRemarks.trim());
        }
        else if (value != null) {
            onPress(value);
        }

    }

    const renderItem = (item) => {
        const isSelected = item.value === value;
        return (
            <View
                style={[
                    styles.item,
                    isSelected && { backgroundColor: colors.DotActive }, // highlight selected row
                ]}
            >
                <Text style={{ fontSize: FontSize.Size15, color: isSelected ? colors.white : colors.black }}>{item.value}</Text>
            </View>
        );
    };

    return (

        <View style={{ flex: 1, position: 'absolute', zIndex: 99, top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)' }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <TouchableOpacity activeOpacity={1} onPress={Keyboard.dismiss} style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ width: IsTablet ? Rolls[state.RoleName] == "Assistant" ? '60%' : '40%' : '90%', backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <Text style={{ width: '60%', alignSelf: 'center', marginTop: 10, fontSize: IsTablet ? FontSize.Size15 : FontSize.Size16, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>Rejection Remarks</Text>

                    <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ position: 'absolute', right: 0, zIndex: 1, paddingHorizontal: 13, paddingVertical: 10 }}>

                        <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                    </TouchableOpacity>

                    <View style={{ height: 45, width: "90%", alignSelf: 'center', flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 8, marginTop: 20, }}>

                        <Dropdown
                            style={styles.dropdown}
                            placeholderStyle={styles.placeholderStyle}
                            selectedTextStyle={styles.selectedTextStyle}
                            itemTextStyle={{ color: colors.black, fontSize: FontSize.Size14 }}
                            containerStyle={{ marginTop: -5, borderColor: colors.InputBorder, borderRadius: 4, }}
                            search={false}
                            maxHeight={300}
                            data={dropdownData}
                            labelField="label"
                            valueField="value"
                            placeholder="Select Reason"
                            value={value}
                            itemContainerStyle={{ borderColor: colors.InputBorder, borderRadius: 4, backgroundColor: 'transparent' }}
                            renderItem={renderItem}
                            onChange={(item) => {
                                setValue(item.value);
                            }}
                        />

                    </View>

                    {value == "Other" &&
                        <View style={{ marginTop: 10, marginBottom: 0, alignSelf: 'center', height: 120, width: "90%", }}>

                            <TextInput
                                style={[{
                                    borderWidth: 1, borderColor: colors.InputBorder,
                                    fontSize: FontSize.Size14, color: colors.black,
                                    height: "100%", width: "100%",
                                    backgroundColor: colors.white, borderRadius: 8,
                                    justifyContent: "center", marginLeft: 0, paddingHorizontal: 8
                                }]}
                                placeholder='Rejection Remarks (100 characters)'
                                placeholderTextColor={colors.lightgray}
                                value={RejectedRemarks}
                                onChangeText={(text) => {
                                    const cleaned = text.replace(/[^A-Za-z0-9., ]/g, '');
                                    setRejectedRemarks(cleaned);
                                }}
                                multiline={true}
                                maxLength={100}
                                textAlignVertical="top"
                                returnKeyType='done'

                            />

                        </View>
                    }


                    <TouchableOpacity activeOpacity={1} onPress={() => { Confirm() }} style={{ marginTop: 15, marginBottom: 15, alignSelf: 'center', height: 48, width: IsTablet ? '45%' : '55%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                        <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Confirm</Text>

                    </TouchableOpacity>


                </View>

            </TouchableOpacity>

        </View >

    )
}

const styles = StyleSheet.create({
    container: { padding: 20 },
    label: { fontSize: 16, marginBottom: 10 },
    dropdown: {
        height: 45, width: '100%',
        borderColor: "gray",
        borderWidth: 0,
        borderRadius: 8,
        paddingHorizontal: 8,
    },
    placeholderStyle: {
        fontSize: FontSize.Size14,
        color: colors.lightgray,
    },
    selectedTextStyle: {
        fontSize: FontSize.Size14,
        color: colors.black,
    },
    item: {
        padding: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
    },
});


export default connect()(RejectImageRemarks);
