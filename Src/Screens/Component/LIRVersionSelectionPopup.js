import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

import { connect } from 'react-redux';
import { Dropdown } from 'react-native-element-dropdown';

const LIRVersionSelectionPopup = (props) => {

    const { Close, ChangeLIR, setShowAlertPopup, setAlertTitle, SelectedLIR, setSelectedLIR, DropdownItems, onPreviewClick, ShowConfirmAlert, setShowConfirmAlert } = props;

    const onConfirm = () => {

        ChangeLIR()
    }

    const Validate = (item) => {

        if (SelectedLIR !== "") {

            if (item == "Preview") {
                onPreviewClick()
            }

            else if (item == "Confirm") {
                setShowConfirmAlert(true)
            }
        }
        else {
            setAlertTitle("Please select a LIR!")
            setShowAlertPopup(true)
        }

    }

    return (

        <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)' }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>


                <>
                    {!ShowConfirmAlert &&
                        <View style={{ width: '50%', backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                            <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                                <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ paddingHorizontal: 13, paddingVertical: 8, alignSelf: 'flex-end' }}>

                                    <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                                </TouchableOpacity>

                            </View>
                            <Text style={{ textAlign: 'center', marginTop: -10, fontSize: FontSize.Size22, color: colors.primary, fontWeight: '400' }}>Select LIR Version</Text>




                            <View style={{ width: "100%", alignItems: 'center' }}>


                                <View style={[{ borderWidth: 2, borderColor: colors.InputBorder, height: 50, width: "62%", marginLeft: 5, backgroundColor: colors.AA_popup_white, borderRadius: 10, marginTop: 10 }]}>

                                    <Dropdown

                                        style={[styless.dropdown, { color: colors.primary }]}
                                        itemTextStyle={{ color: colors.primary, fontSize: FontSize.Size20 }}
                                        containerStyle={{ borderWidth: 1, borderColor: colors.HedingBg, marginTop: -20 }}
                                        placeholderStyle={[styless.placeholderStyle, { color: "#acacac" }]}
                                        selectedTextStyle={styless.selectedTextStyle}
                                        inputSearchStyle={styless.inputSearchStyle}
                                        iconStyle={styless.iconStyle}
                                        data={DropdownItems}
                                        search={false}
                                        maxHeight={300}
                                        labelField="label"
                                        valueField="value"
                                        placeholder={'Select An Option...'}
                                        searchPlaceholder="Search..."
                                        value={SelectedLIR}
                                        onChange={item => {
                                            setSelectedLIR(item)

                                        }}
                                    />

                                </View>

                            </View>

                            <View style={{ flexDirection: 'row', alignContent: 'center', justifyContent: 'center' }}>

                                <TouchableOpacity activeOpacity={1} onPress={() => { Validate("Preview") }} style={{ alignSelf: 'center', height: 48, paddingLeft: 30, paddingRight: 30, borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 20 }}>

                                    <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Preview</Text>

                                </TouchableOpacity>

                                <TouchableOpacity activeOpacity={1} onPress={() => { Validate("Confirm") }} style={{ alignSelf: 'center', height: 48, paddingLeft: 30, paddingRight: 30, borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 20, marginLeft: 20 }}>

                                    <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Confirm</Text>

                                </TouchableOpacity>
                            </View>
                        </View>
                    }

                    {ShowConfirmAlert &&
                        <View style={{ width: '50%', backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                            <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                                <TouchableOpacity activeOpacity={1} onPress={() => { setShowConfirmAlert(false) }} style={{ paddingHorizontal: 13, paddingVertical: 8, alignSelf: 'flex-end' }}>

                                    <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.AlertCloseCircleo }} />

                                </TouchableOpacity>

                            </View>
                            <Text style={{ textAlign: 'center', marginTop: -10, fontSize: FontSize.Size22, color: colors.black, fontWeight: '400' }}>Are you sure you want to confirm?</Text>


                            <View style={{ flexDirection: 'row', alignContent: 'center', justifyContent: 'center' }}>
                                <TouchableOpacity activeOpacity={1} onPress={() => { setShowConfirmAlert(false) }} style={{ alignSelf: 'center', height: 48, paddingLeft: 30, paddingRight: 30, borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 20 }}>

                                    <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>No</Text>

                                </TouchableOpacity>

                                <TouchableOpacity activeOpacity={1} onPress={() => onConfirm()} style={{ alignSelf: 'center', height: 48, paddingLeft: 30, paddingRight: 30, borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 20, marginLeft: 20 }}>

                                    <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Yes</Text>

                                </TouchableOpacity>


                            </View>
                        </View>
                    }
                </>

            </View>

        </View >

    )
}

export default connect()(LIRVersionSelectionPopup);

const styless = StyleSheet.create(
    {
        dropdown: {
            height: "100%", width: "100%",
            borderColor: 'gray',
            marginLeft: 0,
            paddingHorizontal: 8,
            backgroundColor: "white",
            borderRadius: 6,
            color: 'black',
            marginTop: 0

        },
        icon: {
            marginRight: 5,
        },
        placeholderStyle: {
            fontSize: FontSize.Size20,
            color: 'black'
        },
        selectedTextStyle: {
            fontSize: FontSize.Size20,
            paddingLeft: 4,
            color: 'black'
        },
        iconStyle: {
            width: 20,
            height: 20,
        },
        inputSearchStyle: {
            height: 40,
            fontSize: FontSize.Size20,
            color: 'black'
        },

    }
);

