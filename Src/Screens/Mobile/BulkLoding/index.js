import {
    ImageBackground, BackHandler, Text, TouchableOpacity, ScrollView, NativeModules,
    View, Platform, SafeAreaView, StatusBar, Dimensions, Image, FlatList, PermissionsAndroid,
, useWindowDimensions} from 'react-native'
import { useEffect, useState, useRef } from 'react'
import images from '../../../Utility/Images';
import FontSize from '../../../Utility/FontSize';
import * as colors from '../../../Utility/Colors'

import NetInfo from "@react-native-community/netinfo";

import AsyncStorage from '@react-native-async-storage/async-storage';

import Ionicons from 'react-native-vector-icons/Ionicons';
import Octicons from 'react-native-vector-icons/Octicons';

import * as Action from '../../../Utility/Redux/actions';
import * as Auth from '../../../Utility/Apis/auth';

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { launchCamera } from 'react-native-image-picker';

import { connect, useSelector } from 'react-redux';

import moment from 'moment';
import Alertpopup from '../../Component/Alertpopup';
import OldValuePopup from '../../Component/OldValuePopup';
import LocationLockAlert from '../../Component/LocationLockAlert';
import CaptureImageAlert from '../../Component/CaptureImageAlert';
import ImagePopup from '../../Component/ImagePopup';
import ZoomImagePopup from '../../Component/ZoomImagePopup';
import Loader from '../../Component/Loader';
import Scanner from '../../Component/Scanner';
import NotificationPopup from '../../Component/NotificationPopup';
import ImageResizer from '@bam.tech/react-native-image-resizer';

const { UIManager } = NativeModules;

UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);

import { DeviceEventEmitter } from 'react-native';
import OffloadBaggagePopup from '../../Component/OffloadBaggagePopup';
import ManualLoadingPopup from '../../Component/ManualLoadingPopup';
import DeviceInfo from 'react-native-device-info';
import { Decryptions, Encryptions } from '../../../Utility/Encryption';
import { deleteTempFile } from '../../../Utility/DeleteFile';
import Const from '../../../Utility/Const';

const { ZSDKScannerModule } = NativeModules;

const Index = (props) => {
    const state = useSelector(state => state);

    const [ShowLoader, setShowLoader] = useState(false);

    const [RefreshOnChange, setRefreshOnChange] = useState(0);

    const [Selected_OBJ, setSelected_OBJ] = useState({});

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

    const MultipleImageArray = useRef([]);
    const [RefreCaptureImagePopup, setRefreCaptureImagePopup] = useState(1);
    const [CaptureImageBagTagNo, setCaptureImageBagTagNo] = useState("");
    const [ShowCaptureImagepopup, setShowCaptureImagepopup] = useState(false);

    const [ShowApiAlert, setShowApiAlert] = useState(false);
    const [ApiAlertTitle, setApiAlertTitle] = useState("");

    const [ShowRemarksPopup, setShowRemarksPopup] = useState(false);

    const [ShowAlertPopup2, setShowAlertPopup2] = useState(false);

    const [ShowScannerPopup, setShowScannerPopup] = useState(false);

    const [BaggageList, setBaggageList] = useState([]);

    const [OffloadData, setOffloadData] = useState([]);

    const [TotalpcsCount, setTotalpcsCount] = useState(0);

    const [ShowEdit, setShowEdit] = useState(false);

    const [ShowManualLoading, setShowManualLoading] = useState(false);
    const [ShowOffloadingPoup, setShowOffloadingPoup] = useState(false);

    const [ForceFullyLoad, setForceFullyLoad] = useState(false);
    const [ShowBRSLoadPopup, setShowBRSLoadPopup] = useState(false);
    const [BRSSelectedBaggageData, setBRSSelectedBaggageData] = useState({});
    const [IsExecuteRequest, setIsExecuteRequest] = useState({});
    const [BRSBagTagArray, setBRSBagTagList] = useState([]);

    const BRSBagTagList = useRef([]);

    const ScannedBarode = useRef('');

    const [TrollyNameList, setTrollyNameList] = useState([]);
    const [collapsed, setCollapsed] = useState("");
    const [SelectedBaggageType, setSelectedBaggageType] = useState("");
    const [OnPress_Offload, setOnPress_Offload] = useState("");

    const SelectedBagType = useRef("");

    const { LocationNo, Remarks, CompartmentNo } = state.Location_details;

    const {width: screenWidth} = useWindowDimensions();
    const {height: screenHeight} = useWindowDimensions();

    const [ImagesURI, setImagesURI] = useState([]); // Store multiple images

    const [isConfirmDisabled, setIsConfirmDisabled] = useState(true);

    useEffect(() => {

        try {

            if (check_true(state.FlightDetail.BrsValidation)) {
                let extra = ["Cargo", "Mail", "Others"]

                let TrollyName = [
                    ...state.FlightDetail.TrollyName,
                    ...extra
                ]
                setTrollyNameList(TrollyName)
            }
            else {
                let extra = ["Baggage", "Cargo", "Mail", "Others"]

                let TrollyName = [
                    ...state.FlightDetail.TrollyName,
                    ...extra
                ]
                setTrollyNameList(TrollyName)
            }

        } catch (error) {

        }

        return () => { }
    }, [RefreshOnChange]);

    useEffect(() => {

        try {

            if (check_true(state.FlightDetail.BrsValidation)) {
                Get_BRS_BagTagList();
            }

            let filter = [];

            if (state.FlightDetail.LowerDeckInfo.BagTagList.length != 0) {
                filter = state.FlightDetail.LowerDeckInfo.BagTagList.filter((item) => item.LocationNo == LocationNo);
            }

            if (filter == undefined) {
                filter = [];
            }

            setBaggageList(filter);

        } catch (error) {

        }

        return () => {

        }
    }, [RefreshOnChange]);

    const Get_BRS_BagTagList = async () => {

        try {

            let Id = await Encryptions(state.FlightId);
            let Fnumber = await Encryptions(state.FlightDetail.FlightNo);
            let Fdate = await Encryptions(moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("YYYY-MM-DD").toString());

            let request = {
                "FlightNo": Fnumber,
                "FlightDate": Fdate,
                "StorageBin": null,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "M",
                "AppVersion": Const.Appversion,
                "EFlightID": Id
            }

            let responseJson = await props.dispatch(Auth.BRSBagTagList(request, props, setShowLoader));

            setShowLoader(false);

            if (responseJson.IsSuccess) {

                setBRSBagTagList(responseJson.BagTags);
                BRSBagTagList.current = responseJson.BagTags;

            }
            else {

                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)

            }

        } catch (error) {
            setShowLoader(false);
        }

    }

    useEffect(() => {
        TotalPCS(Remarks);
        ZSDKScannerModule.zsdkScannerEnabled("Hello");

        const listerner = DeviceEventEmitter.addListener("barcodeScanned", (barcode) => {

            if (SelectedBagType.current == "Cargo" || SelectedBagType.current == "Mail" || SelectedBagType.current == "Others") {
                setShowAlertTitle("Scanning functionality not available for " + SelectedBagType.current + ", Use manual funicnality.")
                setShowAlert(true)
                return;
            }

            ScannerData(barcode)
        })

        const unsubscribe = NetInfo.addEventListener(state => {
            props.dispatch(Action.NetworkConnection(state.isConnected));
        });
        BackHandler.addEventListener('hardwareBackPress', handleBackButton);
        return () => {
            listerner.remove();
            props.dispatch(Action.SetLocation_details({ "back": true }));
            unsubscribe();
            BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
        }
    }, []);

    const ScannerData = async (barcode) => {

        try {

            ZSDKScannerModule.zsdkScannerStop("Hello");

            const numbers = barcode.replace(/\D/g, '');

            if (numbers != "" && numbers.length == 10) {

                let findbaggageType = BRSBagTagList.current.find((item) => item.BagTagNo == numbers);

                if (findbaggageType != undefined) {
                    SelectedBagType.current = findbaggageType?.BaggageType;
                }
                else if (findbaggageType == undefined && SelectedBagType.current == "") {
                    ScannedBarode.current = barcode;
                    setShowAlertTitle("Please select baggage type");
                    setShowAlert(true)
                    return;
                }

                setShowScannerPopup(false);
                setOffloadData(numbers)
                let request = [{
                    "BaggageType": SelectedBagType.current != "" ? SelectedBagType.current : "",
                    "BaggaeClass": "B",
                    "Destination": "",
                    "BagtagNo": numbers,
                    "Pieces": 1,
                    "Weight": "",
                    "ReferenceNo": "",
                    "IsLoaded": true
                }]
                Api_call_BagTag("Load", request, false);
            }
            else if (numbers.length < 10) {
                setShowScannerPopup(false);
                setShowAlertTitle(`Bagtag number is too short`);
                setShowAlert(true);
            }
            else if (numbers.length > 10) {
                setShowScannerPopup(false);
                setShowAlertTitle(`Bagtag number is too long`);
                setShowAlert(true);
            }
            else {
                setShowScannerPopup(false);
                setShowAlertTitle(`Please scan bagtag barcode and retry again`);
                setShowAlert(true);
            }
        } catch (error) {
        }
    }

    const Offloading = (List) => {

        let OffloadBaggages = List.filter((item) => item.Selected);

        if (OffloadBaggages.length == 0) {
            return;
        }

        setShowOffloadingPoup(false);

        setOffloadData(OffloadBaggages);

        setShowAlertPopup(true);

    }

    const Submit_click = () => {

        let filter = BaggageList.filter(item => !item.Selected);

        setOffloadData(filter.map(item => item.BagtagNo).join(','));

        setShowAlertPopup2(true);

    }

    const TotalPCS = (Remarks) => {

        try {

            let Total = 0;
            let datas = SingleLineString(Remarks);

            let split = datas.split(" ");

            split.map((item) => {
                if (item.slice(-3).toLowerCase() == "pcs") {
                    Total = Total + parseInt(item.replace(/\D/g, ""));
                }
            });

            setTotalpcsCount(Total);

        } catch (error) {
            console.log("error")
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

    const Select = (value) => {

        if (state.FlightDetail.Signature.length > 10) {
            return;
        }

        else if (check_true(value.IsLoaded) && value.LocationImage == "0") {
            setCaptureImageBagTagNo(value.BagtagNo)
            setShowCaptureImagepopup(true);
        }
        else if (check_true(value.IsLoaded) && value.LocationImage > "0") {
            Get_Images(value);
        }
    }

    const Get_Images = async (value) => {

        try {
            setShowLoader(true)

            let Id = await Encryptions(state.FlightId);
            let LNo = await Encryptions(LocationNo);
            let CNo = await Encryptions(state.Deck == "TOP" ? 0 : state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);

            let request = {
                "BagtagNo": value.BagtagNo,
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
                MultipleImageArray.current = responseJson.Images;
                setCaptureImageBagTagNo(value.BagtagNo);
                setShowCaptureImagepopup(true);

            }
            else {
                setShowLoader(false);

                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }


        } catch (error) {

        }

    }

    const check_false = (Value) => {
        return String(Value).toLowerCase() === "false";
    }

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    // Camera access
    const requestCameraPermission = async () => {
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
                setCameraPermission(true)
                Open_Camera();
            } else {
                setCameraPermission(false)
            }
        } catch (err) {
            console.log("err");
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

            setImagesURI((prev) => [
                ...prev,
                {
                    uri: result.uri,
                    fileName: result.name,
                    type: 'image/webp',
                }
            ])

            MultipleImageArray.current.push({ "ImageContent": result.name, "ImageStatus": 1, "ImageID": 0, "LockStatus": 1 })
            setRefreCaptureImagePopup(new Date().getTime())
            setIsConfirmDisabled(false);
            setShowLoader(false);

        } catch (error) {
            console.log('WebP conversion failed');
        }
    };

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

        setIsConfirmDisabled(false)
        setRefreCaptureImagePopup(new Date().getTime())
        setIsConfirmDisabled(false)
    }

    const SingleLineString = (Remarks) => {

        let data = Remarks;

        let split = [];

        if (data == undefined) {
            return Remarks;
        }

        if (data.includes("\r\n")) {
            split = data.split("\r\n");
            split = split.map((item) => item.trim()).join(" ");
        }
        else if (data.includes("\n")) {
            split = data.split("\n");
            split = split.map((item) => item.trim()).join(" ");
        }
        else {
            split = data.replace(/\s+/g, ' ').trim();
        }

        return split;

    }

    const Api_call_NoFitComfirm = async (NoFitConfirm, image, Selected) => {

        try {

            setShowLoader(true)

            let Id = await Encryptions(state.FlightId);
            let LR = await Encryptions(state.FlightDetail.LirVersion);
            let CNo = await Encryptions(state.Deck == "TOP" ? 0 : state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);
            let LN = await Encryptions(Selected);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);

            let request = {
                "BagtagNo": null,
                "NoFitConfirm": NoFitConfirm,
                "LocationImage": image,
                "FlightNo": FN,
                "FlightDate": FD,
                "LocationNo": LN,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "M",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ECompartmentNo": CNo,
                "ELirVersion": LR,
            };

            let responseJson = await props.dispatch(Auth.NoFitComfirm_Image(request, props, setShowLoader));

            if (responseJson.IsSuccess) {

                props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));

                setConfirmationAlertData({});
            }
            else {
                setShowLoader(false);
                setApiAlertTitle(responseJson.ResponseMessage);
                setShowApiAlert(true);
            }

        } catch (error) {
            console.log("error")
        }

    }

    const Check_ZEBRA_Scanner = () => {

        if (SelectedBaggageType == "") {
            setShowAlertTitle("Please select baggage type")
            setShowAlert(true)
            return;
        }

        if (SelectedBaggageType == "Cargo" || SelectedBaggageType == "Mail" || SelectedBaggageType == "Others") {
            setShowAlertTitle("Scanning functionality not available for " + SelectedBaggageType + ", Use manual funicnality.")
            setShowAlert(true)
            return;
        }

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

    const checkEdit = (type) => {

        if (type == "FlightView" && !ShowEdit) {
            props.navigation.goBack();
        }
        else {
            setShowAlertTitle("You Have Unsubmitted Changes, Please Submit Your Changes First")
            setShowAlert(true);
        }

    }

    const ToTobe = () => {
        let BagTagList = [];
        BaggageList.forEach(item => {
            if (item.Selected) {
                BagTagList.push(item)
            }
        });
        Api_call_BagTag("OffLoad", BagTagList, false)

        setShowAlertPopup(false);
    }

    const TobeToSelection = async () => {
        let BagTagList = BaggageList.map(item => { return item });
        Api_call_BagTag("FinalSubmit", BagTagList, false)
        setShowAlertPopup2(false);
    }

    const Api_call_BagTag = async (Mode, BagTagList, IsExecute) => {

        try {
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(LocationNo);
            let CNo = await Encryptions(state.Deck == "TOP" ? 0 : CompartmentNo);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("YYYY-MM-DD").toString());

            let request = {
                "IsExecute": IsExecute,
                "BagTagList": BagTagList,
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
                "ECompartmentNo": CNo,
                "EFlightID": Id,
                "ELirVersion": LV
            }

            let responseJson = await props.dispatch(Auth.BagTag_Load_Unload(request, props, setShowLoader));

            if (responseJson.IsSuccess) {

                setIsExecuteRequest({})
                setOnPress_Offload("");

                if (Mode == "OffLoad") {
                    setShowEdit(true);
                    props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
                }

                if (Mode == "FinalSubmit") {
                    setShowEdit(false);
                    props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
                    setTimeout(() => {
                        props.navigation.goBack();
                    }, 2000);
                }

                if (Mode == "Load") {
                    ScannedBarode.current = '';
                    setShowBRSLoadPopup(false)
                    setBRSSelectedBaggageData({})
                    setShowEdit(true);
                    setShowLoader(false)
                    props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
                    setRefreshOnChange(new Date().getTime());
                    setCaptureImageBagTagNo(BagTagList[0].BagtagNo)
                }
            }
            else {
                setShowLoader(false);
                let NotValid = responseJson.ResponseMessage.includes("Not Validated")

                if (NotValid) {
                    setIsExecuteRequest(request)
                    setForceFullyLoad(true);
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

    const Api_call_LockImage_UnlockImage = async (image) => {

        try {
            setShowLoader(true)

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(LocationNo);
            let CNo = await Encryptions(state.Deck == "TOP" ? 0 : state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);

            const formData = new FormData();

            formData.append("BagtagNo", CaptureImageBagTagNo);
            formData.append("IsBroken", "false");
            formData.append("IsAIEnableOn", state.FlightDetail.IsAIEnableOn);
            formData.append("IsLocked", "false");
            formData.append("LocationImageJson", JSON.stringify(image));
            formData.append("FlightNo", FN);
            formData.append("FlightDate", FD);
            formData.append("EFlightID", Id);
            formData.append("ECompartmentNo", CNo);
            formData.append("ELirVersion", LV);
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

            if (responseJson.IsSuccess) {
                MultipleImageArray.current = [];
                ImagesURI.forEach((img) => {
                    deleteTempFile(img.uri);
                });

                setImagesURI([]);
                props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
            }
            else {
                setShowLoader(false);
                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }

        } catch (error) {
            console.log("error ")
        }

    }

    const LoadBRSBagTag = async (item, Reference) => {

        let request = [{
            "BaggageType": SelectedBagType.current != "" ? SelectedBagType.current : "",
            "BaggaeClass": "B",
            "Destination": item.Dest,
            "BagtagNo": item.BagTagNo,
            "Weight": item.Weight,
            "Pieces": 1,
            "ReferenceNo": (Reference.trim() == "") ? "" : "(" + Reference + ")",
            "IsLoaded": true
        }]
        Api_call_BagTag("Load", request, false);

    }

    const Get_LoadedPcs = () => {

        let pcs = 0;

        let baggagearray = BaggageList.filter(item => item.IsLoaded)

        baggagearray.forEach((item) => {

            pcs = pcs + (item.Pieces == "" ? 1 : parseInt(item.Pieces) == 0 ? 1 : parseInt(item.Pieces));
        })

        return pcs;

    }

    const Select_Baggage_Type = (value) => {

        if (SelectedBagType.current == value) {
            SelectedBagType.current = "";
            setSelectedBaggageType("")
        }
        else {
            SelectedBagType.current = value;
            setSelectedBaggageType(value)
            AsyncStorage.setItem("SelectedBaggageType", value);

            if (ScannedBarode.current != "") {
                ScannerData(ScannedBarode.current);
            }
        }

    }

    const CollapsibleView = ({ title, index, collapsed, ShowCollaped, CountWeight, Baggages }) => {

        return (
            <View style={{ marginTop: index == 0 ? 0 : 10, }}>
                <TouchableOpacity activeOpacity={1} onPress={() => { Select_Baggage_Type(title) }} style={{ height: 45, width: '100%', backgroundColor: SelectedBaggageType == title ? colors.SelectedHighlight : 'transparent', paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.InputBorder, justifyContent: 'space-between' }}>

                    <Text style={{ fontSize: FontSize.Size15, color: colors.primary, fontWeight: '500' }}>{title} {CountWeight}</Text>

                    <TouchableOpacity activeOpacity={1} onPress={() => { ShowCollaped(title) }} style={{ height: 45, width: 45, justifyContent: 'center', alignItems: 'center' }}>

                        {
                            collapsed == title ?
                                <Octicons name='chevron-up' size={FontSize.Size25} color={colors.primary} />
                                :
                                <Octicons name='chevron-down' size={FontSize.Size25} color={colors.primary} />
                        }
                    </TouchableOpacity>

                </TouchableOpacity>

                {
                    collapsed == title ?
                        <>
                            <View style={{ paddingHorizontal: 10, }}>
                                <View style={{ flexDirection: "row", flexWrap: "wrap", }}>

                                    {Baggages.map((item) => {
                                        if (!item.IsLoaded) {
                                            return null;
                                        }
                                        return (
                                            <TouchableOpacity key={item.BagtagNo} activeOpacity={1} onLongPress={() => {
                                                setOnPress_Offload(item);
                                                setShowAlertPopup(true)
                                            }} onPress={() => { Select(item) }} style={{ marginHorizontal: 5, marginVertical: 10, }}>

                                                <ImageBackground source={images.Bagtag} tintColor={item.IsLoaded && item.LocationImage == "0" ? "rgba(255, 255, 197, 1)" : colors.primary} resizeMode='stretch' style={{ alignItems: 'center', height: 70, width: 100, justifyContent: 'center', }} >

                                                    <Text style={{ fontSize: FontSize.Size14, marginTop: 10, fontWeight: '700', color: item.IsLoaded && item.LocationImage == "0" ? colors.black : colors.white, }}>{item.BagtagNo}</Text>
                                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: item.IsLoaded && item.LocationImage == "0" ? colors.black : colors.white, }}>{item.Destination == "" ? "" : item.Destination + "-"}{item.Weight}{item.Weight == 0 || item.Weight == "" ? "" : "kg"}</Text>

                                                </ImageBackground>

                                            </TouchableOpacity>
                                        )
                                    })}

                                </View>
                            </View>
                        </>
                        :
                        <>
                        </>
                }
            </View>
        );
    };

    const Get_Baggages = (title) => {
        return BaggageList.filter(item => item.BaggageType == title && item.IsLoaded);
    }

    const Get_CountWeight = (title) => {
        let string = "";

        let weight = 0;
        let pcs = 0;

        let baggagearray = BaggageList.filter(item => item.BaggageType == title && item.IsLoaded)

        baggagearray.forEach((item) => {
            weight = weight + (item.Weight != "" ? parseInt(item.Weight) : 0);
            pcs = pcs + (item.Pieces == "" ? 1 : parseInt(item.Pieces) == 0 ? 1 : parseInt(item.Pieces));
        })

        string = " - " + pcs + "pcs " + weight + "kg"

        return string;

    }

    const ShowCollaped = (data) => {

        if (collapsed == data) {
            setCollapsed("")
        }
        else {
            setCollapsed(data)
        }

    }

    const OnLongPress_Offload = () => {

        let BagTagList = [];
        BagTagList.push(OnPress_Offload)
        Api_call_BagTag("OffLoad", BagTagList, false)

        setShowAlertPopup(false);
    }

    const Validation_for_BRS_Baggaes = async (item) => {
        SelectedBagType.current = item.BaggageType;

        if (SelectedBagType.current == "") {
            setShowAlertTitle("Please select baggage type")
            setShowAlert(true)
            return;
        }

        if (SelectedBagType.current == "Cargo" || SelectedBagType.current == "Mail" || SelectedBagType.current == "Others") {
            setShowAlertTitle("Baggage type mismatch")
            setShowAlert(true)
            return;
        }

        setBRSSelectedBaggageData(item)
        setShowBRSLoadPopup(true)

    }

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

                    <TouchableOpacity activeOpacity={1} style={{ height: 45, width: 45, justifyContent: 'center', alignItems: 'center' }} onPress={() => { checkEdit("FlightView") }}>

                        <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, marginRight: 5 }} />

                    </TouchableOpacity>

                    <Text style={{ fontSize: FontSize.Size18, marginLeft: 0, marginBottom: 2, fontWeight: '700', color: colors.primary, }}>HOLD {CompartmentNo} - {LocationNo}</Text>

                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                    <TouchableOpacity activeOpacity={1}
                        onPress={() => {
                            if (BaggageList.length != 0) {
                                if (SelectedBaggageType == "") {
                                    setShowAlertTitle("Please select baggage type")
                                    setShowAlert(true)
                                    return;
                                }
                                setShowOffloadingPoup(true)
                            }
                        }}
                        style={{ marginLeft: 6 }}>

                        <Image source={images.Offload} style={{ height: 24, width: 24, tintColor: colors.primary, marginHorizontal: 15, marginVertical: 6 }} />

                    </TouchableOpacity>
                    {state.FlightDetail.Signature.length < 5 &&
                        <TouchableOpacity activeOpacity={1} onPress={() => { Check_ZEBRA_Scanner() }} style={{}}>
                            <Image source={images.Mobile_Scan} style={{ height: 25, width: 25, tintColor: colors.primary, marginHorizontal: 14, marginVertical: 6 }} />
                        </TouchableOpacity>
                    }

                </View>

            </View>

            <View resizeMode='contain' style={{ marginTop: 10, height: DeviceInfo.isTablet() ? 110 : 85, width: screenWidth - 30, alignSelf: 'center', borderTopLeftRadius: 25, borderTopRightRadius: 25, borderTopWidth: 1.5, borderRightWidth: 1.5, borderLeftWidth: 1.5, borderColor: colors.grayopacity7 }}>

                <Text style={{ fontSize: FontSize.Size12, fontWeight: '400', marginTop: DeviceInfo.isTablet() ? 5 : 2, color: colors.primary, alignSelf: 'center' }}>{state.FlightDetail.RegNo}</Text>

                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: DeviceInfo.isTablet() ? 9 : -5, alignSelf: 'center', width: screenWidth - 50, justifyContent: 'center' }}>

                    <Text style={{ fontSize: FontSize.Size18, fontWeight: '700', color: colors.primary, marginTop: DeviceInfo.isTablet() ? 44 : 30, marginRight: 10 }}>{state.FlightDetail.Origin}</Text>

                    <View style={{ width: DeviceInfo.isTablet() ? screenWidth / 1.5 : screenWidth - 150, alignItems: 'center' }}>

                        <Image source={images.PlanIcon} style={{ width: DeviceInfo.isTablet() ? screenWidth / 1.6 : screenWidth - 150, resizeMode: DeviceInfo.isTablet() ? 'stretch' : 'contain', marginTop: -8, tintColor: colors.grayopacity7 }} />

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

            <View style={{ flex: 1, }}>

                <View style={{ flexDirection: 'row', paddingHorizontal: 12, marginTop: 10, justifyContent: 'space-between', alignItems: 'center' }}>

                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                        <Text style={{ fontSize: FontSize.Size15, marginTop: 0, fontWeight: '500', color: colors.primary, }}>Total {TotalpcsCount}pcs / Loaded {Get_LoadedPcs()}pcs</Text>

                    </View>

                    <TouchableOpacity activeOpacity={1} disabled={!ShowEdit} onPress={() => { Submit_click() }} style={{ paddingHorizontal: 20, borderRadius: 10, backgroundColor: colors.DotActive, paddingVertical: 4, marginLeft: 6 }}>

                        <Text style={{ fontSize: FontSize.Size15, letterSpacing: 0.2, fontWeight: '600', color: colors.white, }}>Submit</Text>

                    </TouchableOpacity>

                </View>

                <View style={{ flex: 1, alignSelf: 'center', marginVertical: 10, width: screenWidth - 20, borderRadius: 6, backgroundColor: colors.grayopacity3, borderWidth: 1, borderColor: colors.InputBorder, overflow: 'hidden' }}>

                    <FlatList
                        style={{}}
                        data={TrollyNameList}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item, index }) => {
                            return (
                                <CollapsibleView title={item} index={index} collapsed={collapsed} CountWeight={Get_CountWeight(item)} Baggages={Get_Baggages(item)} ShowCollaped={ShowCollaped} />
                            )
                        }} />

                </View>

                {
                    check_true(state.FlightDetail.BrsValidation) && BRSBagTagArray != null && BRSBagTagArray.length > 0 &&
                    <View style={{ alignSelf: 'center', marginVertical: 10, width: screenWidth - 20, borderRadius: 6, backgroundColor: colors.grayopacity, borderWidth: 1, borderColor: colors.InputBorder, }}>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', marginVertical: 2, color: colors.primary, marginLeft: 14 }}>BRS Baggages </Text>

                        <View style={{ height: 1.5, backgroundColor: colors.InputBorder, width: screenWidth - 20, }} />

                        <ScrollView scrollEnabled horizontal showsHorizontalScrollIndicator={false} style={{}} >

                            <View style={{ flexDirection: "row", alignItems: 'center' }}>

                                {BRSBagTagArray.map((item) => {
                                    return (
                                        <TouchableOpacity key={item.BagTagNo} activeOpacity={1} onPress={() => { Validation_for_BRS_Baggaes(item) }} style={{ marginHorizontal: 10, marginVertical: 10, }}>
                                            <ImageBackground source={images.Bagtag} tintColor={colors.primary} resizeMode='stretch' style={{ alignItems: 'center', height: 70, width: 100, justifyContent: 'center', }} >
                                                <Text style={{ fontSize: FontSize.Size14, marginTop: 10, fontWeight: '700', color: colors.white, }}>{item.BagTagNo}</Text>
                                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>{item.Dest}-{item.Weight}{item.Weight == 0 || item.Weight == "" ? "" : "kg"}</Text>
                                            </ImageBackground>
                                        </TouchableOpacity>
                                    )
                                })}

                            </View>

                        </ScrollView>

                    </View>}

                <View style={{ flexDirection: 'row', width: '100%', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 8 }}>

                    <TouchableOpacity activeOpacity={1}
                        onPress={() => {
                            if (SelectedBaggageType == "") {
                                setShowAlertTitle("Please select baggage type")
                                setShowAlert(true)
                                return;
                            }
                            setShowManualLoading(true)
                        }}
                        style={{ paddingHorizontal: 20, borderRadius: 10, backgroundColor: colors.DotActive, paddingVertical: 6, marginLeft: 6 }}>

                        <Text style={{ fontSize: FontSize.Size15, letterSpacing: 0.2, fontWeight: '600', color: colors.white, }}>Manual Loading</Text>

                    </TouchableOpacity>



                </View>

            </View>

            {ShowScannerPopup &&
                <Scanner
                    Selected_OBJ={Selected_OBJ}
                    Close={() => { setShowScannerPopup(false) }}
                    onSuccess={(e) => {
                        ScannerData(e.data);

                    }}
                />}

            {ShowManualLoading &&
                <ManualLoadingPopup
                    SelectedBaggageType={SelectedBagType.current}
                    setSelectedBaggageType={(val) => {
                        SelectedBagType.current = val;
                        setSelectedBaggageType(val)
                    }}
                    Close={() => { setShowManualLoading(false) }}
                    onPress={(request, error) => {
                        if (error != null) {
                            setShowAlertTitle(error);
                            setShowAlert(true);
                        }
                        else {
                            Api_call_BagTag("Load", request, false);
                            setShowManualLoading(false);
                        }
                    }}
                />}

            {ShowOffloadingPoup &&
                <OffloadBaggagePopup
                    Title={"Offload Selection"}
                    SelectedBaggageType={SelectedBagType.current}
                    BaggageList={BaggageList.filter(item => item.IsLoaded)}
                    onPress={(List) => { Offloading(List) }}
                    Close={() => {
                        BaggageList.map((item) => item.Selected = false);
                        setShowOffloadingPoup(false)
                    }}
                />}

            {ShowRemarksPopup &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    ShowOk={true}
                    Title={``}
                    Close={() => { setShowRemarksPopup(false) }}
                    onPress={() => { setShowRemarksPopup(false) }} />}

            {
                ShowOldValuePopup &&
                <OldValuePopup
                    Title={OldValueData}
                    onPress={() => {
                        setOldValueData({})
                        setShowOldValuePopup(false);
                    }} />
            }

            {ShowAlertPopup &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    Title={`Confirm to offload selected ${OnPress_Offload != "" ? OnPress_Offload.BagtagNo : OffloadData.map(item => item.BagtagNo).join(',')} baggage.`}
                    Close={() => {
                        BaggageList.map((item) => item.Selected = false);
                        setShowAlertPopup(false);
                        setSelected_OBJ({});
                        setOnPress_Offload("")
                    }}
                    onPress={() => {
                        if (OnPress_Offload != "") {
                            OnLongPress_Offload()
                        }
                        else {
                            ToTobe()
                        }
                    }} />}

            {ShowAlertPopup2 &&
                <Alertpopup
                    Screen={"MasterSingle"}

                    Title={`Confirm to save changes for ${state.FlightDetail.AircraftModel != "Narrow Body" ? "HOLD" : "Location"} ${LocationNo}`}

                    Close={() => {
                        setShowAlertPopup2(false);
                        setSelected_OBJ({})
                    }}
                    onPress={() => { TobeToSelection() }} />}

            {ShowBRSLoadPopup &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    cpt={5}
                    Title={`BagTagNo ${BRSSelectedBaggageData.BagTagNo} is being loaded.`}
                    Close={() => {
                        setShowBRSLoadPopup(false);
                        setBRSSelectedBaggageData({})
                    }}
                    onPress={(Reference) => { LoadBRSBagTag(BRSSelectedBaggageData, Reference) }} />}


            {ShowLocationLockpopup &&
                <LocationLockAlert
                    Title={IsLocked ? `Unlock Location` : `Lock Location`}
                    Message={IsLocked ? `Click confirm to unlock location` : `Click confirm to lock location`}
                    Close={() => {
                        setIsLocked(false);
                        setShowLocationLockpopup(false);
                    }}
                    onPress={() => {
                        setShowCaptureImagepopup(true)
                        setShowLocationLockpopup(false);
                    }} />
            }

            {ShowCaptureImagepopup &&
                <CaptureImageAlert
                    key={RefreCaptureImagePopup}
                    isBagTag={true}
                    Title={`Capture Image`}
                    MultipleImageArray={MultipleImageArray.current}
                    Delete_SelectedImage={Delete_SelectedImage}
                    ShowZoomImage={(value) => {
                        setSelectionZoomImages(value);
                        setShowZoomImagePopup(true);
                    }}
                    isConfirmDisabled={isConfirmDisabled}
                    Close={() => {
                        setIsConfirmDisabled(true)
                        MultipleImageArray.current = [];
                        setShowCaptureImagepopup(false);
                        setIsConfirmDisabled(true)
                        props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
                    }}
                    Confirm={() => {
                        setIsConfirmDisabled(true)
                        setShowCaptureImagepopup(false);
                        Api_call_LockImage_UnlockImage(MultipleImageArray.current)
                    }}
                    onPress={() => {
                        if (Platform.OS == 'ios') {
                            Open_Camera()
                        }
                        else {
                            if (cameraPermission) {
                                Open_Camera()
                            } else {
                                requestCameraPermission();
                            }
                        }
                    }} />
            }

            {ShowImagePopup &&
                <ImagePopup
                    Title={`Image`}
                    ImageURI={""}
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
                        setShowCaptureImagepopup(true);
                    }}
                    Close={() => {
                        setShowZoomImagePopup(false);
                    }}
                />
            }

            {ShowConfirmationAlertPopup &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    Title={check_false(ConfirmationAlertData.NoFitConfirm) ? `Do you confirm to proceed as no fit position?` : `Do you confirm to change the action from no fit to normal ?`}
                    Close={() => {
                        setShowConfirmationAlertPopup(false);
                        setConfirmationAlertData({})
                    }}
                    onPress={() => {
                        if (check_false(ConfirmationAlertData.NoFitConfirm)) {
                            setShowCaptureImagepopup(true);
                        }
                        else {
                            Api_call_NoFitComfirm(false, "", ConfirmationAlertData.LocationNo)
                        }

                        setShowConfirmationAlertPopup(false);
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

            {ForceFullyLoad &&
                <Alertpopup
                    Title={"Bagtag information not available click on confirm to accept Or click cancel(x)"}
                    Screen={"Scanner"}
                    Close={() => {
                        setForceFullyLoad(false)
                    }}
                    onPress={() => {
                        setForceFullyLoad(false)
                        Api_call_BagTag(IsExecuteRequest.Mode, IsExecuteRequest.BagTagList, true)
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
                        setShowAlertTitle("")
                        setShowAlert(false)
                    }} />
            }

            {state.Show_Notification && <NotificationPopup />}

            {ShowLoader && <Loader visible={ShowLoader} />}

        </View>
    )
}

export default connect()(Index);
