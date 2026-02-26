import { Text, TouchableOpacity, View, Platform, SafeAreaView, RefreshControl, StatusBar, Dimensions, Image, ScrollView } from 'react-native';
import { useCallback, useEffect, useState } from 'react';
import images from '../../Utility/Images';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import Ionicons from 'react-native-vector-icons/Ionicons';
import Octicons from 'react-native-vector-icons/Octicons';

import RNFS from 'react-native-fs';

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { connect, useSelector } from 'react-redux';

import DeviceInfo from 'react-native-device-info';
import { Rolls } from '../../Utility/Rollids';
import { CDN_URL, URL } from '../../Utility/Apis/auth';
import ImageWithLoader from './ImageWithLoader';
import Alertpopup from './Alertpopup';
import CheckNofitLR from '../../Utility/CheckNofitLR';

const CaptureImageAlert = (props) => {
    const state = useSelector(state => state);


    const { Title, Close, onPress, Confirm, MultipleImageArray, Delete_SelectedImage,
        RejectImage, ApproveImage, ShowZoomImage, isBagTag, isConfirmDisabled, setShowRejectImageRemarks, LocationNo, ConfirmParallelNoFit, Get_Images_refresh } = props;

    const [IsTablet, setIsTablet] = useState(false);
    const [SelectionArray, setSelectionArray] = useState(MultipleImageArray);

    const [RefreshView, setRefreshView] = useState(1);

    const [screenWidth, setscreenWidth] = useState(0);
    const [screenHeight, setscreenHeight] = useState(0);

    const [ShowAlert, setShowAlert] = useState(false);
    const [ShowAlertTitle, setShowAlertTitle] = useState("");

    const [ShowLRAlert, setShowLRAlert] = useState(false);

    const [refreshing, setRefreshing] = useState(false);
    const [cpt5showapprove, setcpt5showapprove] = useState(true);

    const cacheDir = RNFS.CachesDirectoryPath;

    useEffect(() => {

        if (Title.startsWith("5")) {
            setcpt5showapprove(false);
        }

        setSelectionArray(MultipleImageArray);

        setscreenWidth(Dimensions.get('window').width);
        setscreenHeight(Dimensions.get('window').height);

        setIsTablet(DeviceInfo.isTablet())
        return () => {

        }
    }, [])

    const Selection = (item) => {

        if (item.selected != undefined && item.selected) {
            item.selected = false
        }
        else {
            item.selected = true
        }

        setRefreshView(new Date().getTime())

    }

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    const approv = () => {

        let filter = SelectionArray.filter((item) => item.selected);

        if (filter.length > 0) {
            ApproveImage(SelectionArray);
        }

    }

    const Reject = () => {

        let filter = SelectionArray.filter((item) => item.selected);

        if (filter.length > 0) {
            if (check_true(state.FlightDetail.IsRejectionRemarkMandatory)) {
                setShowRejectImageRemarks(SelectionArray);
            }
            else {
                RejectImage(SelectionArray);
            }
        }

    }

    const Delete = () => {

        let filter = SelectionArray.filter((item) => item.selected);

        if (filter.length > 0) {
            Delete_SelectedImage(SelectionArray)
        }

    }

    const showremarks = (val) => {

        if (val.RejectedRemarks != undefined && (val?.RejectedRemarks != null || val?.RejectedRemarks != "")) {
            setShowAlertTitle(val?.RejectedRemarks);
            setShowAlert(true);
        }
    }

    const confirmclick = async () => {

        try {

            if (LocationNo != undefined) {
                const result = await CheckNofitLR(state, LocationNo);

                if (result) {
                    setShowLRAlert(result);
                    return;
                }
            }

            Confirm();
        } catch (error) {

        }

    }

    const onRefresh = useCallback(() => {
        // 👇 Call your refresh logic here (like API call or data reload)
        Get_Images_refresh(setRefreshing)

    }, []);

    return (

        <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: colors.white }}>


            <View style={{ height: Platform.OS == 'android' ? 0 : STATUSBAR_HEIGHT, }}>
                <SafeAreaView >
                    <StatusBar hidden={false} barStyle='dark-content' backgroundColor={colors.white} animated={true} />
                </SafeAreaView>
            </View>

            {/* <Image source={images.login_bg} style={{ resizeMode: 'stretch', height: screenHeight, width: screenWidth * 2.5, justifyContent: 'center', alignItems: 'center', alignSelf: 'center', zIndex: -1, position: 'absolute' }} /> */}

            <View style={{ width: screenWidth, paddingTop: 3, paddingLeft: 5, paddingRight: 5, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: colors.white }}>

                <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                    <TouchableOpacity activeOpacity={1} style={{ height: 45, width: 45, justifyContent: 'center', alignItems: 'center' }} onPress={() => { Close() }}>

                        <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, marginRight: 5 }} />

                    </TouchableOpacity>

                    <Text style={{ fontSize: FontSize.Size18, marginLeft: 0, marginBottom: 2, fontWeight: '700', color: colors.primary, }}>{Title}</Text>

                </View>

            </View>

            <View style={{ width: '100%', marginTop: 10, marginBottom: 5, }}>

                {
                    state.FlightDetail.Signature.length > 10 ?
                        null
                        :
                        Rolls[state.RoleName] == "Master" && MultipleImageArray.length != 0 &&
                        <View style={{ width: IsTablet ? '70%' : '90%', flexDirection: 'row', alignItems: 'center', alignSelf: 'center', justifyContent: check_true(state.FlightDetail.ImageApproveReject) ? 'space-between' : 'center' }}>

                            {isBagTag == undefined && check_true(state.FlightDetail.ImageApproveReject) && cpt5showapprove && state.FlightDetail.AircraftModel != "Narrow Body" &&
                                <TouchableOpacity activeOpacity={1} onPress={() => approv()} style={{ alignSelf: 'center', height: 36, width: IsTablet ? '30%' : '31%', borderRadius: 30, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                    <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '500', }}>Approve</Text>

                                </TouchableOpacity>
                            }

                            {isBagTag == undefined && check_true(state.FlightDetail.ImageApproveReject) && cpt5showapprove && state.FlightDetail.AircraftModel != "Narrow Body" &&
                                <TouchableOpacity activeOpacity={1} onPress={() => { Reject() }} style={{ alignSelf: 'center', height: 36, width: IsTablet ? '30%' : '31%', borderRadius: 30, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                    <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '500', }}>Reject</Text>

                                </TouchableOpacity>
                            }

                            <TouchableOpacity activeOpacity={1} onPress={() => { Delete() }} style={{ alignSelf: 'center', height: 36, width: IsTablet ? '30%' : '31%', borderRadius: 30, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                                <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '500', }}>Delete</Text>

                            </TouchableOpacity>

                        </View>
                }
                {state.FlightDetail.Signature.length > 10 ?
                    null
                    :
                    Rolls[state.RoleName] != "Master" && MultipleImageArray.length != 0 &&
                    <TouchableOpacity activeOpacity={1} onPress={() => { Delete() }} style={{ alignSelf: 'center', height: 36, width: IsTablet ? '40%' : '82%', borderRadius: 30, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                        <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '500', }}>Delete</Text>

                    </TouchableOpacity>
                }

            </View>

            <Text style={{ marginHorizontal: 5, alignSelf: 'center', marginBottom: 5, fontSize: FontSize.Size16, color: colors.primaryopacity77, fontWeight: '500', }}>I must have a photo of Position, ULD number, locks engaged, and Tag (if applicable)</Text>

            <View style={{ flex: 1, width: '100%', height: '100%', backgroundColor: colors.WhiteOpacity5, borderWidth: 0, borderColor: colors.InputBorder, borderRadius: 0, }}>

                {
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        refreshControl={
                            <RefreshControl
                                refreshing={refreshing}
                                onRefresh={onRefresh}
                                colors={[colors.DotActive]} // optional: Android spinner color
                                tintColor={colors.DotActive}  // optional: iOS spinner color
                                title="Refreshing..." // optional
                            />
                        }
                        style={{ flex: 1 }}
                        contentContainerStyle={{ width: '100%', justifyContent: 'center', alignItems: 'center', }}>

                        <View style={{ flex: 1, width: screenWidth, flexDirection: 'row', marginTop: 5, alignSelf: 'center', alignItems: 'center', flexWrap: 'wrap', paddingHorizontal: IsTablet ? 20 : 0 }}>

                            {SelectionArray.map((item, index) => {

                                const imagepath = item.ImageID == 0 ? "file:///" + cacheDir + "/" + item.ImageContent : URL + "/uploads/" + item.ImageContent;

                                return (
                                    <TouchableOpacity key={index} onLongPress={() => { showremarks(item) }} activeOpacity={1} onPress={() => { ShowZoomImage(imagepath) }}

                                        style={{ height: IsTablet ? Rolls[state.RoleName] == "Assistant" ? (screenWidth / 4) : (screenWidth / 9) : (screenWidth / 3), width: IsTablet ? Rolls[state.RoleName] == "Assistant" ? (screenWidth / 4) : (screenWidth / 5.5) : (screenWidth / 3.25), marginLeft: 7, alignSelf: 'center', borderRadius: 6, borderWidth: check_true(state.FlightDetail.ImageApproveReject) && item.ImageStatus != 1 ? 3 : 0, borderColor: item.ImageStatus == 2 ? colors.RED : colors.imggreen, marginTop: IsTablet ? Rolls[state.RoleName] == "Assistant" ? 30 : 20 : index < 2 ? 0 : 26, marginBottom: IsTablet ? Rolls[state.RoleName] == "Assistant" ? 5 : 11 : 5 }}>

                                        <ImageWithLoader
                                            uri={imagepath}
                                            style={{ height: '100%', width: "100%", resizeMode: 'stretch', borderRadius: 6, }}
                                        />

                                        {state.FlightDetail.Signature.length > 10 ? null : cpt5showapprove && state.FlightDetail.AircraftModel != "Narrow Body" &&

                                            <TouchableOpacity activeOpacity={1} onPress={() => { Selection(item) }} style={{ height: 70, width: 70, position: 'absolute', top: -5, right: -12, justifyContent: 'center', alignItems: 'center', }}>

                                                <Image source={images.ImageSelectionbg} style={{ height: "100%", width: "100%", resizeMode: 'stretch' }} />

                                                <Octicons key={RefreshView} name='check' style={{ fontSize: IsTablet ? FontSize.Size25 : FontSize.Size22, color: item.selected ? colors.DotActive : colors.black, position: 'absolute', top: 6, right: 16 }} />

                                            </TouchableOpacity>}


                                        {isBagTag == undefined && item.LockStatus != 1 &&
                                            <Text style={{ fontSize: FontSize.Size14, color: colors.black, fontWeight: '600', zIndex: 1 }}>{item.LockStatus == 1 ? "Pending" : item.LockStatus == 2 ? "UnLock" : "Lock"}</Text>
                                        }

                                    </TouchableOpacity>
                                )
                            })}


                        </View>
                    </ScrollView>
                }


                <View>

                    {
                        state.FlightDetail.Signature.length > 10 ? null :
                            <TouchableOpacity activeOpacity={1}
                                disabled={state.FlightDetail.Signature.length > 10 ?
                                    true
                                    : MultipleImageArray.length == 0 ? false
                                        : isBagTag == undefined ?

                                            MultipleImageArray.length < parseInt(state.FlightDetail.MaxImage) ? false
                                                : true
                                            : MultipleImageArray.length < 2 ? false
                                                : true}
                                onPress={() => { onPress() }} style={{ alignSelf: 'center', }}>
                                <Image source={images.camera} style={{ tintColor: colors.gray, height: 60, width: 60, resizeMode: 'contain', }} />
                            </TouchableOpacity>
                    }

                    {
                        state.FlightDetail.Signature.length > 10 ? null :
                            <Text style={{ width: '60%', alignSelf: 'center', marginTop: 1, marginBottom: 7, fontSize: FontSize.Size15, color: colors.gray, fontWeight: '500', textAlign: 'center' }}>Click icon to capture image</Text>}


                    {state.FlightDetail.Signature.length > 10 ?
                        null
                        :

                        <TouchableOpacity activeOpacity={1} disabled={isConfirmDisabled} onPress={confirmclick} style={{ marginBottom: 10, alignSelf: 'center', height: 40, width: IsTablet ? '40%' : '82%', borderRadius: 30, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                            <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Confirm</Text>

                        </TouchableOpacity>
                    }

                </View>

            </View>

            {
                ShowLRAlert &&
                <Alertpopup
                    Title={`Do you want to use the same images for Location No. ${LocationNo.endsWith("L") ? LocationNo.replace("L", "R") : LocationNo.endsWith("R") ? LocationNo.replace("R", "L") : LocationNo} ?`}
                    NoYes={true}
                    No={() => {
                        setShowLRAlert(false)
                        Confirm();
                    }}
                    onPress={() => {
                        setShowLRAlert(false)
                        ConfirmParallelNoFit()
                    }} />
            }

            {
                (ShowAlert && ShowAlertTitle !== "") &&
                <Alertpopup
                    Title={ShowAlertTitle}
                    ShowOk={true}
                    Close={() => {
                        setShowAlertTitle("")
                        setShowAlert(false)
                    }}
                    onPress={() => {
                        setShowAlertTitle("")
                        setShowAlert(false)
                    }} />
            }

        </View >

    )
}

export default connect()(CaptureImageAlert);
