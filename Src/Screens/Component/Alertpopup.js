import { Text, TouchableOpacity, View, TextInput, } from 'react-native';
import { useEffect, useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

import { connect, useSelector, } from 'react-redux';

import DeviceInfo from 'react-native-device-info';
import { Rolls } from '../../Utility/Rollids';
import SpecialTags from './SpecialTags';

const Alertpopup = (props) => {
    const state = useSelector(state => state);

    const { Title, Close, onPress, ShowSplit, Split, ShowOk, Heading, Screen, Loading, ValidateLoad, cpt, ShowYesNo, YesNo, NoYes, No, TagsList } = props;

    const [IsTablet, setIsTablet] = useState(false);
    const [Number, setNumber] = useState("");
    const [Reference, setReference] = useState("");

    useEffect(() => {
        setIsTablet(DeviceInfo.isTablet())

        try {

            if (Loading != undefined && Loading && check_true(state.FlightDetail.BrsValidation)) {

                let result = Title.split("is")[0].trim();

                let split = SplitRemarks(result).split(" ");

                if (split.length > 2) {

                    let remark = split[0] + split[2] + split[1];

                    if (split[2].length == 2) {
                        let remar = split[0] + split[1] + split[2];
                        setNumber(remar);
                    }
                    else {
                        setNumber(remark);
                    }

                }
                else if (split.length == 1) {
                    setNumber(split[0]);
                }
                else {
                    setNumber("");
                }

            }

        } catch (error) {

        }

        return () => {

        }
    }, [])

    const SplitRemarks = (value) => {

        let data = value;

        let split = [];

        if (data.includes("\n")) {
            split = data.split("\n");

            split = split[0].trim() + " " + split[1].trim();

        }
        else {
            split = data.replace(/\s+/g, ' ').trim();
            split = split.slice(0, 13);

        }

        return split;
    }

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    return (

        <View style={{ flex: 1, position: 'absolute', zIndex: 999999, top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)' }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ width: IsTablet ? Rolls[state.RoleName] == "Assistant" ? '60%' : '40%' : '90%', backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <View style={{ alignItems: 'center' }}>

                        {Screen != undefined && (Screen == "MasterSingle" || Screen == "Scanner") &&
                            <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ position: 'absolute', right: 0, zIndex: 1, paddingHorizontal: 13, paddingVertical: 10 }}>

                                <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                            </TouchableOpacity>}
                        {Heading != undefined &&
                            < Text style={{ alignSelf: 'center', marginTop: '8%', fontSize: FontSize.Size19, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>{Heading}</Text>
                        }
                    </View>

                    <Text style={{ width: '60%', alignSelf: 'center', marginTop: '8%', fontSize: IsTablet ? FontSize.Size15 : FontSize.Size16, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>{Title}</Text>
                    {
                        TagsList != undefined && TagsList.length > 0 &&
                        <View style={{ width: '60%', alignSelf: 'center', justifyContent: 'center', alignItems: 'center' }}>
                            <SpecialTags tags={TagsList} />
                        </View>
                    }

                    {Screen != undefined && Screen == "MasterSingle" && Loading != undefined && Loading && check_true(state.FlightDetail.BrsValidation) &&
                        <View style={{ marginTop: 10, marginBottom: 0, alignSelf: 'center', width: IsTablet ? "50%" : "65%", }}>

                            <TextInput
                                style={[{
                                    borderWidth: 2, borderColor: colors.InputBorder,
                                    color: colors.black,
                                    height: 44, width: "100%",
                                    fontSize: FontSize.Size14,
                                    backgroundColor: colors.white, borderRadius: 6,
                                    justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                }]}
                                value={Number}
                                placeholder='Ex. AKE12345SQ'
                                onChangeText={(text) => {
                                    setNumber(text)
                                }}
                                numberOfLines={1}
                                returnKeyType='done'
                            />

                        </View>}

                    {
                        cpt != undefined && cpt == 5 &&
                        <View style={{ width: IsTablet ? "50%" : "65%", marginTop: 10, paddingLeft: "2%", paddingRight: '2%', alignSelf: 'center' }}>

                            <View style={{ paddingLeft: 8, marginBottom: 0, }}>

                                <Text style={{ fontWeight: 'normal', fontSize: FontSize.Size17, color: colors.black, }}>{"Remark"}</Text>

                            </View>

                            <View style={{ width: "100%", marginTop: 4, height: 45 }}>

                                <TextInput
                                    style={[{
                                        borderWidth: 2, borderColor: colors.InputBorder,
                                        color: colors.black,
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
                                    returnKeyType='done'
                                />
                            </View>

                        </View>
                    }

                    {NoYes != undefined && NoYes ?

                        <View style={{ marginTop: "10.5%", marginBottom: "10.5%", alignSelf: 'center', height: 48, width: '80%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                            <TouchableOpacity activeOpacity={1} onPress={No} style={{ height: "100%", width: '45%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>No</Text>

                            </TouchableOpacity>

                            <TouchableOpacity activeOpacity={1} onPress={() => { onPress() }} style={{ height: "100%", width: '45%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Yes</Text>

                            </TouchableOpacity>

                        </View>
                        :
                        YesNo != undefined ?
                            <View style={{ marginTop: "10.5%", marginBottom: "10.5%", alignSelf: 'center', height: 48, width: '80%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                <TouchableOpacity activeOpacity={1} onPress={Close} style={{ height: "100%", width: '45%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                    <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Cancel</Text>

                                </TouchableOpacity>

                                <TouchableOpacity activeOpacity={1} onPress={() => { onPress() }} style={{ height: "100%", width: '45%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                    <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Confirm</Text>

                                </TouchableOpacity>

                            </View>
                            :
                            ShowSplit != undefined ?

                                ShowSplit ?
                                    <TouchableOpacity activeOpacity={1} onPress={Split} style={{ marginTop: "10.5%", marginBottom: "10.5%", alignSelf: 'center', height: 48, width: '40%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                        <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Split</Text>

                                    </TouchableOpacity>
                                    :
                                    <View style={{ marginTop: "10.5%", marginBottom: "10.5%", alignSelf: 'center', height: 48, width: '80%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                        <TouchableOpacity activeOpacity={1} onPress={onPress} style={{ height: "100%", width: '48%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                            <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Confirm</Text>

                                        </TouchableOpacity>

                                        <TouchableOpacity activeOpacity={1} onPress={Split} style={{ height: "100%", width: '48%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                            <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Split</Text>

                                        </TouchableOpacity>

                                    </View>

                                :
                                ShowOk != undefined && ShowOk ?
                                    <TouchableOpacity activeOpacity={1} onPress={onPress} style={{ marginTop: "10.5%", marginBottom: "10.5%", alignSelf: 'center', height: 48, width: IsTablet ? '40%' : '45%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                        <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>OK</Text>

                                    </TouchableOpacity>
                                    :
                                    Loading != undefined && Loading && check_true(state.FlightDetail.BrsValidation) ?
                                        <View style={{ marginTop: "10.5%", marginBottom: "10.5%", alignSelf: 'center', height: 48, width: '80%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                            <TouchableOpacity activeOpacity={1} onPress={() => onPress(Number)} style={{ height: "100%", width: '45%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                                <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Load</Text>

                                            </TouchableOpacity>

                                            <TouchableOpacity activeOpacity={1} onPress={() => { ValidateLoad(Number) }} style={{ height: "100%", width: '45%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                                <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Validate & Load</Text>

                                            </TouchableOpacity>

                                        </View>
                                        :
                                        ShowYesNo != undefined && ShowYesNo ?
                                            <View style={{ marginTop: "10.5%", marginBottom: "10.5%", alignSelf: 'center', height: 48, width: '80%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

                                                <TouchableOpacity activeOpacity={1} onPress={Close} style={{ height: "100%", width: '48%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                                    <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>No</Text>

                                                </TouchableOpacity>

                                                <TouchableOpacity activeOpacity={1} onPress={onPress} style={{ height: "100%", width: '48%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                                    <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Yes</Text>

                                                </TouchableOpacity>

                                            </View>
                                            :
                                            <TouchableOpacity activeOpacity={1} onPress={() => onPress(Reference.trim())} style={{ marginTop: "10.5%", marginBottom: "10.5%", alignSelf: 'center', height: 48, width: IsTablet ? '40%' : '55%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                                <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Confirm</Text>

                                            </TouchableOpacity>

                    }
                </View>

            </View>

        </View >

    )
}

export default connect()(Alertpopup);
