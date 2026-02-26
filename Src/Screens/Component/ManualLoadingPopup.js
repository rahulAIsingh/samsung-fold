import { Text, TouchableOpacity, View, TextInput } from 'react-native'
import { useEffect, useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

import { connect, useSelector } from 'react-redux';

import DeviceInfo from 'react-native-device-info';
import { Rolls } from '../../Utility/Rollids';

const ManualLoadingPopup = (props) => {
    const state = useSelector(state => state);

    const { Close, onPress, SelectedBaggageType } = props;


    const [IsTablet, setIsTablet] = useState(false);

    const [addOption, setAddOption] = useState("");
    const [weight, setWeight] = useState("");
    const [Pieces, setPieces] = useState("");
    const [Destination, setDestination] = useState("");
    const [BagtagNo, setBagtagNo] = useState("");

    const [AWB, setAWB] = useState("");

    const [ItemDescription, setItemDescription] = useState("");
    const [Reference, setReference] = useState("");

    useEffect(() => {
        setIsTablet(DeviceInfo.isTablet())

        if (SelectedBaggageType == "Baggage") {
            setAddOption("Baggage")
        }
        else if (SelectedBaggageType == "Cargo") {
            setAddOption("Cargo")
        }
        else if (SelectedBaggageType == "Mail") {
            setAddOption("Mail")
        }
        else if (SelectedBaggageType == "Others") {
            setAddOption("Others")
        }
        else if (SelectedBaggageType != "") {
            setAddOption("Baggage")
        }
        else if (SelectedBaggageType == "") {
            setAddOption("")
        }

        return () => {

        }
    }, []);

    const Confirm = () => {

        let request = [];

        if (addOption == "Others") {

            if (ItemDescription.trim() == "") {
                onPress({}, "Please Enter Item Description");
            }
            else {

                request = [{
                    "BaggageType": addOption,
                    "BaggaeClass": "O",
                    "Destination": Destination,
                    "BagtagNo": ItemDescription,
                    "Weight": weight,
                    "Pieces": Pieces,
                    "ReferenceNo": Reference.trim(),
                    "IsLoaded": true
                }]
                onPress(request, null);
            }

        }
        else if (addOption == "Cargo" || addOption == "Mail") {

            if (AWB.trim() == "") {
                onPress({}, "Please Enter AWB");
            }
            else {

                request = [{
                    "BaggageType": addOption,
                    "BaggaeClass": "O",
                    "Destination": Destination,
                    "BagtagNo": AWB,
                    "Weight": weight,
                    "Pieces": Pieces,
                    "ReferenceNo": Reference.trim() != "" ? "(" + Reference.trim() + ")" : "",
                    "IsLoaded": true
                }]
                onPress(request, null);
            }

        }
        else if (addOption == "Baggage") {

            if (BagtagNo == "") {
                onPress({}, "Please Enter BagTag No.");
            }
            else if (BagtagNo.length < 10) {
                onPress({}, "Bagtag number is too short");
            }
            else if (BagtagNo.length > 10) {
                onPress({}, "Bagtag number is too long");
            }
            else {

                request = [{
                    "BaggageType": SelectedBaggageType,
                    "BaggaeClass": "B",
                    "Destination": Destination,
                    "BagtagNo": BagtagNo,
                    "Weight": weight,
                    "Pieces": 1,
                    "ReferenceNo": Reference.trim() != "" ? "(" + Reference.trim() + ")" : "",
                    "IsLoaded": true
                }]
                onPress(request, null);
            }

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

                <View style={{ width: IsTablet ? Rolls[state.RoleName] == "Assistant" ? '80%' : '50%' : '96%', backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ paddingHorizontal: 13, paddingVertical: 8, alignSelf: 'flex-end', zIndex: 1 }}>

                            <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                        </TouchableOpacity>

                    </View>

                    <Text style={{ textAlign: 'center', marginTop: -25, marginBottom: 10, fontSize: DeviceInfo.isTablet() ? FontSize.Size22 : FontSize.Size18, color: colors.primary, fontWeight: '700' }}>{'Manual Loading'} - {addOption}{addOption == "Baggage" ? " - " + SelectedBaggageType : ""}</Text>

                    {
                        addOption != "Cargo" && addOption != "Mail" && addOption != "Others" ?
                            <View style={{ width: '100%' }}>

                                <View style={{ height: 40, width: "90%", marginTop: 10, paddingLeft: "2%", paddingRight: '2%', flexDirection: 'row', alignItems: 'center', alignSelf: 'center' }}>

                                    <View style={{ width: "35%", }}>

                                        <Text style={{ fontWeight: 'normal', fontSize: FontSize.Size17, color: colors.primary, }}>{"BagTag No.*"}</Text>

                                    </View>

                                    <View style={{ width: "60%", height: 45 }}>

                                        <TextInput
                                            style={[{
                                                borderWidth: 2, borderColor: colors.InputBorder,
                                                color: colors.primary,
                                                height: "90%", width: "100%",
                                                fontSize: FontSize.Size17,
                                                borderRadius: 6,
                                                justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                            }]}
                                            placeholderTextColor={"gray"}
                                            value={BagtagNo}
                                            onChangeText={(text) => {
                                                let value = text.replace(/\D/g, '');
                                                setBagtagNo(value)
                                            }}
                                            maxLength={10}
                                            textAlignVertical="top"
                                            returnKeyType='done'
                                        />
                                    </View>

                                </View>

                                <View style={{ height: 40, width: "90%", marginTop: 10, paddingLeft: "2%", paddingRight: '2%', flexDirection: 'row', alignItems: 'center', alignSelf: 'center' }}>

                                    <View style={{ width: "35%", }}>

                                        <Text style={{ fontWeight: 'normal', fontSize: FontSize.Size17, color: colors.primary, }}>{"Destination"}</Text>

                                    </View>

                                    <View style={{ width: "60%", height: 45 }}>

                                        <TextInput
                                            style={[{
                                                borderWidth: 2, borderColor: colors.InputBorder,
                                                color: colors.primary,
                                                height: "90%", width: "100%",
                                                fontSize: FontSize.Size17,
                                                borderRadius: 6,
                                                justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                            }]}
                                            placeholderTextColor={"gray"}
                                            value={Destination}
                                            onChangeText={(text) => {
                                                let value = text.replace(/[^A-Za-z]/g, '');
                                                setDestination(value.toUpperCase())
                                            }}
                                            maxLength={3}
                                            textAlignVertical="top"
                                            returnKeyType='done'
                                        />
                                    </View>

                                </View>

                                <View style={{ height: 40, width: "90%", marginTop: 10, paddingLeft: "2%", paddingRight: '2%', flexDirection: 'row', alignItems: 'center', alignSelf: 'center' }}>

                                    <View style={{ width: "35%", }}>

                                        <Text style={{ fontWeight: 'normal', fontSize: FontSize.Size17, color: colors.primary, }}>{"Weight"}</Text>

                                    </View>

                                    <View style={{ width: "60%", height: 45 }}>

                                        <TextInput
                                            style={[{
                                                borderWidth: 2, borderColor: colors.InputBorder,
                                                color: colors.primary,
                                                height: "90%", width: "100%",
                                                fontSize: FontSize.Size17,
                                                borderRadius: 6,
                                                justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                            }]}
                                            placeholderTextColor={"gray"}
                                            value={weight}
                                            onChangeText={(text) => {
                                                let value = text.replace(/\D/g, '');
                                                setWeight(value)
                                            }}
                                            maxLength={6}
                                            textAlignVertical="top"
                                            returnKeyType='done'
                                        />
                                    </View>

                                </View>

                                <View style={{ height: 40, width: "90%", marginTop: 10, paddingLeft: "2%", paddingRight: '2%', flexDirection: 'row', alignItems: 'center', alignSelf: 'center' }}>

                                    <View style={{ width: "35%", }}>

                                        <Text style={{ fontWeight: 'normal', fontSize: FontSize.Size17, color: colors.primary, }}>{"Remark"}</Text>

                                    </View>

                                    <View style={{ width: "60%", height: 45 }}>

                                        <TextInput
                                            style={[{
                                                borderWidth: 2, borderColor: colors.InputBorder,
                                                color: colors.primary,
                                                height: "90%", width: "100%",
                                                fontSize: FontSize.Size17,
                                                borderRadius: 6,
                                                justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                            }]}
                                            placeholderTextColor={"gray"}
                                            value={Reference}
                                            onChangeText={(text) => {
                                                let value = text.replace(/[^0-9A-Za-z ]/g, '')
                                                setReference(value)
                                            }}
                                            maxLength={20}
                                            textAlignVertical="top"
                                            returnKeyType='done'
                                        />
                                    </View>

                                </View>

                            </View>
                            :
                            addOption == "Cargo" || addOption == "Mail" ?
                                <View style={{ width: '100%' }}>

                                    <View style={{ height: 40, width: "90%", marginTop: 10, paddingLeft: "2%", paddingRight: '2%', flexDirection: 'row', alignItems: 'center', alignSelf: 'center' }}>

                                        <View style={{ width: "35%", }}>

                                            <Text style={{ fontWeight: 'normal', fontSize: FontSize.Size17, color: colors.primary, }}>{"AWB*"}</Text>

                                        </View>

                                        <View style={{ width: "60%", height: 45 }}>

                                            <TextInput
                                                style={[{
                                                    borderWidth: 2, borderColor: colors.InputBorder,
                                                    color: colors.primary,
                                                    height: "90%", width: "100%",
                                                    fontSize: FontSize.Size17,
                                                    borderRadius: 6,
                                                    justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                }]}
                                                placeholderTextColor={"gray"}
                                                value={AWB}
                                                onChangeText={(text) => {
                                                    let value = text.replace(/[^0-9A-Za-z ]/g, '')
                                                    setAWB(value)
                                                }}
                                                maxLength={15}
                                                textAlignVertical="top"
                                                returnKeyType='done'
                                            />
                                        </View>

                                    </View>

                                    <View style={{ height: 40, width: "90%", marginTop: 10, paddingLeft: "2%", paddingRight: '2%', flexDirection: 'row', alignItems: 'center', alignSelf: 'center' }}>

                                        <View style={{ width: "35%", }}>

                                            <Text style={{ fontWeight: 'normal', fontSize: FontSize.Size17, color: colors.primary, }}>{"Weight"}</Text>

                                        </View>

                                        <View style={{ width: "60%", height: 45 }}>

                                            <TextInput
                                                style={[{
                                                    borderWidth: 2, borderColor: colors.InputBorder,
                                                    color: colors.primary,
                                                    height: "90%", width: "100%",
                                                    fontSize: FontSize.Size17,
                                                    borderRadius: 6,
                                                    justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                }]}
                                                placeholderTextColor={"gray"}
                                                value={weight}
                                                onChangeText={(text) => {
                                                    let value = text.replace(/\D/g, '');
                                                    setWeight(value)
                                                }}
                                                maxLength={6}
                                                textAlignVertical="top"
                                                returnKeyType='done'
                                            />
                                        </View>

                                    </View>

                                    <View style={{ height: 40, width: "90%", marginTop: 10, paddingLeft: "2%", paddingRight: '2%', flexDirection: 'row', alignItems: 'center', alignSelf: 'center' }}>

                                        <View style={{ width: "35%", }}>

                                            <Text style={{ fontWeight: 'normal', fontSize: FontSize.Size17, color: colors.primary, }}>{"Pieces"}</Text>

                                        </View>

                                        <View style={{ width: "60%", height: 45 }}>

                                            <TextInput
                                                style={[{
                                                    borderWidth: 2, borderColor: colors.InputBorder,
                                                    color: colors.primary,
                                                    height: "90%", width: "100%",
                                                    fontSize: FontSize.Size17,
                                                    borderRadius: 6,
                                                    justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                }]}
                                                placeholderTextColor={"gray"}
                                                value={Pieces}
                                                onChangeText={(text) => {
                                                    let value = text.replace(/\D/g, '');
                                                    setPieces(value);
                                                }}
                                                maxLength={8}
                                                textAlignVertical="top"
                                                returnKeyType='done'
                                            />
                                        </View>

                                    </View>

                                    <View style={{ height: 40, width: "90%", marginTop: 10, paddingLeft: "2%", paddingRight: '2%', flexDirection: 'row', alignItems: 'center', alignSelf: 'center' }}>

                                        <View style={{ width: "35%", }}>

                                            <Text style={{ fontWeight: 'normal', fontSize: FontSize.Size17, color: colors.primary, }}>{"Destination"}</Text>

                                        </View>

                                        <View style={{ width: "60%", height: 45 }}>

                                            <TextInput
                                                style={[{
                                                    borderWidth: 2, borderColor: colors.InputBorder,
                                                    color: colors.primary,
                                                    height: "90%", width: "100%",
                                                    fontSize: FontSize.Size17,
                                                    borderRadius: 6,
                                                    justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                }]}
                                                placeholderTextColor={"gray"}
                                                value={Destination}
                                                onChangeText={(text) => {
                                                    let value = text.replace(/[^A-Za-z]/g, '')
                                                    setDestination(value.toUpperCase())
                                                }}
                                                maxLength={3}
                                                textAlignVertical="top"
                                                returnKeyType='done'
                                            />
                                        </View>

                                    </View>

                                    <View style={{ height: 40, width: "90%", marginTop: 10, paddingLeft: "2%", paddingRight: '2%', flexDirection: 'row', alignItems: 'center', alignSelf: 'center' }}>

                                        <View style={{ width: "35%", }}>

                                            <Text style={{ fontWeight: 'normal', fontSize: FontSize.Size17, color: colors.primary, }}>{"Remark"}</Text>

                                        </View>

                                        <View style={{ width: "60%", height: 45 }}>

                                            <TextInput
                                                style={[{
                                                    borderWidth: 2, borderColor: colors.InputBorder,
                                                    color: colors.primary,
                                                    height: "90%", width: "100%",
                                                    fontSize: FontSize.Size17,
                                                    borderRadius: 6,
                                                    justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                }]}
                                                placeholderTextColor={"gray"}
                                                value={Reference}
                                                onChangeText={(text) => {
                                                    let value = text.replace(/[^0-9A-Za-z ]/g, '')
                                                    setReference(value)
                                                }}
                                                maxLength={20}
                                                textAlignVertical="top"
                                                returnKeyType='done'
                                            />
                                        </View>

                                    </View>

                                </View>
                                :
                                addOption == "Others" ?
                                    <View style={{ width: '100%' }}>

                                        <View style={{ height: 40, width: "90%", marginTop: 10, paddingLeft: "2%", paddingRight: '2%', flexDirection: 'row', alignItems: 'center', alignSelf: 'center' }}>

                                            <View style={{ width: "35%", }}>

                                                <Text style={{ fontWeight: 'normal', fontSize: FontSize.Size17, color: colors.primary, }}>{"Item Desc.*"}</Text>

                                            </View>

                                            <View style={{ width: "60%", height: 45 }}>

                                                <TextInput
                                                    style={[{
                                                        borderWidth: 2, borderColor: colors.InputBorder,
                                                        color: colors.primary,
                                                        height: "90%", width: "100%",
                                                        fontSize: FontSize.Size17,
                                                        borderRadius: 6,
                                                        justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                    }]}
                                                    placeholderTextColor={"gray"}
                                                    value={ItemDescription}
                                                    onChangeText={(text) => {
                                                        let value = text.replace(/[^0-9A-Za-z ]/g, "")
                                                        setItemDescription(value)
                                                    }}
                                                    maxLength={20}
                                                    textAlignVertical="top"
                                                    returnKeyType='done'
                                                />
                                            </View>

                                        </View>

                                        <View style={{ height: 40, width: "90%", marginTop: 10, paddingLeft: "2%", paddingRight: '2%', flexDirection: 'row', alignItems: 'center', alignSelf: 'center' }}>

                                            <View style={{ width: "35%", }}>

                                                <Text style={{ fontWeight: 'normal', fontSize: FontSize.Size17, color: colors.primary, }}>{"Reference No."}</Text>

                                            </View>

                                            <View style={{ width: "60%", height: 45 }}>

                                                <TextInput
                                                    style={[{
                                                        borderWidth: 2, borderColor: colors.InputBorder,
                                                        color: colors.primary,
                                                        height: "90%", width: "100%",
                                                        fontSize: FontSize.Size17,
                                                        borderRadius: 6,
                                                        justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                    }]}
                                                    placeholderTextColor={"gray"}
                                                    value={Reference}
                                                    onChangeText={(text) => {
                                                        let value = text.replace(/[^0-9A-Za-z ]/g, '')
                                                        setReference(value)
                                                    }}
                                                    maxLength={10}
                                                    textAlignVertical="top"
                                                    returnKeyType='done'
                                                />
                                            </View>

                                        </View>

                                        <View style={{ height: 40, width: "90%", marginTop: 10, paddingLeft: "2%", paddingRight: '2%', flexDirection: 'row', alignItems: 'center', alignSelf: 'center' }}>

                                            <View style={{ width: "35%", }}>

                                                <Text style={{ fontWeight: 'normal', fontSize: FontSize.Size17, color: colors.primary, }}>{"Weight"}</Text>

                                            </View>

                                            <View style={{ width: "60%", height: 45 }}>

                                                <TextInput
                                                    style={[{
                                                        borderWidth: 2, borderColor: colors.InputBorder,
                                                        color: colors.primary,
                                                        height: "90%", width: "100%",
                                                        fontSize: FontSize.Size17,
                                                        borderRadius: 6,
                                                        justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                    }]}
                                                    placeholderTextColor={"gray"}
                                                    value={weight}
                                                    onChangeText={(text) => {
                                                        let value = text.replace(/\D/g, '');
                                                        setWeight(value)
                                                    }}
                                                    maxLength={6}
                                                    textAlignVertical="top"
                                                    returnKeyType='done'
                                                />
                                            </View>

                                        </View>

                                        <View style={{ height: 40, width: "90%", marginTop: 10, paddingLeft: "2%", paddingRight: '2%', flexDirection: 'row', alignItems: 'center', alignSelf: 'center' }}>

                                            <View style={{ width: "35%", }}>

                                                <Text style={{ fontWeight: 'normal', fontSize: FontSize.Size17, color: colors.primary, }}>{"Pieces"}</Text>

                                            </View>

                                            <View style={{ width: "60%", height: 45 }}>

                                                <TextInput
                                                    style={[{
                                                        borderWidth: 2, borderColor: colors.InputBorder,
                                                        color: colors.primary,
                                                        height: "90%", width: "100%",
                                                        fontSize: FontSize.Size17,
                                                        borderRadius: 6,
                                                        justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                    }]}
                                                    placeholderTextColor={"gray"}
                                                    value={Pieces}
                                                    onChangeText={(text) => {
                                                        let value = text.replace(/\D/g, '');
                                                        setPieces(value)
                                                    }}
                                                    maxLength={8}
                                                    textAlignVertical="top"
                                                    returnKeyType='done'
                                                />
                                            </View>

                                        </View>

                                        <View style={{ height: 40, width: "90%", marginTop: 10, paddingLeft: "2%", paddingRight: '2%', flexDirection: 'row', alignItems: 'center', alignSelf: 'center' }}>

                                            <View style={{ width: "35%", }}>

                                                <Text style={{ fontWeight: 'normal', fontSize: FontSize.Size17, color: colors.primary, }}>{"Destination"}</Text>

                                            </View>

                                            <View style={{ width: "60%", height: 45 }}>

                                                <TextInput
                                                    style={[{
                                                        borderWidth: 2, borderColor: colors.InputBorder,
                                                        color: colors.primary,
                                                        height: "90%", width: "100%",
                                                        fontSize: FontSize.Size17,
                                                        borderRadius: 6,
                                                        justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                    }]}
                                                    placeholderTextColor={"gray"}
                                                    value={Destination}
                                                    onChangeText={(text) => {
                                                        let value = text.replace(/[^A-Za-z]/g, '')
                                                        setDestination(value.toUpperCase())
                                                    }}
                                                    maxLength={3}
                                                    textAlignVertical="top"
                                                    returnKeyType='done'
                                                />
                                            </View>

                                        </View>

                                    </View>
                                    :
                                    null

                    }

                    <TouchableOpacity activeOpacity={1} onPress={Confirm} style={{ alignSelf: 'center', height: 48, width: IsTablet ? '40%' : '50%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 20 }}>

                        <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Confirm</Text>

                    </TouchableOpacity>

                </View>

            </View>

        </View >

    )
}

export default connect()(ManualLoadingPopup);