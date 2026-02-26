import {
    ImageBackground, BackHandler, Text, TouchableOpacity, NativeModules,
    View, Platform, SafeAreaView, StatusBar, Dimensions, Image, FlatList, PermissionsAndroid, DeviceEventEmitter
, useWindowDimensions} from 'react-native'
import { useRef, useEffect, useState } from 'react'
import images from '../../Utility/Images';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import NetInfo from "@react-native-community/netinfo";

import Ionicons from 'react-native-vector-icons/Ionicons';
import Octicons from 'react-native-vector-icons/Octicons';

import * as Action from '../../Utility/Redux/actions';
import * as Auth from '../../Utility/Apis/auth';

const {width: screenWidth} = useWindowDimensions();
const {height: screenHeight} = useWindowDimensions();

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { connect, useSelector } from 'react-redux';

import Const from '../../Utility/Const';
import Loader from '../Component/Loader';
import Alertpopup from '../Component/Alertpopup';
import LocationLockAlert from '../Component/LocationLockAlert';
import CaptureImageAlert from '../Component/CaptureImageAlert';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { launchCamera } from 'react-native-image-picker';
import { ScrollView } from 'react-native-gesture-handler';

import moment from 'moment';

import NotificationPopup from '../Component/NotificationPopup';
import OldValuePopup from '../Component/OldValuePopup';

import SQLite from 'react-native-sqlite-2';
let db = SQLite.openDatabase({ name: 'EreadbackDatabase.db' });

import ImagePopup from '../Component/ImagePopup';
import ZoomImagePopup from '../Component/ZoomImagePopup';
import CustomAlertpopup from '../Component/CustomAlertpopup';
import ManualLoadingPopup from '../Component/ManualLoadingPopup';
import OffloadBaggagePopup from '../Component/OffloadBaggagePopup';
import Scanner from '../Component/Scanner';
import { Decryptions, Encryptions } from '../../Utility/Encryption';
import { deleteTempFile } from '../../Utility/DeleteFile';
import ImageResizer from '@bam.tech/react-native-image-resizer';

const { ZSDKScannerModule } = NativeModules;

const Scanner_screen = (props) => {
    const state = useSelector(state => state);

    const [RefreshOnChange, setRefreshOnChange] = useState(0);

    const [ShowLoader, setShowLoader] = useState(false);

    const [ForceFullyLoad, setForceFullyLoad] = useState(false);

    const [ShowAlert, setShowAlert] = useState(false);
    const [ShowAlertPopup, setShowAlertPopup] = useState(false);
    const [ShowAlertTitle, setShowAlertTitle] = useState("");

    const [OnPress_Offload, setOnPress_Offload] = useState("");

    const [ShowAlertPopup2, setShowAlertPopup2] = useState(false);
    const [ShowBRSLoadPopup, setShowBRSLoadPopup] = useState(false);
    const [BRSSelectedBaggageData, setBRSSelectedBaggageData] = useState({});

    const [ShowConfirmationPopup, setShowConfirmationPopup] = useState(false);

    const [ShowOldValuePopup, setShowOldValuePopup] = useState(false);
    const [OldValueData, setOldValueData] = useState({});

    const [ShowConfirmationAlertPopup, setShowConfirmationAlertPopup] = useState(false);
    const [ConfirmationAlertData, setConfirmationAlertData] = useState({});

    const [ShowLocationLockpopup, setShowLocationLockpopup] = useState(false);
    const [IsLocked, setIsLocked] = useState(false);

    const [ShowImagePopup, setShowImagePopup] = useState(false);

    const [ShowZoomImagePopup, setShowZoomImagePopup] = useState(false);
    const [SelectionZoomImages, setSelectionZoomImages] = useState("");

    const MultipleImageArray = useRef([]);
    const [RefreCaptureImagePopup, setRefreCaptureImagePopup] = useState(1);
    const [CaptureImageBagTagNo, setCaptureImageBagTagNo] = useState("");
    const [ShowCaptureImagepopup, setShowCaptureImagepopup] = useState(false);

    const [cameraPermission, setCameraPermission] = useState(false);

    const [ShowEdit, setShowEdit] = useState(false);

    const [ShowApiAlert, setShowApiAlert] = useState(false);
    const [ApiAlertTitle, setApiAlertTitle] = useState("");
    const [ShowCustomAlertPopup, setShowCustomAlertPopup] = useState(false);
    const [alerttitle, setAlertTitle] = useState(false);

    const [ShowManualLoading, setShowManualLoading] = useState(false);
    const [ShowOffloadingPoup, setShowOffloadingPoup] = useState(false);

    const [ShowScannerPopup, setShowScannerPopup] = useState(false);

    const [BaggageList, setBaggageList] = useState([]);

    const [OffloadData, setOffloadData] = useState([]);

    const [TotalpcsCount, setTotalpcsCount] = useState(0);

    const [IsExecuteRequest, setIsExecuteRequest] = useState({});

    const [BRSBagTagArray, setBRSBagTagList] = useState([]);

    const [collapsed, setCollapsed] = useState("");
    const [SelectedBaggageType, setSelectedBaggageType] = useState("");

    const [TrollyNameList, setTrollyNameList] = useState([]);

    const SelectedBagType = useRef("");

    const BRSBagTagList = useRef([]);

    const ScannedBarode = useRef('');

    const { LocationNo, Remarks, CompartmentNo } = state.Location_details;

    const [ImagesURI, setImagesURI] = useState([]); // Store multiple images

    const [isConfirmDisabled, setIsConfirmDisabled] = useState(true);

    useEffect(() => {

        try {

            if (check_true(state.FlightDetail.BrsValidation)) {
                let extra = ["Cargo", "Mail", "Others"]

                let Trolly = state.FlightDetail.TrollyName != undefined ? state.FlightDetail.TrollyName : []

                let TrollyName = [
                    ...Trolly,
                    ...extra
                ]
                setTrollyNameList(TrollyName)
            }
            else {
                let extra = ["Baggage", "Cargo", "Mail", "Others"]

                let Trolly = state.FlightDetail.TrollyName != undefined ? state.FlightDetail.TrollyName : []

                let TrollyName = [
                    ...Trolly,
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

            if (state.FlightDetail?.LowerDeckInfo?.BagTagList.length != 0) {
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
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("YYYY-MM-DD").toString());

            let request = {
                "FlightNo": FN,
                "FlightDate": FD,
                "StorageBin": null,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "T",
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
        setRefreshOnChange(new Date().getTime())
        setShowLoader(false)
        return () => {

        }
    }, [state.Refresh_all_screen])

    useEffect(() => {
        ZSDKScannerModule.zsdkScannerEnabled("Hello");

        const eventListener = DeviceEventEmitter.addListener("barcodeScanned", (barcode) => {

            if (SelectedBagType.current == "") {
                setShowAlertTitle("Please select baggage type")
                setShowAlert(true)
                return;
            }

            if (SelectedBagType.current == "Cargo" || SelectedBagType.current == "Mail" || SelectedBagType.current == "Others") {
                setShowAlertTitle("Scanning functionality not available for " + SelectedBagType.current + ", Use manual funicnality.")
                setShowAlert(true)
                return;
            }

            if (state.FlightDetail.Signature.length < 10) {
                ScannerData(barcode)
            }
        })

        TotalPCS(Remarks);
        const unsubscribe = NetInfo.addEventListener(state => {
            props.dispatch(Action.NetworkConnection(state.isConnected));
        });
        BackHandler.addEventListener('hardwareBackPress', handleBackButton);
        return () => {
            eventListener.remove();
            AsyncStorage.removeItem("insideofscanner")
            unsubscribe();
            BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
        }
    }, []);

    const handleBackButton = () => {
        return true;
    }

    const OnLongPress_Offload = () => {

        let BagTagList = [];
        BagTagList.push(OnPress_Offload)
        Api_call_BagTag("OffLoad", BagTagList, false)

        setShowAlertPopup(false);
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
            let CNo = await Encryptions(state.Deck == "Top" ? 0 : CompartmentNo);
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
                "App": "T",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ELirVersion": LV,
                "ECompartmentNo": CNo
            }

            let responseJson = await props.dispatch(Auth.BagTag_Load_Unload(request, props, setShowLoader));

            if (responseJson.IsSuccess) {

                setIsExecuteRequest({})
                setOnPress_Offload("");

                if (Mode == "OffLoad") {
                    setShowEdit(true);
                    props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
                }
                else if (Mode == "Load") {
                    ScannedBarode.current = '';
                    setShowBRSLoadPopup(false)
                    setBRSSelectedBaggageData({})
                    setShowEdit(true);
                    props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
                }

                if (Mode == "FinalSubmit") {

                    let checkIsloaded = BaggageList.filter(item => item.IsLoaded);
                    let checkIsnotloaded = BaggageList.filter(item => !item.IsLoaded);

                    if (checkIsloaded != undefined && checkIsloaded.length > 0) {
                        Load_Unload_Location(true, LocationNo, state.FlightId, CompartmentNo)
                    }
                    else if (checkIsnotloaded != undefined && checkIsnotloaded.length > 0) {
                        Load_Unload_Location(false, LocationNo, state.FlightId, CompartmentNo)
                    }

                    setShowEdit(false);
                    props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
                    setTimeout(() => {
                        props.navigation.goBack();
                    }, 2000);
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

    const Load_Unload_Location = async (IsLoaded, LocationNo, FlightId, CompartmentNo) => {

        let query = ``;
        query = `UPDATE Locations SET IsLoaded = '${IsLoaded}' WHERE LocationNo = '${LocationNo}' AND FlightId = '${FlightId}' AND CompartmentNo = '${CompartmentNo}'`;

        db.transaction(function (tx) {

            tx.executeSql(
                query,
                [],
                (tx, results) => {
                    if (results.rowsAffected > 0) {

                        if (IsLoaded) {

                            Delete_Baggage_on_loading(LocationNo, FlightId, CompartmentNo)
                        }

                    }
                    else {
                        console.log('Failed Updation.');
                    }
                },
                (tx, error) => {
                    console.log('Updation error');
                }
            );

        });

    }

    const Delete_Baggage_on_loading = async (LocationNo, FlightId, CompartmentNo) => {

        let query = `DELETE FROM Baggages WHERE Location = '${LocationNo}' AND FlightId = '${FlightId}' AND CompartmentNo = '${CompartmentNo}'`;

        db.transaction(function (tx) {

            tx.executeSql(
                query,
                [],
                (tx, results) => {
                    if (results.rowsAffected > 0) {
                        console.log('Successfully Deletaion.');

                    }
                    else {
                        console.log('Failed Deletaion.');
                    }
                },
                (tx, error) => {
                    console.log('Deletaion error');
                }
            );

        });
    }

    const Api_call_LockImage_UnlockImage = async (image, Selected) => {
        setShowLoader(true);

        let Id = await Encryptions(state.FlightId);
        let LV = await Encryptions(state.FlightDetail.LirVersion);
        let LNo = await Encryptions(Selected);
        let CNo = await Encryptions(state.Deck == "Top" ? 0 : state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);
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
        formData.append("App", "T");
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

            ImagesURI.forEach((img) => {
                deleteTempFile(img.uri);
            });

            setImagesURI([]);
            MultipleImageArray.current = [];
            props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));

        }
        else {
            setShowLoader(false);
            setShowAlertTitle(responseJson.ResponseMessage)
            setShowAlert(true)
        }
    }

    const Api_call_NoFitComfirm = async (NoFitConfirm, image, Selected) => {
        setShowLoader(true);

        let Id = await Encryptions(state.FlightId);
        let LV = await Encryptions(state.FlightDetail.LirVersion);
        let LNo = await Encryptions(Selected);
        let CNo = await Encryptions(state.Deck == "Top" ? 0 : state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);
        let FN = await Encryptions(state.FlightDetail.FlightNo);
        let FD = await Encryptions(state.FlightDetail.FlightDate);

        let request = {
            "NoFitConfirm": NoFitConfirm,
            "LocationImage": image,
            "FlightNo": FN,
            "FlightDate": FD,
            "LocationNo": LNo,
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "T",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LV,
            "ECompartmentNo": CNo
        };

        let responseJson = await props.dispatch(Auth.NoFitComfirm_Image(request, props, setShowLoader));

        if (responseJson.IsSuccess) {

            NoFitConfirm_Updation(NoFitConfirm, image, Selected, state.FlightId, state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo)

            setConfirmationAlertData({});
        }
        else {
            setShowLoader(false);
            setShowAlertTitle(responseJson.ResponseMessage)
            setShowAlert(true)
        }

    }

    const NoFitConfirm_Updation = async (NoFitConfirm, image, LocationNo, FlightId, CompartmentNo) => {

        if (image == "") {
            image = "null";
        }

        let query = `UPDATE Locations SET NoFitConfirm = '${NoFitConfirm}', LocationImage = '${image}' WHERE LocationNo = '${LocationNo}' AND FlightId = '${FlightId}' AND CompartmentNo = '${CompartmentNo}'`;

        db.transaction(function (tx) {

            tx.executeSql(
                query,
                [],
                (tx, results) => {

                    if (results.rowsAffected > 0) {

                        props.dispatch(Action.SetRefresh_local_data_array(new Date().getTime()));

                    }
                    else {
                        console.log('Failed NoFitConfirm Updation.');
                    }
                },
                (tx, error) => {
                    console.log('Updation NoFitConfirm error');
                }
            );

        });

    }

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
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LNo = await Encryptions(LocationNo);
            let CNo = await Encryptions(state.Deck == "Top" ? 0 : state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);

            let request = {
                "BagtagNo": value.BagtagNo,
                "LocationNo": LNo,
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "UserName": await AsyncStorage.getItem("UserId"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "T",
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
            setShowLoader(false);
        }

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
                convertToWebP(uri);

            }
        });
    }

    const convertToWebP = async (sourceUri) => {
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
            console.error('WebP conversion failed');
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

        setRefreCaptureImagePopup(new Date().getTime())
        setIsConfirmDisabled(false)
    }

    const check_false = (Value) => {
        return String(Value).toLowerCase() === "false";
    }

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    const Check_Trolley_Pellet_Containor = () => {
        return "trolley";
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

    const Check_ZEBRA_Scanner = () => {

        if (SelectedBagType.current == "Cargo" || SelectedBagType.current == "Mail" || SelectedBagType.current == "Others") {
            setShowAlertTitle("Scanning functionality not available for " + SelectedBagType.current + ", Use manual funicnality.")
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

    const ScannerData = (barcode) => {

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
                setOffloadData(numbers);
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
            console.log("error ")
        }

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

    const ShowCollaped = (data) => {

        if (collapsed == data) {
            setCollapsed("")
        }
        else {
            setCollapsed(data)
        }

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

    const CollapsibleView = ({ title, index, collapsed, ShowCollaped, CountWeight, Baggages }) => {

        return (
            <View style={{ marginTop: index == 0 ? 0 : 10, }}>
                <TouchableOpacity disabled={state.FlightDetail.Signature.length > 10} activeOpacity={1} onPress={() => { Select_Baggage_Type(title) }} style={{ height: 45, width: '100%', backgroundColor: SelectedBaggageType == title ? colors.SelectedHighlight : 'transparent', paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.InputBorder, justifyContent: 'space-between' }}>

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
                                            <TouchableOpacity key={item.BagTagNo} activeOpacity={1} onLongPress={() => {
                                                setOnPress_Offload(item);
                                                setShowAlertPopup(true)
                                            }} onPress={() => { Select(item) }} style={{ marginHorizontal: 16, marginVertical: 10, }}>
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

    const Get_LoadedPcs = () => {

        let pcs = 0;

        let baggagearray = BaggageList.filter(item => item.IsLoaded)

        baggagearray.forEach((item) => {

            pcs = pcs + (item.Pieces == "" ? 1 : parseInt(item.Pieces) == 0 ? 1 : parseInt(item.Pieces));
        })

        return pcs;

    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.white }} >

            <View style={{ height: Platform.OS == 'android' ? 0 : STATUSBAR_HEIGHT, }}>
                <SafeAreaView >
                    <StatusBar hidden={true} barStyle='dark-content' backgroundColor={colors.white} animated={true} />
                </SafeAreaView>
            </View>

            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', }} >

                <ImageBackground
                    // source={images.login_bg}
                    resizeMode='stretch' style={{ height: screenHeight, width: screenWidth, }} >

                    <View style={{ flex: 1, width: "100%" }} >

                        <View style={{ overflow: 'hidden', flexDirection: 'row', justifyContent: 'space-between', borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 10, }}>

                            <View style={{ backgroundColor: colors.primaryopacity77, justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 7 }}>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.white, }}>{state.FlightDetail.AirlineName}</Text>

                                <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.white, }}>Loading Instruction Report</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{state.FlightDetail.FlightNo}</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{state.FlightDetail.RegNo}</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("DD MMM, YYYY").toString()}</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, paddingVertical: 7, alignItems: 'center' }}>

                                <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.primary, }}>EX</Text>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{state.FlightDetail.Origin}</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, paddingVertical: 7, alignItems: 'center' }}>

                                <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.primary, }}>EDNO</Text>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{state.FlightDetail.LirVersion}</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, paddingVertical: 7, }}>

                                <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.primary, }}>Prepared by</Text>

                                <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', color: colors.primary, }}>{Decryptions(state.FlightDetail.PreparedBy)}</Text>

                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                        <Text style={{ fontSize: FontSize.Size11, fontWeight: '300', color: colors.primary, }}>Time:</Text>

                                        <Text style={{ fontSize: FontSize.Size11, fontWeight: '700', color: colors.primary, }}> {state.FlightDetail.PreparedTime}</Text>

                                    </View>

                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                        <Text style={{ fontSize: FontSize.Size11, fontWeight: '300', color: colors.primary, }}>Time Sent:</Text>

                                        <Text style={{ fontSize: FontSize.Size11, fontWeight: '700', color: colors.primary, }}> {state.FlightDetail.PreparedTimeSent}</Text>

                                    </View>

                                </View>

                            </View>

                            <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{state.FlightDetail.AircraftType}</Text>

                            </View>

                            <View style={{ paddingHorizontal: 8, paddingVertical: 7, marginRight: 15 }}>

                                <Text style={{ fontSize: FontSize.Size11, fontWeight: '400', color: colors.primary, }}>DECK</Text>

                                <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.primary, }}>{state.FlightDetail.Deck}</Text>

                            </View>

                        </View>

                        <View style={{ flexDirection: 'row', paddingHorizontal: 16, marginTop: 5, justifyContent: 'space-between', alignItems: 'center' }}>

                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                <TouchableOpacity activeOpacity={0.8} onPress={() => { checkEdit("FlightView") }} style={{ flexDirection: 'row', alignItems: 'center', zIndex: 0 }} >

                                    <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, marginRight: 5 }} />

                                    <Text style={{ fontSize: FontSize.Size16, marginTop: -1.5, fontWeight: '700', color: colors.primary, marginRight: 0 }}>{LocationNo}</Text>

                                </TouchableOpacity>

                                <Text style={{ fontSize: FontSize.Size15, marginTop: -1.5, fontWeight: '500', color: colors.primary, }}> - Total {TotalpcsCount}pcs / Loaded {Get_LoadedPcs()}pcs</Text>

                            </View>

                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                {state.FlightDetail.Signature.length < 10 &&
                                    <TouchableOpacity activeOpacity={1} onPress={() => { Check_ZEBRA_Scanner() }} style={{}}>

                                        <Image source={images.Mobile_Scan} style={{ height: 19, width: 19, tintColor: colors.primary, marginHorizontal: 15, marginVertical: 6 }} />

                                    </TouchableOpacity>
                                }

                                {state.FlightDetail.Signature.length < 10 &&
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

                                        <Image source={images.Offload} style={{ height: 19, width: 19, tintColor: colors.primary, marginHorizontal: 15, marginVertical: 6 }} />

                                    </TouchableOpacity>
                                }

                                {state.FlightDetail.Signature.length < 10 &&
                                    <TouchableOpacity activeOpacity={1}
                                        onPress={() => {
                                            if (SelectedBaggageType == "") {
                                                setShowAlertTitle("Please select baggage type")
                                                setShowAlert(true)
                                                return;
                                            }
                                            setShowManualLoading(true)
                                        }}
                                        style={{ paddingHorizontal: 12, borderRadius: 10, backgroundColor: colors.DotActive, paddingVertical: 4, marginLeft: 6 }}>

                                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '600', color: colors.white, }}>Manual Loading</Text>

                                    </TouchableOpacity>
                                }

                                {state.FlightDetail.Signature.length < 10 &&
                                    <TouchableOpacity activeOpacity={1} disabled={!ShowEdit} onPress={() => { Submit_click() }} style={{ paddingHorizontal: 20, borderRadius: 10, backgroundColor: colors.DotActive, paddingVertical: 4, marginLeft: 6 }}>

                                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '600', color: colors.white, }}>Submit</Text>

                                    </TouchableOpacity>
                                }

                            </View>

                        </View>

                        <View style={{ flex: 1, alignSelf: 'center', marginVertical: 10, width: screenWidth - 30, borderRadius: 6, backgroundColor: colors.grayopacity3, borderWidth: 1, borderColor: colors.InputBorder, overflow: 'hidden' }}>

                            <FlatList
                                style={{}}
                                data={TrollyNameList}
                                showsVerticalScrollIndicator={false}
                                renderItem={({ item, index }) => {
                                    return (
                                        <CollapsibleView key={item} title={item} index={index} collapsed={collapsed} CountWeight={Get_CountWeight(item)} Baggages={Get_Baggages(item)} ShowCollaped={ShowCollaped} />
                                    )
                                }} />

                        </View>

                        {
                            check_true(state.FlightDetail.BrsValidation) && BRSBagTagArray != null && BRSBagTagArray.length > 0 &&
                            <View style={{ alignSelf: 'center', marginVertical: 10, width: screenWidth - 30, borderRadius: 6, backgroundColor: colors.grayopacity, borderWidth: 1, borderColor: colors.InputBorder, }}>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', marginVertical: 2, color: colors.primary, marginLeft: 14 }}>BRS Baggages </Text>

                                <View style={{ height: 1, backgroundColor: colors.InputBorder, width: screenWidth - 30, }} />

                                <ScrollView scrollEnabled horizontal showsHorizontalScrollIndicator={false} style={{}} >

                                    <View style={{ flexDirection: "row", alignItems: 'center' }}>

                                        {BRSBagTagArray.map((item) => {
                                            return (
                                                <TouchableOpacity disabled={state.FlightDetail.Signature.length > 10} key={item.BagTagNo} activeOpacity={1} onPress={() => { Validation_for_BRS_Baggaes(item) }} style={{ marginHorizontal: 16, marginVertical: 10, }}>
                                                    <ImageBackground source={images.Bagtag} tintColor={colors.primary} resizeMode='stretch' style={{ alignItems: 'center', height: 70, width: 100, justifyContent: 'center', }} >
                                                        <Text style={{ fontSize: FontSize.Size14, marginTop: 10, fontWeight: '700', color: colors.primary, }}>{item.BagTagNo}</Text>
                                                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{item.Dest}-{item.Weight}{item.Weight == 0 || item.Weight == "" ? "" : "kg"}</Text>
                                                    </ImageBackground>
                                                </TouchableOpacity>
                                            )
                                        })}

                                    </View>

                                </ScrollView>

                            </View>}

                    </View>

                </ImageBackground>

            </View >

            {ShowScannerPopup &&
                <Scanner
                    Close={() => { setShowScannerPopup(false) }}
                    onSuccess={(e) => {
                        ScannerData(e.data);
                    }}
                />}

            {ShowManualLoading &&
                <ManualLoadingPopup
                    Close={() => { setShowManualLoading(false) }}
                    SelectedBaggageType={SelectedBagType.current}
                    setSelectedBaggageType={(val) => {
                        SelectedBagType.current = val;
                        setSelectedBaggageType(val)
                    }}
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

            {ShowCustomAlertPopup &&
                <CustomAlertpopup
                    Title={alerttitle}
                    type=""
                    Close={() => {
                        setShowCustomAlertPopup(false);
                        setAlertTitle("")
                    }}
                    onPress={() => {
                        setShowCustomAlertPopup(false);
                        setAlertTitle("")
                    }} />
            }

            {
                ShowOldValuePopup &&
                <OldValuePopup
                    Title={OldValueData}
                    onPress={() => {
                        setOldValueData({})
                        setShowOldValuePopup(false);
                    }} />
            }

            {ShowConfirmationPopup &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    Title={`You are trying to load wrong ${Check_Trolley_Pellet_Containor()} to this location, please check location and retry again`}
                    ShowOk={true}
                    Close={() => {
                        setShowConfirmationPopup(false)
                    }}
                    onPress={() => {
                        setShowConfirmationPopup(false)
                    }} />}

            {ShowAlertPopup &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    Title={`Confirm to offload selected ${OnPress_Offload != "" ? OnPress_Offload.BagtagNo : OffloadData.map(item => item.BagtagNo).join(',')} baggage.`}
                    Close={() => {
                        BaggageList.map((item) => item.Selected = false);
                        setShowAlertPopup(false);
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
                        setImagesURI([]);
                        setShowCaptureImagepopup(false);
                        setIsConfirmDisabled(true)
                        props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
                    }}
                    Confirm={() => {
                        setIsConfirmDisabled(true)
                        setShowCaptureImagepopup(false);
                        Api_call_LockImage_UnlockImage(MultipleImageArray.current, LocationNo)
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
                    }} />}

            {(ShowApiAlert && ApiAlertTitle !== "") &&
                <Alertpopup
                    Title={ApiAlertTitle}
                    Screen={"MasterSingle"}
                    Close={() => {

                        setApiAlertTitle("")
                        setShowApiAlert(false)
                    }}
                    onPress={() => {
                        setShowApiAlert(false);
                        setApiAlertTitle("");
                        refresh()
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
                    Title={ShowAlertTitle}
                    ShowOk={true}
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

        </View >
    )
}

export default connect()(Scanner_screen);
