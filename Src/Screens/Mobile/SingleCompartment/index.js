import {
    ImageBackground, BackHandler, Text, TouchableOpacity, RefreshControl, ScrollView, NativeModules,
    View, Platform, SafeAreaView, StatusBar, Dimensions, Image, PermissionsAndroid,
, useWindowDimensions} from 'react-native'
import React, { useEffect, useState, useRef, useCallback } from 'react'
import { useNavigation } from '@react-navigation/native';
import images from '../../../Utility/Images';
import FontSize from '../../../Utility/FontSize';
import * as colors from '../../../Utility/Colors'

import NetInfo from "@react-native-community/netinfo";

import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import * as Action from '../../../Utility/Redux/actions';
import * as Auth from '../../../Utility/Apis/auth';

import SQLite from 'react-native-sqlite-2';
let db = SQLite.openDatabase({ name: 'EreadbackDatabase.db' });

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

import { connect, useDispatch, useSelector } from 'react-redux';

import moment from 'moment';
import A350900 from './Components/A350-900';
import Alertpopup from '../../Component/Alertpopup';
import OldValuePopup from '../../Component/OldValuePopup';
import LocationLockAlert from '../../Component/LocationLockAlert';
import CaptureImageAlert from '../../Component/CaptureImageAlert';
import ImagePopup from '../../Component/ImagePopup';
import ZoomImagePopup from '../../Component/ZoomImagePopup';
import Loader from '../../Component/Loader';
import Topdeck from './Components/Topdeck';
import Scanner from '../../Component/Scanner';
import NotificationPopup from '../../Component/NotificationPopup';

import TextRecognition from '@react-native-ml-kit/text-recognition';

const { UIManager } = NativeModules;

UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);

import { DeviceEventEmitter } from 'react-native';
import Settings from '../../Component/Settings';
import SettingsPopup from '../../Component/SettingsPopup';
import BRS_InformationPopup from '../../Component/BRS_InformationPopup';
import ImageSelection from '../../Component/ImageSelection';
import DeviceInfo from 'react-native-device-info';

import BRSBagTagListPopup from '../../Component/BRSBagTagListPopup';
import { Rolls } from '../../../Utility/Rollids';
import { Decryptions, Encryptions } from '../../../Utility/Encryption';
import { validateULD } from '../../../Utility/parseULDString';

import ImageResizer from '@bam.tech/react-native-image-resizer';
import { deleteTempFile } from '../../../Utility/DeleteFile';
import OcrDetection from '../../Component/OcrDetection';
import OcrMultiDetect from '../../Component/OcrMultiDetect';
import Const from '../../../Utility/Const';
import RejectImageRemarks from '../../Component/RejectImageRemarks';

const { ZSDKScannerModule, LockUnlockModule } = NativeModules;

const Index = React.memo((props) => {
    const state = useSelector(state => state);
    const dispatch = useDispatch();
    const navigation = useNavigation();

    const { FlightSelectedcpt } = props.route?.params || { FlightSelectedcpt: 0 };

    const {width: screenWidth} = useWindowDimensions();
    const {height: screenHeight} = useWindowDimensions();

    const [ShowLoader, setShowLoader] = useState(false);

    const [RefreshOnChange, setRefreshOnChange] = useState(0);

    const [Selected, setSelected] = useState("");
    const [Selected_OBJ, setSelected_OBJ] = useState({});

    const BrsNumbers = useRef("");

    const [BRSBagTagList, setBRSBagTagList] = useState("");
    const [ShowBRSBagTagListPopup, setShowBRSBagTagListPopup] = useState(false);

    const [ShowClosehold, setShowClosehold] = useState("");

    const OccurenceMode = useRef("F");
    const IsConfirmation = useRef(false);
    const CloseOperaionItem = useRef({});

    const [ShowIsPermissionToUnloadPopup, setShowIsPermissionToUnloadPopup] = useState("");

    const [ShowMultipledetection, setShowMultipledetection] = useState([]);

    const [ShowAlert, setShowAlert] = useState(false);
    const [ShowAlertPopup, setShowAlertPopup] = useState(false);
    const [ShowAlertTitle, setShowAlertTitle] = useState("");

    const [ShowOldValuePopup, setShowOldValuePopup] = useState(false);
    const [OldValueData, setOldValueData] = useState({});

    const [ShowImagePopup, setShowImagePopup] = useState(false);
    const [ShowZoomImagePopup, setShowZoomImagePopup] = useState(false);
    const [SelectionZoomImages, setSelectionZoomImages] = useState("");

    const [ShowConfirmationAlertPopup, setShowConfirmationAlertPopup] = useState(false);
    const [ConfirmationAlertData, setConfirmationAlertData] = useState({});

    const [IsLocked, setIsLocked] = useState(false);

    const [ShowLocationLockpopup, setShowLocationLockpopup] = useState(false);

    const [cameraPermission, setCameraPermission] = useState(false);

    const [ShowCaptureImagepopup, setShowCaptureImagepopup] = useState(false);
    const [ImageURI, setImageURI] = useState("");

    const [ShowApiAlert, setShowApiAlert] = useState(false);
    const [ApiAlertTitle, setApiAlertTitle] = useState("");

    const [ShowRemarksPopup, setShowRemarksPopup] = useState(false);
    const [ShowRemarksTitle, setShowRemarksTitle] = useState("");
    const [TagsList, setTagsList] = useState([]);

    const [refreshingapi, setRefreshingapi] = useState(false);

    const [ShowAlertPopup2, setShowAlertPopup2] = useState(false);

    const [ShowScannerPopup, setShowScannerPopup] = useState(false);
    const [showsettings, setShowSettings] = useState(false);
    const [selectedpallet, setSelectedPallet] = useState("");
    const [selectedsetting, setSelectedSetting] = useState("");
    const [ShowSettingspopup, setShowSettingspopup] = useState(false);
    const [detailsdata, setDetailsData] = useState([]);

    const [BRSContainerRemarks, setBRSContainerRemarks] = useState("");
    const [ShowBRS_InformationPopup, setShowBRS_InformationPopup] = useState(false);

    const Selected_values = useRef({});

    const Images_changes = useRef(false);

    const [showimageselection, setShowImageSelection] = useState(false);

    const [SelectedOCRLocation, setSelectedOCRLocation] = useState("");

    const [BrockenLock, setBrockenLock] = useState(false);
    const MultipleImageArray = useRef([]);
    const [RefreCaptureImagePopup, setRefreCaptureImagePopup] = useState(1);

    const [WrongSequenceSelection, setWrongSequenceSelection] = useState(false);
    const [WrongSequenceMessage, setWrongSequenceMessage] = useState("");

    const SelectedCPTIndex = useRef(FlightSelectedcpt);

    const ShowOCRIcon = useRef(null);

    const OCRSelection = useRef(null);

    const DirectLoading = useRef(false);

    const LatestFlightDetail = useRef(state?.FlightDetail);

    const [ShowImageCaptureAIAlert, setShowImageCaptureAIAlert] = useState(false);

    const [ImagesURI, setImagesURI] = useState([]); // Store multiple images

    const [isConfirmDisabled, setIsConfirmDisabled] = useState(true);

    const [ShowRejectImageRemarks, setShowRejectImageRemarks] = useState([]);

    const [ShowOcrDetection, setShowOcrDetection] = useState(""); // Store multiple images

    useEffect(() => {
        LatestFlightDetail.current = state?.FlightDetail;
    }, [state]);

    useEffect(() => {
        let barcodeSubscription;

        ZSDKScannerModule.zsdkScannerEnabled("Hello");

        const handleFocus = () => {
            // Attach the listener when the screen is focused
            if (state.FlightDetail.AircraftModel != "Narrow Body") {
                barcodeSubscription = DeviceEventEmitter.addListener("barcodeScanned", (barcode) => {
                    if (state.Location_details.back == undefined && !state.Location_details.back) {
                        Scanner_Select_Location(barcode);
                    }
                })
            }
        };

        const handleBlur = () => {
            // Remove the listener when the screen is blurred
            if (barcodeSubscription) {
                barcodeSubscription.remove(); // Remove the specific listener
            }
        };

        // Add navigation listeners for focus and blur
        const unsubscribeFocus = navigation.addListener('focus', handleFocus);
        const unsubscribeBlur = navigation.addListener('blur', handleBlur);

        const unsubscribe = NetInfo.addEventListener(state => {
            props.dispatch(Action.NetworkConnection(state.isConnected));
        });
        BackHandler.addEventListener('hardwareBackPress', handleBackButton);
        return () => {
            ZSDKScannerModule.zsdkScannerDisable("Hello");
            unsubscribe();
            BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
            unsubscribeFocus();
            unsubscribeBlur();
            if (barcodeSubscription) {
                barcodeSubscription.remove(); // Remove the specific listener
            }
        }
    }, [navigation]);

    const Scanner_Select_Location = (barcode) => {

        ZSDKScannerModule.zsdkScannerStop("Hello");

        const numbers = barcode.replace(/\D/g, '');

        if (numbers.length < 1 && numbers.length > 5) {
            setShowScannerPopup(false);
            setShowAlertTitle(`Invalid barcode please try again`);
            setShowAlert(true);
        }
        else {

            setShowScannerPopup(false);

            let showInvalid = true;

            if (state.FlightDetail.AircraftModel == "Freighter" && state.Deck == "TOP") {
                for (const compartment of LatestFlightDetail.current?.TopDeckInfo?.Compartments) {
                    const location = compartment.Locations.find(loc => validateULD(loc.Remarks, barcode));

                    if (location != undefined) {
                        SelectedCPTIndex.current = (compartment.CompartmentNo - 1);
                        ShowOCRIcon.current = true;
                        OCRSelection.current = 'ULD';
                        Sequence_Validate(location);
                        showInvalid = false;
                        break;
                    }
                }
            }
            else {

                for (const compartment of LatestFlightDetail.current?.LowerDeckInfo.Compartments) {
                    const location = compartment.Locations.find(loc => validateULD(loc.Remarks, barcode));

                    if (location != undefined) {
                        SelectedCPTIndex.current = (compartment.CompartmentNo - 1);
                        ShowOCRIcon.current = true;
                        OCRSelection.current = 'ULD';
                        Sequence_Validate(location);
                        showInvalid = false;
                        break;
                    }
                }
            }

            if (showInvalid) {
                setShowScannerPopup(false);
                setShowAlertTitle(`Please check barcode and retry!`);
                setShowAlert(true);
            }

        }

    }

    const handleBackButton = () => {
        return true;
    }

    useEffect(() => {
        setRefreshOnChange(new Date().getTime())
        setShowLoader(false)
        return () => {

        }
    }, [state.Refresh_all_screen]);

    const merge_Compartments_Loadsequence = (LoadSequence, type, LocationNo) => {

        if (state.Deck == "TOP") {

            const TopDeckLocations = [...LatestFlightDetail.current?.TopDeckInfo.Compartments[0].Locations, ...[]];

            TopDeckLocations.sort((a, b) => a.LoadSequence - b.LoadSequence);

            return filter_Loadsequence(TopDeckLocations, LoadSequence, type, LocationNo);

        }
        else if (SelectedCPTIndex.current < 4) {

            const compartment1Locations = LatestFlightDetail.current?.LowerDeckInfo.Compartments[SelectedCPTIndex.current < 2 ? 0 : 2].Locations;
            const compartment2Locations = LatestFlightDetail.current?.LowerDeckInfo.Compartments[SelectedCPTIndex.current < 2 ? 1 : 3].Locations;

            const mergedLocations = [...compartment1Locations, ...compartment2Locations];

            mergedLocations.sort((a, b) => a.LoadSequence - b.LoadSequence);

            return filter_Loadsequence(mergedLocations, LoadSequence, type, LocationNo);

        }
        else {
            const compartment5Locations = [...LatestFlightDetail.current?.LowerDeckInfo.Compartments[4].Locations, ...[]];

            compartment5Locations.sort((a, b) => a.LoadSequence - b.LoadSequence);

            return filter_Loadsequence(compartment5Locations, LoadSequence, type, LocationNo);
        }

    }

    const filter_Loadsequence = (mergedLocations, LoadSequence, type, LocationNo) => {

        let back = false;

        if (state.Deck == "TOP" && type == "Loading") {

            return mergedLocations.filter((item) => (item.Remarks.length > 1 ? check_true(item.IsLoaded) : check_true(item.NoFitConfirm)) && (item.LocationImage == '0' || item.LocationImage != item.ApprovedImages));

        }

        let arraySequence = mergedLocations.filter((item) => item.LoadSequence < LoadSequence);


        if (type == "Loading") {
            arraySequence = mergedLocations.filter((item) => (item.LoadSequence < LoadSequence || item.LoadSequence > LoadSequence) && (item.Remarks.length > 1 ? (check_true(item.IsLoaded)) : check_true(item.NoFitConfirm)));
        }

        if (arraySequence.length > 0) {

            let lastObject = arraySequence[arraySequence.length - 1];

            if (type == "Sequence" && (lastObject.Remarks.length == 1 ? check_false(lastObject.NoFitConfirm) : check_false(lastObject.IsLoaded))) {
                back = true;

            }
            else if (type == "Loading" && (lastObject.Remarks.length > 1 ? (check_true(lastObject.IsLoaded)) : check_true(lastObject.NoFitConfirm)) && (lastObject.LocationImage == '0' || lastObject.LocationImage != lastObject.ApprovedImages)) {
                back = [lastObject];

            }
            else if (type == "Loading" && (lastObject.LocationImage != '0' || lastObject.LocationImage == lastObject.ApprovedImages)) {

                let ForwardCheck = mergedLocations.filter((item) => item.LoadSequence > LoadSequence && (item.Remarks.length > 1 ? (check_true(item.IsLoaded)) : check_true(item.NoFitConfirm)) && (item.LocationImage == '0' || item.LocationImage != item.ApprovedImages));

                if (ForwardCheck.length > 0) {
                    back = [ForwardCheck[ForwardCheck.length - 1]];
                }
                else {
                    back = [];
                }

            }

        }

        return back;
    }

    const Sequence_Validate = (value) => {

        if ((value.Remarks.toUpperCase() == "N" || value.Remarks.toUpperCase() == "X") && check_false(value.NoFitConfirm)) {
            return;
        }

        if (Selected != value.LocationNo && merge_Compartments_Loadsequence(value.LoadSequence, "Sequence", value.LocationNo) && (value.Remarks.length == 1 ? check_false(value.NoFitConfirm) : check_false(value.IsLoaded))) {

            Selected_values.current = value;

            setWrongSequenceMessage("This is not as per sequential loading, still you want to continue loading ?")
            setWrongSequenceSelection(true)
            return;
        }

        Select(value);

    }

    const Loading_Validations = (value) => {
        let LastLoaingArray = merge_Compartments_Loadsequence(value.LoadSequence, "Loading", value.LocationNo)

        let back = false;

        if (LastLoaingArray.length > 1) {
            let lastObj = LastLoaingArray.reverse()[LastLoaingArray.length - 1];

            if ((lastObj.Remarks.length > 1 && lastObj.IsLoaded) || (lastObj.Remarks.length == 1 && lastObj.NoFitConfirm)) {
                setShowAlertTitle(`Last loading activity on ${lastObj.LocationNo} is pending`);
                setShowAlert(true);
                back = true;
            }
        }

        return back;
    }

    const Select = (value) => {

        if (LatestFlightDetail.current.Signature.length > 10) {
            return;
        }

        if (Selected == value.LocationNo && ShowOCRIcon.current == null) {
            setSelected("");
            setSelected_OBJ({});
            DirectLoading.current = false;
            Selected_values.current = {};
            setSelectedOCRLocation("");
        }
        else {
            if (value.IsManualLoading && LatestFlightDetail.current.AircraftModel == "Narrow Body" && (value.Remarks.toLowerCase() != "x" || value.Remarks.toLowerCase() != "n")) {
                console.log("No");
            }
            else if (((check_true(value.IsLoaded) || check_true(value.NoFitConfirm)) && (LatestFlightDetail.current.AircraftModel == "Narrow Body" || parseInt(value.CompartmentNo) == 5) && LatestFlightDetail.current.IsCpt5Iamge) || (parseInt(value.CompartmentNo) != 5 && value.Remarks.length > 3 && check_true(value.IsLoaded) && String(value.LocationImage) == "0")) {

                setSelected_OBJ(value);
                Selected_values.current = value;
                setSelected(value.LocationNo);
                setIsLocked(false);
                setImagesURI([]);
                MultipleImageArray.current = [];
                setShowCaptureImagepopup(true);
            }
            else if (value.IsManualLoading && parseInt(value.CompartmentNo) == 5) {
                console.log("CPT 5");
            }
            else if ((check_true(value.IsLoaded) || check_true(value.NoFitConfirm)) && parseInt(value.CompartmentNo) !== 5 && value.LocationImage != "0") {
                setIsLocked(true);
                Selected_values.current = value;
                ClickOn_CameraIcon(value)
            }
            else if (value.Remarks.length > 3) {
                setSelected_OBJ(value);
                Selected_values.current = value;
                setSelected(value.LocationNo);
                setIsLocked(false);

                if ((check_false(state.FlightDetail.IsAssistantScanMandatory) && !ShowOCRIcon.current && !Loading_Validations(value)) || (Rolls[state.RoleName] == "Master" && !ShowOCRIcon.current && !Loading_Validations(value))) {
                    setShowAlertPopup2(true);
                }

            }
            else if ((value.Remarks.toUpperCase() === "N" || value.Remarks.toUpperCase() === "NO FIT") && check_true(value.NoFitConfirm)) {
                setSelected_OBJ(value);
                Selected_values.current = value;
                setConfirmationAlertData(value);
                setImagesURI([]);
                MultipleImageArray.current = [];
                setShowCaptureImagepopup(true);
                setIsLocked(false);
            }

        }

    }

    const ShowInfoAlert = (value) => {
        setOldValueData(value)
        setShowOldValuePopup(true);
    }

    const ClickOn_CameraIcon = (value) => {

        Get_Images(value);

    }

    const Get_Images = async (value) => {

        try {
            setShowLoader(true)

            let Id = await Encryptions(state.FlightId);
            let LNo = await Encryptions(value.LocationNo);
            let CNo = await Encryptions(state.Deck == "TOP" ? 0 : value.CompartmentNo);

            let request = {
                "BagtagNo": "",
                "LocationNo": LNo,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "M",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ECompartmentNo": CNo
            };

            let responseJson = await props.dispatch(Auth.Get_LocationImages(request, props, setShowLoader));

            if (responseJson.IsSuccess) {
                setShowLoader(false);
                Selected_values.current = value;

                setSelected(value.LocationNo);
                setSelected_OBJ(value);
                setIsLocked(true);
                MultipleImageArray.current = responseJson.Images;
                dispatch(Action.StoreRejectionsList(responseJson.Rejections));
                setShowCaptureImagepopup(true);
            }
            else {
                setShowLoader(false);
                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }

        } catch (error) {
            setShowLoader(false);
        }

    }

    const ShowConfirmationAlert = (flag, value) => {

        Selected_values.current = value;

        if (merge_Compartments_Loadsequence(value.LoadSequence, "Sequence", value.LocationNo) && (value.Remarks.length == 1 ? check_false(value.NoFitConfirm) : check_false(value.IsLoaded))) {

            setWrongSequenceMessage("This is not as per sequential loading, still you want to continue loading ?")
            setWrongSequenceSelection(true)
            return;
        }

        if (Loading_Validations(value)) {
            return;
        }

        setConfirmationAlertData(value);
        setShowConfirmationAlertPopup(true);
    }

    const check_false = (Value) => {
        return String(Value).toLowerCase() === "false";
    }

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    // Camera access
    const requestCameraPermission = async (val) => {
        try {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.CAMERA,
                {
                    title: "App Camera Permission",
                    message: "App needs access to your camera ",
                    buttonNeutral: "Ask Me Later",
                    buttonNegative: "Cancel",
                    buttonPositive: "OK"
                }
            );
            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                setCameraPermission(true);
                if (val == "OCR_Camera") {
                    OCR_Camera();
                }
                else if (val == "OCR_Camera_locations") {
                    OCR_Camera_locations();
                }
                else if (val == "From_Camera") {
                    From_Camera();
                }
                else {
                    Open_Camera();
                }
            } else {
                setCameraPermission(false);
            }
        } catch (err) {
        }
    };

    const Open_Camera = () => {

        const options = {
            mediaType: 'photo',
            includeBase64: true,
            saveToPhotos: false,
            quality: 1,
            maxWidth: 2600,
            maxHeight: 2600
        };
        launchCamera(options, response => {
            if (response.error || response.errorCode) {
                return;
            }

            if (!response.didCancel && !response.customButton) {
                setShowLoader(true);
                const uri = response.assets?.[0]?.uri;
                convertToWebP(response, uri);

            }
        });
    }

    const convertToWebP = async (response, sourceUri) => {
        try {
            const result = await ImageResizer.createResizedImage(
                sourceUri,
                1280, // width
                720,  // height
                'WEBP',
                99,   // quality
                0     // rotation
            );

            deleteTempFile(sourceUri);

            setImageURI({
                uri: result.uri,
                fileName: result.name,
                type: 'image/webp',
            });

            if (state.FlightDetail.IsAIEnableOn == "Device" && state.FlightDetail.AircraftModel != "Narrow Body") {

                checkLock(response.assets[0], result);
            }
            else {
                setImagesURI((prev) => [
                    ...prev,
                    {
                        uri: result.uri,
                        fileName: result.name,
                        type: 'image/webp',
                    }
                ])

                MultipleImageArray.current.push({ "ImageContent": result.name, "ImageStatus": Rolls[state.RoleName] == "Assistant" ? 1 : 3, "ImageID": 0, "LockStatus": 1, "StatusImage": Rolls[state.RoleName] == "Assistant" ? "Pending" : "Approved", "StatusLock": "Unlock" })
                setRefreCaptureImagePopup(new Date().getTime())
                setIsConfirmDisabled(false)
                Images_changes.current = true;
                setShowLoader(false);
            }

        } catch (error) {
            console.error('WebP conversion failed');
        }
    };

    const checkLock = (value, results) => {
        LockUnlockModule.DetectLock(
            value.base64,
            (result) => {
                setShowLoader(false);
                const detectedObjects = JSON.parse(result);

                // Filter objects with className "locked"
                const lockedObjects = detectedObjects.filter(obj => obj.className === "locked");

                // Filter objects with className "unlocked"
                const unlockedObjects = detectedObjects.filter(obj => obj.className !== "locked");

                if (lockedObjects.length == 0 && unlockedObjects.length > 0) {
                    setApiAlertTitle("All locks are unlocked.");
                    setShowApiAlert(true);
                }
                else {
                    setImagesURI((prev) => [
                        ...prev,
                        {
                            uri: results.uri,
                            fileName: results.name,
                            type: 'image/webp',
                        }
                    ])
                    MultipleImageArray.current.push({ "ImageContent": results.name, "ImageStatus": Rolls[state.RoleName] == "Assistant" ? 1 : 3, "ImageID": 0, "LockStatus": 3, "StatusImage": Rolls[state.RoleName] == "Assistant" ? "Pending" : "Approved", "StatusLock": "Lock" })
                    setRefreCaptureImagePopup(new Date().getTime())
                    setIsConfirmDisabled(false)
                    Images_changes.current = true;
                }

            },
            (error) => {

                setShowLoader(false);
                setShowImageCaptureAIAlert(true);
            }
        );
    }

    const SplitRemarks = (value) => {

        let data = value;

        let split = [];

        if (state.FlightDetail.AircraftModel == "Wide Body") {

            if (data.includes("\n")) {
                split = data.split("\n");
                split = split[0] + " " + split[1];
            }
            else {
                split = data.replace(/\s+/g, ' ').trim();
                split = split.slice(0, 13);
            }

        }
        else {
            split = data.split("\r\n");

            split = split.map((item) => item.trim()).join("\r\n");
        }

        return split;

    }

    const RemoveExtra = (Remarks) => {

        let data = Remarks;

        let index = Remarks.indexOf("REPORT:");

        if (index != -1) {
            data = Remarks.slice(0, index)
        }

        let split = [];

        if (data.includes("\r\n")) {
            split = data.split("\r\n");
            split = split.map((item) => item.trim()).join(" ");
            split = split.slice(0, 14);
        }
        else if (data.includes("\n")) {
            split = data.split("\n");
            split = split.map((item) => item.trim()).join(" ");
            split = split.slice(0, 14);
        }
        else {
            split = data.replace(/\s+/g, ' ').trim();
            split = split.slice(0, 14);
        }

        return split;

    }

    const Api_call_Load_Unload = async (IsLoaded, Selected, PermissionToUnload) => {

        try {
            setShowLoader(true)

            let Id = await Encryptions(state.FlightId);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);
            let LR = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(Selected);
            let CNo = await Encryptions(state.Deck == "TOP" ? 0 : Selected_OBJ.CompartmentNo);


            let request = {
                "BrsTextInput": Selected_OBJ.Remarks,
                "TrolleySource": "LIR",
                "IsPermissionToUnload": PermissionToUnload != undefined ? PermissionToUnload : false,
                "BrsTagApi": check_true(state.FlightDetail.BrsValidation),
                "Remarks": Selected_OBJ.Remarks,
                "IsLoaded": IsLoaded,
                "FlightNo": FN,
                "FlightDate": FD,
                "LocationNo": LNo,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "M",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ELirVersion": LR,
                "ECompartmentNo": CNo
            };

            let responseJson = await props.dispatch(Auth.Load_Unload(request, props, setShowLoader));

            if (responseJson.IsSuccess) {
                BrsNumbers.current = '';
                ShowOCRIcon.current = null;

                OCRSelection.current = null;

                if (parseInt(Selected_OBJ.CompartmentNo) != 5 && state.FlightDetail.AircraftModel != "Narrow Body" && IsLoaded) {
                    setImagesURI([]);
                    MultipleImageArray.current = [];
                    setShowCaptureImagepopup(true);
                }
                else {
                    setSelected("");
                    setSelected_OBJ({});
                    DirectLoading.current = false;
                    Selected_values.current = {};
                }

                if (!IsLoaded) {
                    OffloadSingleBaggages();
                }

                props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));

            }
            else {
                setShowLoader(false);

                if (responseJson.ResponseMessage.includes("offload these Bagtags")) {
                    setShowIsPermissionToUnloadPopup(responseJson.ResponseMessage);
                }
                else {
                    setShowAlertTitle(responseJson.ResponseMessage)
                    setShowAlert(true)
                }
            }

        } catch (error) {
            setShowLoader(false);
        }
    }

    const OffloadSingleBaggages = () => {
        let Delete_query = `DELETE FROM BagTag WHERE FlightId = '${state.FlightId}'`;
        db.transaction(function (tx) {
            tx.executeSql(
                Delete_query,
                [],
                (tx, results) => {
                    if (results.rowsAffected > 0) {
                        console.log('Delete from BagTag.');
                    }
                    else {
                        console.log('Delete from BagTag Failed');
                    }
                },
                (error) => {
                    console.log('Delete from BagTag error');
                }
            );

        });
    }

    const Api_call_LockImage_UnlockImage = async (image, Selected) => {

        setShowLoader(true);

        const statusCount = image.reduce((count, image) => {
            if (image.ImageStatus === 1) {
                count.PendingImages += 1;
            } else if (image.ImageStatus === 2) {
                count.RejectedImages += 1;
            } else if (image.ImageStatus === 3) {
                count.ApprovedImages += 1;
            }
            return count;
        }, { PendingImages: 0, RejectedImages: 0, ApprovedImages: 0 });

        let IsLock = false;

        if (state.FlightDetail.AircraftModel != "Narrow Body" && Selected_OBJ.CompartmentNo != 5 && image.length != 0 && statusCount.ApprovedImages == image.length && Rolls[state.RoleName] == "Master") {
            IsLock = true;
        }

        let Id = await Encryptions(state.FlightId);
        let FN = await Encryptions(state.FlightDetail.FlightNo);
        let FD = await Encryptions(state.FlightDetail.FlightDate);
        let LR = await Encryptions(state.FlightDetail.LirVersion);
        let LNo = await Encryptions(Selected);
        let CNo = await Encryptions(state.Deck == "TOP" ? 0 : Selected_OBJ.CompartmentNo);

        const formData = new FormData();

        formData.append("BagtagNo", "");
        formData.append("IsBroken", "false");
        formData.append("IsAIEnableOn", state.FlightDetail.IsAIEnableOn);
        formData.append("IsLocked", IsLock);
        formData.append("LocationImageJson", JSON.stringify(image));
        formData.append("FlightNo", FN);
        formData.append("FlightDate", FD);
        formData.append("EFlightID", Id);
        formData.append("ECompartmentNo", CNo);
        formData.append("ELirVersion", LR);
        formData.append("LocationNo", LNo);
        formData.append("DeviceToken", await AsyncStorage.getItem("DeviceToken"));
        formData.append("UserName", await AsyncStorage.getItem("UserId"));
        formData.append("SerialNo", await AsyncStorage.getItem("SerialNo"));
        formData.append("App", "M");
        formData.append("AppVersion", Const.Appversion);

        ImagesURI.forEach((img) => {
            formData.append('images', {
                uri: img.uri,
                name: img.fileName,
                type: img.type,
            });
        });

        let responseJson = await props.dispatch(Auth.LockImage_UnlockImage(formData, props, setShowLoader));

        if (responseJson?.IsSuccess) {
            Images_changes.current = false;
            MultipleImageArray.current = [];
            setBrockenLock(false)

            ImagesURI.forEach((img) => {
                deleteTempFile(img.uri);
            });

            setImagesURI([]);
            setSelected_OBJ({});

            props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));

        }
        else {
            setShowLoader(false);
            setApiAlertTitle(responseJson?.ResponseMessage);
            setShowApiAlert(true);
        }
        setConfirmationAlertData({});
        setIsLocked(false)
        setSelected("");
        setImageURI("");

    }

    const Api_call_ConfirmParallelNoFit = async (image, Selected) => {

        try {
            setShowLoader(true);

            const statusCount = image.reduce((count, image) => {
                if (image.ImageStatus === 1) {
                    count.PendingImages += 1;
                } else if (image.ImageStatus === 2) {
                    count.RejectedImages += 1;
                } else if (image.ImageStatus === 3) {
                    count.ApprovedImages += 1;
                }
                return count;
            }, { PendingImages: 0, RejectedImages: 0, ApprovedImages: 0 });

            let IsLock = false;

            if (state.FlightDetail.AircraftModel != "Narrow Body" && Selected_OBJ.CompartmentNo != 5 && image.length != 0 && statusCount.ApprovedImages == image.length && Rolls[state.RoleName] == "Master") {
                IsLock = true;
            }

            let locationNo = "";

            if (Selected.endsWith("L")) {
                locationNo = Selected.replace("L", "R");
            }
            else if (Selected.endsWith("R")) {
                locationNo = Selected.replace("R", "L");
            }

            // Create a new array with updated ImageContent
            const newArray = image.map(item => ({
                ...item, // copy all existing properties
                ImageContent: locationNo + item.ImageContent // set new ImageContent
            }));

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let FLNo = await Encryptions(Selected);
            let SLNo = await Encryptions(locationNo);
            let CNo = await Encryptions(state.Deck == "TOP" ? 0 : Selected_OBJ.CompartmentNo);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);

            let DeviceToken = await AsyncStorage.getItem("DeviceToken");
            let UserId = await AsyncStorage.getItem("UserId");
            let SerialNo = await AsyncStorage.getItem("SerialNo");

            const formData = new FormData();

            formData.append("FirstLocationNo.BagtagNo", "");
            formData.append("FirstLocationNo.IsBroken", "false");
            formData.append("FirstLocationNo.IsAIEnableOn", state.FlightDetail.IsAIEnableOn);
            formData.append("FirstLocationNo.IsLocked", IsLock);
            formData.append("FirstLocationNo.LocationImageJson", JSON.stringify(image));
            formData.append("FirstLocationNo.FlightNo", FN);
            formData.append("FirstLocationNo.FlightDate", FD);
            formData.append("FirstLocationNo.EFlightID", Id);
            formData.append("FirstLocationNo.ECompartmentNo", CNo);
            formData.append("FirstLocationNo.ELirVersion", LV);
            formData.append("FirstLocationNo.LocationNo", FLNo);
            formData.append("FirstLocationNo.DeviceToken", DeviceToken);
            formData.append("FirstLocationNo.UserName", UserId);
            formData.append("FirstLocationNo.SerialNo", SerialNo);
            formData.append("FirstLocationNo.App", "M");
            formData.append("FirstLocationNo.AppVersion", Const.Appversion);

            ImagesURI.forEach((img) => {
                formData.append('images', {
                    uri: img.uri,
                    name: img.fileName,
                    type: img.type,
                });
            });

            formData.append("SecondLocatioNo.BagtagNo", "");
            formData.append("SecondLocatioNo.IsBroken", "false");
            formData.append("SecondLocatioNo.IsAIEnableOn", state.FlightDetail.IsAIEnableOn);
            formData.append("SecondLocatioNo.IsLocked", IsLock);
            formData.append("SecondLocatioNo.LocationImageJson", JSON.stringify(newArray));
            formData.append("SecondLocatioNo.FlightNo", FN);
            formData.append("SecondLocatioNo.FlightDate", FD);
            formData.append("SecondLocatioNo.EFlightID", Id);
            formData.append("SecondLocatioNo.ECompartmentNo", CNo);
            formData.append("SecondLocatioNo.ELirVersion", LV);
            formData.append("SecondLocatioNo.LocationNo", SLNo);
            formData.append("SecondLocatioNo.DeviceToken", DeviceToken);
            formData.append("SecondLocatioNo.UserName", UserId);
            formData.append("SecondLocatioNo.SerialNo", SerialNo);
            formData.append("SecondLocatioNo.App", "M");
            formData.append("SecondLocatioNo.AppVersion", Const.Appversion);


            let responseJson = await props.dispatch(Auth.SaveParallelNoFit(formData, props, setShowLoader));

            if (responseJson?.IsSuccess) {
                Images_changes.current = false;
                MultipleImageArray.current = [];
                setBrockenLock(false)

                ImagesURI.forEach((img) => {
                    deleteTempFile(img.uri);
                });

                setImagesURI([]);
                setSelected_OBJ({});

                setConfirmationAlertData({});
                setIsLocked(false)
                setSelected("");
                setImageURI("");

                Selected_values.current = {};

                props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));

            }
            else {
                setShowLoader(false);
                setApiAlertTitle(responseJson?.ResponseMessage);
                setShowApiAlert(true);
            }

        } catch (error) {
            setShowLoader(false);
        }

    }

    const Api_call_NoFitComfirm = async (NoFitConfirm, image, Selected) => {

        setShowLoader(true)

        let Id = await Encryptions(state.FlightId);
        let FN = await Encryptions(state.FlightDetail.FlightNo);
        let FD = await Encryptions(state.FlightDetail.FlightDate);
        let LR = await Encryptions(state.FlightDetail.LirVersion);
        let LNo = await Encryptions(Selected);
        let CNo = await Encryptions(state.Deck == "TOP" ? 0 : state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);

        let request = {
            "BagtagNo": "",
            "NoFitConfirm": NoFitConfirm,
            "LocationImage": image,
            "FlightNo": FN,
            "FlightDate": FD,
            "LocationNo": LNo,
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "M",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LR,
            "ECompartmentNo": CNo
        };

        let responseJson = await props.dispatch(Auth.NoFitComfirm_Image(request, props, setShowLoader));

        if (responseJson.IsSuccess) {
            if (NoFitConfirm) {
                setSelected_OBJ(ConfirmationAlertData)
                Selected_values.current = ConfirmationAlertData;
                setImagesURI([]);
                MultipleImageArray.current = [];
                setShowCaptureImagepopup(true);
                setIsLocked(false);
            }

            props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));

            setSelected("");
            setImageURI("");

        }
        else {
            setShowLoader(false);
            setApiAlertTitle(responseJson.ResponseMessage);
            setShowApiAlert(true);
        }

        setIsLocked(false)

    }

    const Check_ZEBRA_Scanner = () => {
        if (Platform.OS == "ios") {
            setShowScannerPopup(true);
        }
        else if (Platform.OS == "android") {
            ZSDKScannerModule.zsdkScannerCheckZebra((error, res) => {

                if (!res) {
                    setShowScannerPopup(true);
                }

            });

        }

    }

    const onUpdateClick = async () => {

        let Id = await Encryptions(state.FlightId);
        let FN = await Encryptions(state.FlightDetail.FlightNo);
        let FD = await Encryptions(state.FlightDetail.FlightDate);
        let LR = await Encryptions(state.FlightDetail.LirVersion);

        let request = {
            "Action": "Commit",
            "FlightNo": FN,
            "FlightDate": FD,
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "M",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LR
        };

        setShowLoader(true)
        props.dispatch(Auth.ControllerOperationSubmit(request, props, setShowLoader, onSuccess, setShowAlert, setShowAlertTitle));
    }

    const onSuccess = () => {
        props.dispatch(Action.SetEdit_LIR(false))
        AsyncStorage.removeItem("Edit_LIR")
        props.dispatch(Action.SetSubmitFlag(true))
        props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
    }

    const RollbackChanges = async () => {

        setShowLoader(true);

        let Id = await Encryptions(state.FlightId);
        let FN = await Encryptions(state.FlightDetail.FlightNo);
        let FD = await Encryptions(state.FlightDetail.FlightDate);
        let LR = await Encryptions(state.FlightDetail.LirVersion);

        let request = {
            "Action": "RollBack",
            "FlightNo": FN,
            "FlightDate": FD,
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "M",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LR
        };

        props.dispatch(Auth.ControllerOperationSubmit(request, props, setShowLoader, onSuccess, setShowAlert, setShowAlertTitle));
    }

    const goBack = () => {

        if (state.Edit_LIR) {
            setShowRemarksTitle("You Have Unsubmitted Changes, Please Update or Rollback Your Changes First");
            setShowRemarksPopup(true);
        }
        else {
            props.navigation.navigate("Mobile_FlightView")
        }
    }


    const Get_BRS_info = async (BrsNumber) => {

        setShowLoader(true);

        let FN = await Encryptions(state.FlightDetail.FlightNo);
        let FD = await Encryptions(moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("YYYY-MM-DD").toString());

        let request = {
            "FlightNo": FN,
            "FlightDate": FD,
            "ContainerNo": BrsNumber,
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "M",
            "AppVersion": Const.Appversion,
        };

        let responseJson = await props.dispatch(Auth.Get_BRSContainerInfo(request, props, setShowLoader));

        setShowLoader(false);
        if (responseJson.IsSuccess) {
            setShowAlertPopup2(false);
            setBRSContainerRemarks(responseJson.ContainerRemarks)
            setShowBRS_InformationPopup(true);
        }
        else {
            setShowAlertTitle(responseJson.ResponseMessage)
            setShowAlert(true)
        }

    }

    const Api_call_BRS_Load = async () => {

        let Selected = Selected_OBJ.LocationNo;
        let IsLoaded = true;

        setShowLoader(true);

        let Id = await Encryptions(state.FlightId);
        let FN = await Encryptions(state.FlightDetail.FlightNo);
        let FD = await Encryptions(moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("YYYY-MM-DD").toString());
        let LR = await Encryptions(state.FlightDetail.LirVersion);
        let LNo = await Encryptions(Selected);
        let CNo = await Encryptions(state.Deck == "TOP" ? 0 : state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);

        let request = {
            "BrsTextInput": BrsNumbers.current,
            "TrolleySource": "BRS",
            "BrsTagApi": true,
            "Remarks": BRSContainerRemarks,
            "IsLoaded": IsLoaded,
            "FlightNo": FN,
            "FlightDate": FD,
            "LocationNo": LNo,
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "M",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LR,
            "ECompartmentNo": CNo
        };

        let responseJson = await props.dispatch(Auth.BRS_LoadConfirm(request, props, setShowLoader));

        if (responseJson.IsSuccess) {
            BrsNumbers.current = '';
            setShowAlertPopup2(false);
            setShowBRS_InformationPopup(false);

            if (parseInt(state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo) != 5 && IsLoaded) {
                setImagesURI([]);
                MultipleImageArray.current = [];
                setShowCaptureImagepopup(true);
            }
            else {
                setSelected("");
                setSelected_OBJ({});
                DirectLoading.current = false;
                setBRSContainerRemarks("");
            }
            props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));

        }
        else {
            setShowLoader(false);
            setShowAlertTitle(responseJson.ResponseMessage)
            setShowAlert(true)
        }
    }

    const Delete_SelectedImage = (array) => {

        let filter = array.filter(item => !item.selected);

        MultipleImageArray.current = filter;

        // Extract ImageContent values from filtered list
        let validImageNames = filter.map(item => item.ImageContent);

        // Keep only images whose fileName exists in validImageNames
        let imagesarray = ImagesURI.filter(img =>
            validImageNames.includes(img.fileName)
        );

        setImagesURI(imagesarray);

        setRefreCaptureImagePopup(new Date().getTime())
        setIsConfirmDisabled(false)
        Images_changes.current = true;
    }

    const RejectImage = async (array, remark) => {

        try {
            setShowLoader(true);

            let Filter = array.filter(item => item.selected);

            let ImageStatus = [];

            Filter.map((item) => {
                ImageStatus.push({
                    "ImageID": item.ImageID,
                    "Status": 2,
                    "LockStatus": item.LockStatus,
                    "Remarks": remark != undefined ? remark : "",
                    "StatusImage": "Rejected"
                })
            });

            let Id = await Encryptions(state.FlightId);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);
            let LR = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(Selected);
            let CNo = await Encryptions(state.Deck == "TOP" ? 0 : state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);

            let request = {
                "ImageStatus": ImageStatus,
                "FlightNo": FN,
                "FlightDate": FD,
                "LocationNo": LNo,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "M",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ELirVersion": LR,
                "ECompartmentNo": CNo
            }

            let responseJson = await props.dispatch(Auth.LocationImageStatus(request, props, setShowLoader));

            if (responseJson.IsSuccess) {
                setShowLoader(false);
                array.map((item) => {
                    if (item.selected) {
                        item.selected = false;
                        item.ImageStatus = 2;
                        item.RejectedRemarks = remark != undefined ? remark : "";
                    }
                });
                setShowRejectImageRemarks([]);
                MultipleImageArray.current = array;
                setRefreCaptureImagePopup(new Date().getTime())
                setIsConfirmDisabled(false)
                Images_changes.current = true;
                setIsConfirmDisabled(false)
            }
            else {
                setShowLoader(false);
                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }

        } catch (error) {

        }
    }

    const ApproveImage = async (array) => {

        try {
            setShowLoader(true);

            let Filter = array.filter(item => item.selected);

            let ImageStatus = [];

            Filter.map((item) => {
                ImageStatus.push({
                    "ImageID": item.ImageID,
                    "Status": 3,
                    "LockStatus": item.LockStatus,
                    "Remarks": "",
                    "StatusImage": "Approved"
                })
            });

            let Id = await Encryptions(state.FlightId);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);
            let LR = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(Selected);
            let CNo = await Encryptions(state.Deck == "TOP" ? 0 : state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);

            let request = {
                "ImageStatus": ImageStatus,
                "FlightNo": FN,
                "FlightDate": FD,
                "LocationNo": LNo,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "M",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ELirVersion": LR,
                "ECompartmentNo": CNo
            }

            let responseJson = await props.dispatch(Auth.LocationImageStatus(request, props, setShowLoader));

            if (responseJson.IsSuccess) {
                setShowLoader(false);
                array.map((item) => {
                    if (item.selected) {
                        item.selected = false;
                        item.ImageStatus = 3;
                        item.RejectedRemarks = "";
                    }
                });
                MultipleImageArray.current = array;
                setRefreCaptureImagePopup(new Date().getTime())
                setIsConfirmDisabled(false)
                Images_changes.current = true;
                setIsConfirmDisabled(false)
            }
            else {
                setShowLoader(false);
                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }

        } catch (error) {

        }

    }

    const SelectedIndex = (val) => {
        setShowImageSelection(false);
        if (val == 0) {
            From_Gallery();
        }
        else if (val == 1) {
            if (Platform.OS == "ios") {
                setTimeout(() => {
                    From_Camera();
                }, 1500);
            }
            else {
                setShowImageSelection(false);
                if (cameraPermission) {
                    From_Camera();
                }
                else {
                    requestCameraPermission("From_Camera");
                }
            }
        }
    }

    const From_Camera = () => {

        let options = {
            mediaType: 'photo',
            includeBase64: true,
            storageOptions: {
                skipBackup: true,
                path: 'images',
            },
            maxWidth: 400,
            maxHeight: 400
        };
        launchCamera(options, response => {
            if (response.error || response.errorCode) {
                return;
            }

            if (!response.didCancel && !response.customButton) {
                AI_ApiCall_LockChecking(response.assets[0].base64);
            }
        });
    }

    const From_Gallery = () => {

        let options = {
            mediaType: 'photo',
            includeBase64: true,
            storageOptions: {
                skipBackup: true,
                path: 'images',
            },
            maxWidth: 400,
            maxHeight: 400
        };
        launchImageLibrary(options, response => {
            if (response.error || response.errorCode) {
                return;
            }

            if (!response.didCancel && !response.customButton) {

                AI_ApiCall_LockChecking(response.assets[0].base64);

            }
        });
    }

    const AI_ApiCall_LockChecking = async (image) => {

        try {

            let request = {
                "base64_image": image
            }

            setShowLoader(true)
            let responseJson = await props.dispatch(Auth.AI_ApiCall_Lock(request, setShowLoader));
            setShowLoader(false);

            if (responseJson.Result == "locked") {
                MultipleImageArray.current.push({ "ImageContent": image, "ImageStatus": Rolls[state.RoleName] == "Assistant" ? 1 : 3, "ImageID": 0, "LockStatus": 3, "StatusImage": Rolls[state.RoleName] == "Assistant" ? "Pending" : "Approved", "StatusLock": "Lock" })
                setRefreCaptureImagePopup(new Date().getTime())
            }
            else {
                setShowLoader(false);
                setShowAlertTitle(responseJson.Result)
                setShowAlert(true)
            }

        } catch (error) {
            setShowLoader(false);
        }

    }

    const OCR_Camera = () => {
        let options = {
            mediaType: 'photo',
            includeBase64: false,
            storageOptions: {
                skipBackup: true,
                path: 'images',
            }
        };
        launchCamera(options, response => {
            if (response.error || response.errorCode) {
                return;
            }

            if (!response.didCancel && !response.customButton) {
                RecognitionText(response.assets[0].uri)
            }
        });
    }

    const RecognitionText = async (imageURL) => {

        const result = await TextRecognition.recognize(imageURL);

        if (result.text.length > 3) {
            setShowAlertTitle("Location not identified capture again");
            setShowAlert(true);
        }
        else {
            OCR_Data(result.text, Selected_OBJ)
        }

    }

    const OCR_Data = (barcode, Selected_OBJ) => {

        if (Selected_OBJ.Remarks == undefined) {
            setShowAlertTitle(`Please select location for loading`);
            setShowAlert(true);
        }
        else if (removeSecondZero(Selected_OBJ.LocationNo) != removeSecondZero(barcode.toUpperCase())) {
            setShowAlertTitle(`You are trying to load wrong location, please check location and retry again`);
            setShowAlert(true);
        }
        else if (removeSecondZero(Selected_OBJ.LocationNo) == removeSecondZero(barcode.toUpperCase()) && !Loading_Validations(Selected_OBJ)) {

            if (check_true(state.FlightDetail.BrsValidation)) {
                setShowAlertPopup2(true);
            }
            else {
                Api_call_Load_Unload(true, Selected_OBJ.LocationNo);
            }

        }

    }

    const OCR_RemarkLoad = (barcode, Selected_OBJ) => {

        if (Selected_OBJ.Remarks == undefined) {
            setShowAlertTitle(`Please select location for loading`);
            setShowAlert(true);
        }
        else {
            let showInvalid = true;

            if (state.FlightDetail.AircraftModel == "Freighter" && state.Deck == "TOP") {
                for (const compartment of LatestFlightDetail.current?.TopDeckInfo?.Compartments) {
                    let location = compartment.Locations.find(loc => {

                        return validateULD(loc.Remarks, barcode.toUpperCase()) && loc.LocationNo == Selected_OBJ.LocationNo
                    });

                    if (location != undefined) {
                        SelectedCPTIndex.current = (compartment.CompartmentNo);
                        ShowOCRIcon.current = true;
                        if (!Loading_Validations(Selected_OBJ)) {
                            if (check_true(state.FlightDetail.BrsValidation)) {
                                setShowAlertPopup2(true);
                            }
                            else {
                                Api_call_Load_Unload(true, Selected_OBJ.LocationNo);
                            }
                        }
                        showInvalid = false;
                        break;

                    }
                }
            }
            else {

                for (const compartment of LatestFlightDetail.current?.LowerDeckInfo.Compartments) {
                    let location = compartment.Locations.find(loc => {

                        return validateULD(loc.Remarks, barcode.toUpperCase()) && loc.LocationNo == Selected_OBJ.LocationNo
                    });

                    if (location != undefined) {
                        SelectedCPTIndex.current = (compartment.CompartmentNo - 1);
                        ShowOCRIcon.current = true;
                        if (!Loading_Validations(Selected_OBJ)) {
                            if (check_true(state.FlightDetail.BrsValidation)) {
                                setShowAlertPopup2(true);
                            }
                            else {
                                Api_call_Load_Unload(true, Selected_OBJ.LocationNo);
                            }
                        }
                        showInvalid = false;
                        break;

                    }
                }
            }
            if (showInvalid) {
                setShowAlertTitle(`You are trying to load wrong location, please check location and retry again`);
                setShowAlert(true);
            }

        }

    }

    const OCR_Camera_locations = () => {
        let options = {
            mediaType: 'photo',
            includeBase64: false,
            storageOptions: {
                skipBackup: true,
                path: 'images',
            },
            quality: 1,
            maxWidth: 1000,
            maxHeight: 1000
        };
        launchCamera(options, response => {

            if (response.error || response.errorCode) {
                return;
            }

            if (!response.didCancel && !response.customButton) {

                setShowLoader(true);
                webp_ocr(response.assets[0].uri)

            }
        });

    }

    async function webp_ocr(sourceUri) {
        try {

            const result = await ImageResizer.createResizedImage(
                sourceUri,
                1280, // width
                720,  // height
                'WEBP',
                99,   // quality
                0     // rotation
            );

            deleteTempFile(sourceUri);

            const formData = new FormData();
            formData.append('image', { uri: result.uri, name: result.name, type: 'image/webp' });

            let response = await props.dispatch(Auth.OCR_Detection_api(formData, props, setShowLoader));

            const mergearray = [...new Set([...response.ULD_no, ...response.compartment])];

            setShowLoader(false);
            deleteTempFile(result.uri);

            if (mergearray.length == 0) {
                setShowAlertTitle("Position/ULD details could not be identified. Please rescan!");
                setShowAlert(true);
                return;
            }
            else if (mergearray.length == 1) {
                RecognitionText_location(mergearray[0]);
            }
            else if (Selected_OBJ?.LocationNo != undefined) {

                if (mergearray.includes(removeSecondZero(Selected_OBJ.LocationNo))) {
                    RecognitionText_location(Selected_OBJ.LocationNo);
                }
                else {
                    setShowMultipledetection(mergearray);
                }

            }
            else if (mergearray.length > 1) {
                setShowMultipledetection(mergearray);
            }


        } catch (error) {
            setShowLoader(false);
        }
    }

    function convertULDFormat(input) {
        const cleaned = input.replace(/[^A-Z0-9]/gi, '').toUpperCase();

        // Extract prefix (first 3 letters)
        const prefixMatch = cleaned.match(/^[A-Z]{3}/);
        if (!prefixMatch) return "Invalid";
        const prefix = prefixMatch[0];

        // Remove prefix from string
        const rest = cleaned.slice(3);

        // Extract airline (2 letters)
        const airlineMatch = rest.match(/[A-Z0-9]{2}/);
        if (!airlineMatch) return "Invalid";
        const airline = airlineMatch[0];

        // Extract number (1–5 digits)
        const numberMatch = rest.match(/\d{1,5}/);
        if (!numberMatch) return "Invalid";
        const number = numberMatch[0];

        return `${prefix}${airline}${number}`;
    }

    function isLocation(text) {
        // Clean and standardize the input
        const clean = text.trim().toUpperCase();

        // Location like: 11, 11L, 11R, 11P
        return clean.length === 2 || clean.length === 3 || clean.length === 4;
    }

    function isULD(text) {

        return convertULDFormat(text) !== "Invalid";

    }

    const removeSecondZero = (str) => {
        if (str.length > 1 && str.charAt(1) === "0") {
            return str.slice(0, 1) + str.slice(2);
        }
        return str;
    };

    const RecognitionText_location = (result) => {

        const finaltext = result.replace(/[^A-Za-z0-9]/g, "").trim().toUpperCase();

        const cleanText = finaltext.trim().toUpperCase();
        const isLoc = isLocation(finaltext);
        const isUld = isULD(finaltext);

        if (!isLoc && !isUld) {
            setShowAlertTitle("Position/ULD details could not be identified. Please rescan!");
            setShowAlert(true);
            return;
        }

        if (isLoc) {
            if ((OCRSelection.current === null) || (OCRSelection.current === 'Location')) {
                handleRepeatLocation(cleanText);
                OCRSelection.current = 'Location';
            }
            else if (OCRSelection.current === 'ULD') {
                handleULDThenLocation(cleanText);
            }

        }

        if (isUld) {
            if ((OCRSelection.current === null) || (OCRSelection.current === 'ULD')) {
                handleRepeatULD(cleanText);
                OCRSelection.current = 'ULD';
            }
            else if (OCRSelection.current === 'Location') {
                handleLocationThenULD(cleanText);
            }

        }

    }

    // Example handler functions
    function handleRepeatLocation(location) {
        // console.log('Repeat Location input:', location);
        // Call the location repeat logic

        OCR_location(location)
    }

    function handleRepeatULD(uld) {
        // console.log('Repeat ULD input:', uld);
        // Call the ULD repeat logic

        const output = convertULDFormat(uld);
        if (output != "Invalid") {
            OCR_remarks(uld);
        }
    }

    function handleLocationThenULD(uld) {
        // console.log('Location → ULD:', uld);
        // Call combined load logic (Location then ULD)

        if (check_true(Selected_OBJ.IsLoaded)) {
            setShowAlertTitle(`ULD is already loaded!`);
            setShowAlert(true);
            return;
        }

        const output = convertULDFormat(uld);
        if (output != "Invalid") {
            OCR_RemarkLoad(uld, Selected_OBJ);
        }
    }

    function handleULDThenLocation(location) {
        // console.log('ULD → Location:', location);
        // Call combined load logic (ULD then Location)

        if (check_true(Selected_OBJ.IsLoaded)) {
            setShowAlertTitle(`Location is already loaded!`);
            setShowAlert(true);
            return;
        }

        OCR_Data(location, Selected_OBJ)
    }

    const OCR_remarks = (remarks) => {

        let showInvalid = true;

        if (state.FlightDetail.AircraftModel == "Freighter" && state.Deck == "TOP") {
            for (const compartment of LatestFlightDetail.current?.TopDeckInfo?.Compartments) {
                let location = compartment.Locations.find(loc => {

                    return validateULD(loc.Remarks, remarks.toUpperCase())
                });

                if (location != undefined) {
                    SelectedCPTIndex.current = (compartment.CompartmentNo);
                    ShowOCRIcon.current = true;
                    Sequence_Validate(location);
                    showInvalid = false;
                    break;

                }
            }
        }
        else {

            for (const compartment of LatestFlightDetail.current?.LowerDeckInfo.Compartments) {
                let location = compartment.Locations.find(loc => {

                    return validateULD(loc.Remarks, remarks.toUpperCase())
                });

                if (location != undefined) {
                    SelectedCPTIndex.current = (compartment.CompartmentNo - 1);
                    ShowOCRIcon.current = true;
                    Sequence_Validate(location);
                    showInvalid = false;
                    break;
                }
            }
        }
        if (showInvalid) {
            setShowAlertTitle(`Position/ULD details could not be identified. Please rescan!`);
            setShowAlert(true);
        }

    }

    const OCR_location = (remarks) => {

        let showInvalid = true;

        if (state.FlightDetail.AircraftModel == "Freighter" && state.Deck == "TOP") {
            for (const compartment of LatestFlightDetail.current?.TopDeckInfo?.Compartments) {
                let location = compartment.Locations.find(loc => {

                    return removeSecondZero(loc.LocationNo) == removeSecondZero(remarks.toUpperCase())
                });

                if (location != undefined) {
                    SelectedCPTIndex.current = (compartment.CompartmentNo - 1);
                    ShowOCRIcon.current = true;
                    Sequence_Validate(location);
                    showInvalid = false;
                    break;

                }
            }
        }
        else {
            for (const compartment of LatestFlightDetail.current?.LowerDeckInfo.Compartments) {
                let location = compartment.Locations.find(loc => {

                    return loc.LocationNo == remarks.toUpperCase()
                });

                if (location != undefined) {
                    SelectedCPTIndex.current = (compartment.CompartmentNo - 1);
                    ShowOCRIcon.current = true;
                    Sequence_Validate(location);
                    showInvalid = false;
                    break;

                }
            }
        }
        if (showInvalid) {
            setShowAlertTitle(`Position/ULD details could not be identified. Please rescan!`);
            setShowAlert(true);
        }

    }

    const Get_BRSBagTagList = async (item) => {
        try {
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);
            let LR = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(item.LocationNo);
            let CNo = await Encryptions(state.Deck == "TOP" ? 0 : item.CompartmentNo);

            let request = {
                "FlightNo": FN,
                "FlightDate": FD,
                "LocationNo": LNo,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "M",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ELirVersion": LR,
                "ECompartmentNo": CNo,
            }

            let responseJson = await props.dispatch(Auth.EreadbackBagtagList(request, props, setShowLoader));

            setShowLoader(false);

            if (responseJson.IsSuccess) {

                setBRSBagTagList(responseJson.BagTags);
                Selected_values.current = item;
                setShowBRSBagTagListPopup(true);

            }
            else {

                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)

            }

        } catch (error) {
            setShowLoader(false);

        }
    }

    const OffloadBagtags = async (list) => {

        const Mode = "directoffload";

        try {
            setShowLoader(true);

            // BagTagList Example
            let bagtagList = [];

            list.map((item) => {
                bagtagList.push(
                    {
                        "BaggageType": item.BaggageType,
                        "BaggaeClass": item.PaxClass,
                        "Destination": item.Dest,
                        "BagtagNo": item.BagTagNo,
                        "Pieces": 1,
                        "Weight": item.Weight,
                        "ReferenceNo": "",
                        "IsLoaded": true
                    }
                )
            })

            let Id = await Encryptions(state.FlightId);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("YYYY-MM-DD").toString());
            let LR = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(Selected_values.current.LocationNo);
            let CNo = await Encryptions(state.Deck == "TOP" ? 0 : Selected_values.current.CompartmentNo);

            let request = {
                "IsExecute": false,
                "BagTagList": bagtagList,
                "Mode": Mode,
                "FlightNo": FN,
                "FlightDate": FD,
                "LocationNo": LNo,
                "AircraftModel": state.FlightDetail.AircraftModel,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "M",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ELirVersion": LR,
                "ECompartmentNo": CNo
            }

            let responseJson = await props.dispatch(Auth.BagTag_Load_Unload(request, props, setShowLoader));

            setShowLoader(false);

            if (responseJson.IsSuccess) {
                setShowBRSBagTagListPopup(false);
                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
                props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
            }
            else {
                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }

        } catch (error) {
            setShowLoader(false);

        }

    }

    const Operation_Close = async (item) => {

        try {
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);
            let LR = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(item.LocationNo);
            let CNo = await Encryptions(state.Deck == "TOP" ? 0 : state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);

            let request = {
                "OccurenceMode": OccurenceMode.current,
                "IsConfirmation": IsConfirmation.current,
                "FlightNo": FN,
                "FlightDate": FD,
                "LocationNo": LNo,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "M",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ELirVersion": LR,
                "ECompartmentNo": CNo
            };

            let responseJson = await props.dispatch(Auth.OperationClose(request, props, setShowLoader));

            if (responseJson.IsSuccess) {
                setShowClosehold("");
                IsConfirmation.current = false;
                OccurenceMode.current = "F";

                setSelected("");
                setSelected_OBJ({});
                DirectLoading.current = false;
                props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
            }
            else {

                setShowLoader(false);

                if (responseJson.ResponseMessage.toLowerCase().includes("want to delete")) {
                    CloseOperaionItem.current = item;
                    setShowClosehold(responseJson.ResponseMessage);
                }
                else {
                    setShowAlertTitle(responseJson.ResponseMessage);
                    setShowAlert(true);
                }
            }

        } catch (error) {
            setShowLoader(false);
        }
        finally {
            setShowLoader(false);
        }

    }

    const Override_api = async (item) => {

        try {
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LNo = await Encryptions(item.LocationNo);
            let CNo = await Encryptions(state.Deck == "TOP" ? 0 : item.CompartmentNo);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);
            let LV = await Encryptions(state.FlightDetail.LirVersion);

            const request = {
                "UserName": await AsyncStorage.getItem("UserId"),
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "M",
                "AppVersion": Const.Appversion,
                "FlightNo": FN,
                "FlightDate": FD,
                "LocationNo": LNo,
                "EFlightID": Id,
                "ECompartmentNo": CNo,
                "ELirVersion": LV
            }

            let responseJson = await props.dispatch(Auth.OverrideAcceptance(request, props, setShowLoader));

            if (responseJson.IsSuccess) {
                setOldValueData({})
                setShowOldValuePopup(false);

                props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
            }
            else {
                setShowLoader(false);

                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }


        } catch (error) {
            setShowLoader(false);
        }
        finally {
            setShowLoader(false);
        }
    }

    const Get_Images_refresh = async (setRefreshing, value) => {

        try {
            setRefreshing(true);

            let Id = await Encryptions(state.FlightId);
            let LNo = await Encryptions(value.LocationNo);
            let CNo = await Encryptions(state.Deck == "TOP" ? 0 : value.CompartmentNo);

            let request = {
                "BagtagNo": "",
                "LocationNo": LNo,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "T",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ECompartmentNo": CNo
            };

            let responseJson = await props.dispatch(Auth.Get_LocationImages(request, props, setRefreshing));

            if (responseJson.IsSuccess) {

                setRefreshing(false);

                MultipleImageArray.current = responseJson.Images;

                dispatch(Action.StoreRejectionsList(responseJson.Rejections));

                setRefreCaptureImagePopup(new Date().getTime());

                setShowCaptureImagepopup(true);

            }
            else {
                setRefreshing(false);
            }
        } catch (error) {
            setRefreshing(false);
        }

    }

    const onRefreshapi = useCallback(() => {
        setRefreshingapi(true);
        props.dispatch(Action.SetRefreshInterval(new Date().getTime()));

        // Simulate API or data reload
        setTimeout(() => {
            setRefreshingapi(false);
        }, 3000);
    }, []);

    return (
        <View style={{ flex: 1, backgroundColor: colors.white }} >

            <View style={{ height: Platform.OS == 'android' ? 0 : STATUSBAR_HEIGHT, }}>
                <SafeAreaView >
                    <StatusBar hidden={false} barStyle='dark-content' backgroundColor={colors.white} animated={true} />
                </SafeAreaView>
            </View>

            {/* <Image source={images.login_bg} style={{ resizeMode: 'stretch', height: screenHeight, width: screenWidth * 2.5, justifyContent: 'center', alignItems: 'center', alignSelf: 'center', zIndex: -1, position: 'absolute' }} /> */}

            <View style={{ width: screenWidth, paddingTop: 3, paddingLeft: 5, paddingRight: 5, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: colors.grayopacity7 }}>

                <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                    <TouchableOpacity activeOpacity={1} style={{ height: 45, width: 45, justifyContent: 'center', alignItems: 'center' }} onPress={() => { goBack() }}>

                        <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, marginRight: 5 }} />

                    </TouchableOpacity>

                    <Text style={{ fontSize: FontSize.Size18, marginLeft: 0, marginBottom: 2, fontWeight: '700', color: colors.primary, }}>Flight View</Text>

                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                    {state.FlightDetail.AircraftModel != "Narrow Body" && state.FlightDetail.Signature.length < 5 &&
                        <TouchableOpacity activeOpacity={1} onPress={() => { requestCameraPermission("OCR_Camera_locations") }}
                            style={{ paddingHorizontal: 14, paddingVertical: 6, justifyContent: 'center', alignItems: 'center' }}>

                            <MaterialCommunityIcons name='magnify-scan' size={FontSize.Size25} color={colors.primary} />

                        </TouchableOpacity>
                    }


                    {state.FlightDetail.AircraftModel == "Narrow Body" ? null : state.FlightDetail.Signature.length < 5 &&
                        <TouchableOpacity activeOpacity={1} onPress={() => { Check_ZEBRA_Scanner() }} style={{}}>
                            <Image source={images.Mobile_Scan} style={{ height: 26, width: 26, tintColor: colors.primary, marginHorizontal: 14, marginVertical: 6 }} />
                        </TouchableOpacity>
                    }

                </View>

            </View>

            <ScrollView showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshingapi}
                        onRefresh={onRefreshapi}
                        colors={[colors.DotActive]} // optional: Android spinner color
                        tintColor={colors.DotActive}  // optional: iOS spinner color
                        title="Refreshing..." // optional
                    />
                }
            >

                <View resizeMode='contain' style={{ marginTop: 10, height: DeviceInfo.isTablet() ? 110 : 85, width: screenWidth - 30, alignSelf: 'center', borderTopLeftRadius: 25, borderTopRightRadius: 25, borderTopWidth: 1.5, borderRightWidth: 1.5, borderLeftWidth: 1.5, borderColor: colors.grayopacity7 }}>

                    <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', marginTop: DeviceInfo.isTablet() ? 5 : 2, color: colors.primary, alignSelf: 'center' }}>{state.FlightDetail.RegNo}</Text>

                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: DeviceInfo.isTablet() ? 9 : -5, alignSelf: 'center', width: screenWidth - 50, justifyContent: 'center' }}>

                        <Text style={{ fontSize: FontSize.Size18, fontWeight: '700', color: colors.primary, marginTop: DeviceInfo.isTablet() ? 44 : 30, marginRight: 10 }}>{state.FlightDetail.Origin}</Text>

                        <View style={{ width: DeviceInfo.isTablet() ? screenWidth / 1.5 : screenWidth - 150, alignItems: 'center' }}>

                            <Image source={images.PlanIcon} style={{ tintColor: colors.grayopacity7, width: DeviceInfo.isTablet() ? screenWidth / 1.6 : screenWidth - 150, resizeMode: DeviceInfo.isTablet() ? 'stretch' : 'contain', marginTop: -8 }} />

                            <View style={{ width: DeviceInfo.isTablet() ? screenWidth / 1.5 : screenWidth - 150, marginTop: -40 }}>

                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '600', marginTop: 2, color: colors.primary, alignSelf: 'center' }}>{state.FlightDetail.FlightNo}</Text>

                                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', marginTop: 2, color: colors.primary, alignSelf: 'center' }}>{moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("DD MMM, YYYY").toString()}</Text>

                            </View>

                        </View>

                        <Text style={{ fontSize: FontSize.Size18, fontWeight: '700', color: colors.primary, marginTop: DeviceInfo.isTablet() ? 44 : 30, marginLeft: 10 }}>{state.FlightSelected.Origin}</Text>

                    </View>

                </View>

                <ImageBackground source={images.Topbg} tintColor={colors.grayopacity7} resizeMode='stretch' style={{ height: DeviceInfo.isTablet() ? 30 : 26, marginVertical: -1, width: screenWidth - 30, alignSelf: 'center', justifyContent: 'center' }}>

                    <View style={{ borderTopWidth: 1.5, width: "87%", alignSelf: 'center', borderStyle: 'dashed', borderColor: colors.grayopacity7 }} />

                </ImageBackground>

                <View resizeMode='contain' style={{ height: DeviceInfo.isTablet() ? 60 : 55, width: screenWidth - 30, alignSelf: 'center', borderBottomLeftRadius: 25, borderBottomRightRadius: 25, borderBottomWidth: 1.5, borderRightWidth: 1.5, borderLeftWidth: 1.5, borderColor: colors.grayopacity7, marginBottom: 10, }}>

                    <View style={{ flexDirection: 'row', alignSelf: 'center', marginTop: DeviceInfo.isTablet() ? 10 : 3, width: screenWidth - 66, justifyContent: 'space-between' }}>

                        <Text style={{ fontSize: FontSize.Size12, fontWeight: '600', color: colors.primary, alignSelf: 'center' }}>{state.FlightDetail.AircraftType}</Text>

                        {
                            check_true(state.FlightDetail.BrsValidation) &&
                            <Text style={{ fontSize: FontSize.Size12, fontWeight: '600', color: colors.primary, }}>{`${state.BRS_TotalScanned}/${state.BRS_TotalCheckedIn}`}</Text>
                        }

                        <Text style={{ fontSize: FontSize.Size12, fontWeight: '600', color: colors.primary, alignSelf: 'center' }}>ED {state.FlightDetail.LirVersion}</Text>

                    </View>

                    <View style={{ flexDirection: 'row', alignSelf: 'center', marginTop: 5, width: screenWidth - 66, justifyContent: 'space-between' }}>

                        <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.primary, alignSelf: 'center' }}>{Decryptions(state.FlightDetail.PreparedBy)}</Text>

                        <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', color: colors.primary, alignSelf: 'center' }}>{state.Deck} DECK</Text>

                    </View>

                </View>

                {
                    state.Deck == "LOWER" ?
                        <A350900
                            Navigation={props.navigation}
                            SelectedCPTIndex={SelectedCPTIndex}
                            RefreshOnChange={RefreshOnChange}
                            SelectedOCRLocation={SelectedOCRLocation}

                            ShowOCRIcon={ShowOCRIcon}
                            DirectLoading={DirectLoading}
                            Select={Sequence_Validate}
                            Selected={Selected}
                            setSelected_OBJ={setSelected_OBJ}
                            setShowAlertPopup={setShowAlertPopup}
                            setShowAlertPopup2={setShowAlertPopup2}
                            ShowInfoAlert={ShowInfoAlert}
                            ClickOn_CameraIcon={ClickOn_CameraIcon}
                            ShowConfirmationAlert={ShowConfirmationAlert}
                            setShowScannerPopup={setShowScannerPopup}
                            ShowRemarks={(item) => {
                                setTagsList(item.SpecialTags);
                                setShowRemarksTitle(item.Remarks);
                                setShowRemarksPopup(true)
                            }}
                            Check_ZEBRA_Scanner={() => { requestCameraPermission("OCR_Camera") }}
                            setSelectedPallet={setSelectedPallet}
                            setShowSettings={setShowSettings}
                            onUpdateClick={onUpdateClick}
                            RollbackChanges={RollbackChanges}
                            Get_BRSBagTagList={Get_BRSBagTagList}

                            Operation_Close={Operation_Close}
                        />
                        :
                        <Topdeck
                            SelectedCPTIndex={SelectedCPTIndex}
                            RefreshOnChange={RefreshOnChange}
                            SelectedOCRLocation={SelectedOCRLocation}

                            ShowOCRIcon={ShowOCRIcon}
                            DirectLoading={DirectLoading}
                            Select={Sequence_Validate}
                            Selected={Selected}
                            setSelected_OBJ={setSelected_OBJ}
                            setShowAlertPopup={setShowAlertPopup}
                            setShowAlertPopup2={setShowAlertPopup2}
                            ShowInfoAlert={ShowInfoAlert}
                            ClickOn_CameraIcon={ClickOn_CameraIcon}
                            ShowConfirmationAlert={ShowConfirmationAlert}
                            setShowScannerPopup={setShowScannerPopup}
                            ShowRemarks={(item) => {
                                setTagsList(item.SpecialTags);
                                setShowRemarksTitle(item.Remarks);
                                setShowRemarksPopup(true)
                            }}
                            Check_ZEBRA_Scanner={() => { requestCameraPermission("OCR_Camera") }}
                            setSelectedPallet={setSelectedPallet}
                            setShowSettings={setShowSettings}
                            onUpdateClick={onUpdateClick}
                            RollbackChanges={RollbackChanges}
                            Get_BRSBagTagList={Get_BRSBagTagList}

                            Operation_Close={Operation_Close}

                        />
                }

            </ScrollView>

            {ShowScannerPopup &&
                <Scanner
                    Selected_OBJ={Selected_OBJ}
                    Close={() => { setShowScannerPopup(false) }}
                    onSuccess={(e) => {
                        Scanner_Select_Location(e.data);
                    }}
                />}

            {showsettings &&
                <Settings
                    setdata={setDetailsData}
                    Selected_OBJ={Selected_OBJ}
                    close={() => { setShowSettings(false) }}
                    selectedpallet={selectedpallet}
                    selectedindex={(val) => {
                        setSelectedSetting(val);
                        setShowSettings(false);
                        setShowSettingspopup(true)
                    }} />
            }

            {
                (ShowSettingspopup && selectedsetting != 5) &&
                <SettingsPopup
                    Title={IsLocked ? `Unlock Location` : `Lock Location`}
                    Message={IsLocked ? `Click confirm to unlock location` : `Click confirm to lock location`}
                    Close={() => {
                        setShowSettingspopup(false)
                        setShowApiAlert(true)
                    }}
                    Selected_OBJ={Selected_OBJ}
                    data={detailsdata}
                    selectedindex={selectedsetting}
                    selectedpallet={selectedpallet}
                    onPress={() => { }}
                    navigation={props.navigation}
                    setShowApiAlert={(item) => setShowApiAlert(item)}
                    setApiAlertTitle={(item) => setApiAlertTitle(item)}
                />

            }

            {ShowRemarksPopup &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    ShowOk={true}
                    Title={`${ShowRemarksTitle}`}
                    TagsList={TagsList}
                    Close={() => { setShowRemarksPopup(false) }}
                    onPress={() => { setShowRemarksPopup(false) }} />}

            {
                ShowOldValuePopup &&
                <OldValuePopup
                    Override={() => { Override_api(OldValueData) }}
                    Title={OldValueData}
                    onPress={() => {
                        setOldValueData({})
                        setShowOldValuePopup(false);
                    }} />
            }

            {
                ShowIsPermissionToUnloadPopup != "" &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    Title={ShowIsPermissionToUnloadPopup}
                    Close={() => {
                        setShowIsPermissionToUnloadPopup("");
                        setSelected_OBJ({});
                        DirectLoading.current = false;
                        Selected_values.current = {};
                    }}
                    onPress={() => {
                        setShowIsPermissionToUnloadPopup("");
                        Api_call_Load_Unload(false, Selected_OBJ.LocationNo, true);
                    }}
                    YesNo={true}
                />
            }

            {
                ShowClosehold != "" &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    Title={ShowClosehold}
                    Close={() => { setShowClosehold("") }}
                    No={() => {
                        IsConfirmation.current = false;
                        OccurenceMode.current = "S";
                        Operation_Close(CloseOperaionItem.current);
                    }}
                    onPress={() => {
                        IsConfirmation.current = true;
                        OccurenceMode.current = "S";
                        Operation_Close(CloseOperaionItem.current);
                    }}
                    NoYes={true}
                />
            }

            {ShowAlertPopup2 &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    Loading={true}
                    Title={`${state.FlightDetail.AircraftModel == "Wide Body" ? SplitRemarks(Selected_OBJ.Remarks) : RemoveExtra(Selected_OBJ.Remarks)} is being loaded.`}
                    Close={() => {
                        setShowAlertPopup2(false);
                        setSelected_OBJ({});
                        Selected_values.current = {};
                        DirectLoading.current = false;
                        setSelected("");
                        ShowOCRIcon.current = null
                    }}
                    onPress={(Number) => {
                        BrsNumbers.current = Selected_OBJ.Remarks;
                        Api_call_Load_Unload(true, Selected_OBJ.LocationNo);
                        setShowAlertPopup2(false);
                    }}
                    ValidateLoad={(BrsNumber) => {
                        if (BrsNumber.trim() == "") {
                            setShowAlertTitle("Please Enter ContainerNo")
                            setShowAlert(true)

                            return;
                        }
                        BrsNumbers.current = BrsNumber;
                        Get_BRS_info(BrsNumber)
                    }}
                />}

            {
                ShowBRSBagTagListPopup &&
                <BRSBagTagListPopup
                    Title={"Baggage List"}
                    BaggageArray={BRSBagTagList}
                    setBRSBagTagList={setBRSBagTagList}
                    Close={() => { setShowBRSBagTagListPopup(false) }}
                    onPress={(type, list) => {
                        setShowBRSBagTagListPopup(false);

                        OffloadBagtags(list);
                    }}
                />
            }

            {
                ShowBRS_InformationPopup &&
                <BRS_InformationPopup
                    Selected_OBJ={Selected_OBJ}
                    BRSContainerRemarks={BRSContainerRemarks}
                    Close={() => { setShowBRS_InformationPopup(false) }}
                    onPress={() => {
                        Api_call_BRS_Load()
                    }}
                    Old={() => {
                        Api_call_Load_Unload(true, Selected_OBJ.LocationNo);
                        setShowBRS_InformationPopup(false)
                    }}
                />
            }

            {ShowAlertPopup &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    Title={`${state.FlightDetail.AircraftModel == "Wide Body" ? SplitRemarks(Selected_OBJ.Remarks) : RemoveExtra(Selected_OBJ.Remarks)} is being offloaded.`}
                    Close={() => {
                        setShowAlertPopup(false);
                        setSelected_OBJ({});
                        DirectLoading.current = false;
                        Selected_values.current = {};
                        setSelected("")
                    }}
                    onPress={() => {
                        Api_call_Load_Unload(false, Selected_OBJ.LocationNo);
                        setShowAlertPopup(false);
                    }} />}

            {ShowLocationLockpopup &&
                <LocationLockAlert
                    Title={IsLocked ? `Unlock Location` : `Lock Location`}
                    Message={IsLocked ? `Click confirm to unlock location` : `Click confirm to lock location`}
                    setBrockenLock={setBrockenLock}
                    ShowAlertTitle={ShowAlertTitle}
                    BrockenLock={BrockenLock}
                    onPressCamera={() => {
                        requestCameraPermission("From_Camera");
                    }}
                    Close={() => {
                        setShowAlertTitle("");
                        setSelected("");
                        setBrockenLock(false)
                        setIsLocked(false);
                        setConfirmationAlertData({});
                        setShowLocationLockpopup(false);
                    }}
                    onPress={() => {
                        setShowAlertTitle("");
                        setShowCaptureImagepopup(true);
                        setShowLocationLockpopup(false);
                    }} />
            }

            {showimageselection &&
                <ImageSelection selectedindex={(val) => { SelectedIndex(val) }} />
            }

            {
                ShowOcrDetection != "" &&
                <OcrDetection
                    URI={ShowOcrDetection}
                    Close={() => {
                        setShowOcrDetection("");
                    }}
                />
            }

            {
                ShowMultipledetection.length != 0 &&
                <OcrMultiDetect
                    ShowMultipledetection={ShowMultipledetection}
                    Close={() => {
                        setShowMultipledetection([]);
                    }}
                    onPress={(value) => {
                        setShowMultipledetection([]);
                        RecognitionText_location(value);
                    }}
                />
            }

            {ShowCaptureImagepopup &&
                <CaptureImageAlert
                    key={RefreCaptureImagePopup}
                    Title={state.FlightDetail?.AircraftModel == "Freighter" ? state.Deck == "LOWER" ? Selected_values.current.LocationNo + ` Location ` + Selected_values.current.CompartmentNo + ` Compartment` : Selected_values.current.LocationNo + ` Location` : Selected_values.current.LocationNo + ` Location & ${state.FlightDetail.AircraftModel == "Wide Body" ? 'Compartment' : 'Hold'} ${Selected_values.current.CompartmentNo}`}
                    LocationNo={Selected_values.current.LocationNo}
                    MultipleImageArray={MultipleImageArray.current}
                    Delete_SelectedImage={Delete_SelectedImage}
                    RejectImage={RejectImage}
                    setShowRejectImageRemarks={setShowRejectImageRemarks}
                    ApproveImage={ApproveImage}
                    ShowZoomImage={(value) => {
                        setSelectionZoomImages(value);
                        setShowZoomImagePopup(true);
                    }}
                    isConfirmDisabled={isConfirmDisabled}
                    Get_Images_refresh={(setRefreshing) => Get_Images_refresh(setRefreshing, Selected_values.current)}
                    Close={() => {
                        if (state.FlightDetail.Signature.length < 10 && Images_changes.current) {
                            setShowAlertTitle("You haven’t confirmed your changes")
                            setShowAlert(true)
                            return;
                        }
                        setIsConfirmDisabled(true)
                        MultipleImageArray.current = [];
                        setImagesURI([]);
                        setImageURI("")
                        setShowCaptureImagepopup(false);
                        setSelected("");
                        setSelected_OBJ({});
                    }}
                    ConfirmParallelNoFit={() => {
                        setIsConfirmDisabled(true)
                        setShowCaptureImagepopup(false);
                        setIsConfirmDisabled(true)

                        if (ConfirmationAlertData.NoFitConfirm != undefined) {
                            Api_call_ConfirmParallelNoFit(MultipleImageArray.current, ConfirmationAlertData.LocationNo)
                            return;
                        }

                        Api_call_ConfirmParallelNoFit(MultipleImageArray.current, Selected_values.current.LocationNo)
                    }}
                    Confirm={() => {
                        setIsConfirmDisabled(true)
                        setShowCaptureImagepopup(false);
                        setIsConfirmDisabled(true)

                        if (ConfirmationAlertData.NoFitConfirm != undefined) {
                            Api_call_LockImage_UnlockImage(MultipleImageArray.current, ConfirmationAlertData.LocationNo)
                            return;
                        }

                        Api_call_LockImage_UnlockImage(MultipleImageArray.current, Selected_OBJ.LocationNo)
                    }}
                    onPress={() => {
                        if (Platform.OS == 'ios') {
                            Open_Camera()
                        }
                        else {
                            if (cameraPermission) {
                                Open_Camera()
                            } else {
                                requestCameraPermission("");
                            }
                        }
                    }} />
            }

            {ShowRejectImageRemarks.length > 0 &&
                <RejectImageRemarks
                    Close={() => {
                        setShowRejectImageRemarks([]);
                    }}
                    setShowAlert={setShowAlert}
                    setShowAlertTitle={setShowAlertTitle}
                    onPress={(remark) => {
                        RejectImage(ShowRejectImageRemarks, remark);
                    }}
                />
            }

            {ShowImagePopup &&
                <ImagePopup
                    Title={`Image`}
                    ImageURI={''}
                    Close={() => {
                        setShowImagePopup(false);
                    }}
                    onPress={(data) => {
                        setSelectionZoomImages(data);
                        setShowZoomImagePopup(true);
                    }} />
            }

            {ShowZoomImagePopup &&
                <ZoomImagePopup
                    ImageURI={SelectionZoomImages}
                    CaptureImage={() => {
                        setShowZoomImagePopup(false);
                        setIsLocked(true);
                        setShowCaptureImagepopup(true);
                    }}
                    Close={() => {
                        setShowZoomImagePopup(false);
                    }}
                />
            }

            {ShowImageCaptureAIAlert &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    ShowYesNo={true}
                    Title={`Lock not detected. Is the position Locked?`}
                    Close={() => { setShowImageCaptureAIAlert(false) }}
                    onPress={() => {
                        setImagesURI((prev) => [
                            ...prev,
                            {
                                uri: ImageURI.uri,
                                fileName: ImageURI.fileName,
                                type: ImageURI.type || 'image/jpeg',
                            }
                        ])
                        MultipleImageArray.current.push({ "ImageContent": ImageURI.fileName, "ImageStatus": Rolls[state.RoleName] == "Assistant" ? 1 : 3, "ImageID": 0, "LockStatus": 1, "StatusImage": Rolls[state.RoleName] == "Assistant" ? "Pending" : "Approved", "StatusLock": "Unlock" })
                        setRefreCaptureImagePopup(new Date().getTime())
                        Images_changes.current = true;
                        setIsConfirmDisabled(false)
                        setShowImageCaptureAIAlert(false)
                    }} />}

            {ShowConfirmationAlertPopup &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    Title={check_false(ConfirmationAlertData.NoFitConfirm) ? `Do you confirm to proceed as no fit position?` : `Do you confirm to change the action from no fit to normal ?`}
                    Close={() => {
                        setShowConfirmationAlertPopup(false);
                        setConfirmationAlertData({})
                    }}
                    onPress={() => {
                        setShowConfirmationAlertPopup(false);

                        if (check_false(ConfirmationAlertData.NoFitConfirm) && state.FlightDetail.AircraftModel == "Narrow Body") {
                            Api_call_NoFitComfirm(true, "", ConfirmationAlertData.LocationNo)
                            return;
                        }

                        if (check_false(ConfirmationAlertData.NoFitConfirm) && state.FlightDetail.AircraftModel != "Narrow Body") {
                            Api_call_NoFitComfirm(true, "", ConfirmationAlertData.LocationNo)
                            return;
                        }
                        Api_call_NoFitComfirm(false, "", ConfirmationAlertData.LocationNo)

                    }} />
            }

            {(ShowApiAlert && ApiAlertTitle !== "") &&
                <Alertpopup
                    Title={ApiAlertTitle}
                    Screen={"MasterSingle"}
                    Close={() => {
                        setApiAlertTitle("");
                        setShowApiAlert(false);
                    }}
                    onPress={() => {
                        setShowApiAlert(false);
                        setApiAlertTitle("")
                    }} />
            }

            {(ShowAlert && ShowAlertTitle !== "") &&
                <Alertpopup
                    ShowOk={true}
                    Title={ShowAlertTitle}
                    Screen={"MasterSingle"}
                    Close={() => {
                        setShowAlertTitle("")
                        setShowAlert(false)
                    }}
                    onPress={() => {

                        if (ShowAlertTitle.includes("Last loading activity")) {
                            setSelected("");
                            setSelected_OBJ({});
                            DirectLoading.current = false;
                            Selected_values.current = {};
                            setSelectedOCRLocation("");
                        }

                        setShowAlertTitle("")
                        setShowAlert(false)
                    }} />
            }

            {(WrongSequenceSelection && WrongSequenceMessage !== "") &&
                <Alertpopup
                    Title={WrongSequenceMessage}
                    ShowYesNo={true}
                    Close={() => {
                        Selected_values.current = {};
                        setConfirmationAlertData({});
                        setWrongSequenceMessage("");
                        setWrongSequenceSelection(false);
                    }}
                    onPress={() => {
                        if (Selected_values.current.Remarks.length == 1 && check_false(Selected_values.current.NoFitConfirm)) {
                            setShowConfirmationAlertPopup(true);
                            setConfirmationAlertData(Selected_values.current);
                        }
                        else {
                            Select(Selected_values.current);
                        }
                        setWrongSequenceMessage("")
                        setWrongSequenceSelection(false)
                    }} />
            }

            {state.Show_Notification && <NotificationPopup />}

            {ShowLoader && <Loader visible={ShowLoader} />}

        </View>
    )
})

export default connect()(Index);
