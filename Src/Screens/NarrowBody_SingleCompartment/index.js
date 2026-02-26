import {
    ImageBackground, BackHandler, Text, TouchableOpacity,
    View, Platform, SafeAreaView, StatusBar, Dimensions, Image, PermissionsAndroid,
    RefreshControl
, useWindowDimensions} from 'react-native'
import { useRef, useEffect, useState, useCallback } from 'react'
import images from '../../Utility/Images';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import NetInfo from "@react-native-community/netinfo";

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';

import * as Action from '../../Utility/Redux/actions';
import * as Auth from '../../Utility/Apis/auth';

const {width: screenWidth} = useWindowDimensions();
const {height: screenHeight} = useWindowDimensions();

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { connect, useDispatch, useSelector } from 'react-redux';

import Const from '../../Utility/Const';
import Loader from '../Component/Loader';
import Alertpopup from '../Component/Alertpopup';
import LocationLockAlert from '../Component/LocationLockAlert';
import CaptureImageAlert from '../Component/CaptureImageAlert';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { launchCamera } from 'react-native-image-picker';
import { ScrollView } from 'react-native-gesture-handler';

import DropDown from './Components/DropDown';
import moment from 'moment';

import SQLite from 'react-native-sqlite-2';
import NotificationPopup from '../Component/NotificationPopup';
import OldValuePopup from '../Component/OldValuePopup';
let db = SQLite.openDatabase({ name: 'EreadbackDatabase.db' });

import ImagePopup from '../Component/ImagePopup';
import ZoomImagePopup from '../Component/ZoomImagePopup';
import SettingsPopup from '../Component/SettingsPopup';
import Settings from '../Component/Settings';
import CustomAlertpopup from '../Component/CustomAlertpopup';
import BRS_InformationPopup from '../Component/BRS_InformationPopup';
import ImageNotificationPopup from '../Component/ImageNotificationPopup';
import BaggageImage from '../Component/BaggageImage';
import BRSBagTagListPopup from '../Component/BRSBagTagListPopup';
import { Rolls } from '../../Utility/Rollids';
import { Decryptions, Encryptions } from '../../Utility/Encryption';
import { deleteTempFile } from '../../Utility/DeleteFile';
import ImageResizer from '@bam.tech/react-native-image-resizer';

const ITEMS_PER_PAGE = 4; // Number of items to fetch per page

const SingleCompartment = (props) => {
    const state = useSelector(state => state);
    const dispatch = useDispatch();

    const [Compartments, setCompartment] = useState(state.SelectedCompartmentIndex);
    const [RefreshOnChange, setRefreshOnChange] = useState(0);

    const dropZoneValues = useRef(null);
    const View_Selected_Location = useRef(null);

    const [ShowLoader, setShowLoader] = useState(false);

    const [ShowAlert, setShowAlert] = useState(false);
    const [ShowAlertPopup, setShowAlertPopup] = useState(false);
    const [ShowAlertTitle, setShowAlertTitle] = useState("");

    const [ShowAlertPopup2, setShowAlertPopup2] = useState(false);

    const [Selected, setSelected] = useState("");
    const [Selected_OBJ, setSelected_OBJ] = useState({});
    const [Refresh_On_Selected, setRefresh_On_Selected] = useState(0);

    const [ShowIsPermissionToUnloadPopup, setShowIsPermissionToUnloadPopup] = useState("");

    const [Reset, setReset] = useState(0);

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

    const [ShowCaptureImagepopup, setShowCaptureImagepopup] = useState(false);

    const [cameraPermission, setCameraPermission] = useState(false);

    const [dataArray, setdataArray] = useState([]);

    const [InsideOfSelectionLocation, setInsideOfSelectionLocation] = useState({});

    const [DynamicJsonData, setDynamicJsonData] = useState(state.SelectedFlight[state.SelectedCompartmentIndex])

    const TotalCount = useRef(0);
    const CurrentPage = useRef(1);
    const BaggagesArray = useRef([]);
    const MultipleImageArray = useRef([]);
    const [RefreCaptureImagePopup, setRefreCaptureImagePopup] = useState(1);

    const [BtnText, setBtnText] = useState("Edit LIR");
    const [ShowEdit, setShowEdit] = useState(false);
    const [ShowUpdate, setShowUpdate] = useState(false);
    const [showsettings, setShowSettings] = useState(false);
    const [selectedpallet, setSelectedPallet] = useState("");
    const [selectedsetting, setSelectedSetting] = useState("");
    const [ShowSettingspopup, setShowSettingspopup] = useState(false);
    const [detailsdata, setDetailsData] = useState([]);

    const [ShowApiAlert, setShowApiAlert] = useState(false);
    const [ApiAlertTitle, setApiAlertTitle] = useState("");
    const [ShowCustomAlertPopup, setShowCustomAlertPopup] = useState(false);
    const [alerttitle, setAlertTitle] = useState(false);

    const [BRSContainerRemarks, setBRSContainerRemarks] = useState("");
    const [ShowBRS_InformationPopup, setShowBRS_InformationPopup] = useState(false);

    const [NotificationList, setNotificationList] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const [refreshingapi, setRefreshingapi] = useState(false);

    const [BRSBagTagList, setBRSBagTagList] = useState("");
    const [ShowBRSBagTagListPopup, setShowBRSBagTagListPopup] = useState(false);

    const [ShowClosehold, setShowClosehold] = useState("");

    const Selected_values = useRef({});
    const BrsNumbers = useRef("");

    const OccurenceMode = useRef("F");
    const IsConfirmation = useRef(false);
    const CloseOperaionItem = useRef({});

    const [ImagesURI, setImagesURI] = useState([]); // Store multiple images

    const [isConfirmDisabled, setIsConfirmDisabled] = useState(true);

    const fetchItemsFromDatabase = (page) => {

        db.transaction((tx) => {
            tx.executeSql(
                `SELECT * FROM Baggages where FlightId = ${state.FlightId}`,
                [],
                (tx, results) => {
                    let data = [];
                    for (let i = 0; i < results.rows.length; i++) {
                        data.push(results.rows.item(i))
                    }

                    if (Rolls[state.RoleName] != "Assistant") {
                        TotalCount.current = data.length;
                        BaggagesArray.current = data;
                        setdataArray(paginationArray(data, page))
                    }

                    // Refresh Baggages view
                    setReset(new Date().getTime())
                    setRefresh_On_Selected(new Date().getTime())
                },
                (tx, error) => console.log("error")
            );
        });
    };

    // Pagination 
    const NextPage = () => {
        if (CurrentPage.current < Calculate_page()) {

            CurrentPage.current = CurrentPage.current + 1;
            setdataArray(paginationArray(BaggagesArray.current, CurrentPage.current))
            setRefreshOnChange(new Date().getTime())
        }
    }

    const BackPage = () => {
        if (CurrentPage.current > 1) {

            CurrentPage.current = CurrentPage.current - 1;
            setdataArray(paginationArray(BaggagesArray.current, CurrentPage.current))
            setRefreshOnChange(new Date().getTime())
        }
    }

    const paginationArray = (array, currentPage) => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        return array.slice(startIndex, endIndex);
    }

    const MoveElementToFirst = (element) => {

        const index = BaggagesArray.current.findIndex((item) => item.Location == element.LocationNo);
        const OBJ = BaggagesArray.current.find((item) => item.Location == element.LocationNo);

        if (index !== -1) {

            let newData = [...BaggagesArray.current];

            newData = newData.filter((item) => item.Location != element.LocationNo)

            newData.unshift(OBJ);

            BaggagesArray.current = newData;

            setdataArray(paginationArray(BaggagesArray.current, CurrentPage.current));

        }

    }

    useEffect(() => {
        setDynamicJsonData(state.SelectedFlight[state.SelectedCompartmentIndex])
        return () => {

        }
    }, [RefreshOnChange])

    useEffect(() => {
        CurrentPage.current = 1;
        setTimeout(() => {
            fetchItemsFromDatabase(CurrentPage.current);
        }, 2000);

        setShowLoader(false);
        setRefreshOnChange(new Date().getTime());

        return () => {

        }
    }, [state.SelectedCompartmentIndex, state.Refresh_all_screen])

    const setDropZone = (event) => {
        View_Selected_Location.current.measure((x, y, width, height, pageX, pageY) => {
            dropZoneValues.current = { "height": height, "width": width, "x": x, "y": y, "pageX": pageX, "pageY": pageY }
        })
    };

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            props.dispatch(Action.NetworkConnection(state.isConnected));
        });
        BackHandler.addEventListener('hardwareBackPress', handleBackButton);
        return () => {
            unsubscribe();
            BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
        }
    }, []);

    const handleBackButton = () => {
        return true;
    }

    const ToTobe = () => {
        Api_call_Load_Unload(false, Selected_OBJ.LocationNo, false);
        setShowAlertPopup(false);
    }

    const TobeToSelection = async () => {

        Api_call_Load_Unload(true, Selected);
        setShowAlertPopup2(false);

    }

    const Api_call_BRS_Load = async () => {

        try {
            setShowLoader(true);

            let Selected = Selected_OBJ.LocationNo;
            let IsLoaded = true;

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(Selected);
            let CNo = await Encryptions(state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("YYYY-MM-DD").toString());

            let request = {
                "BrsTextInput": BrsNumbers.current,
                "TrolleySource": InsideOfSelectionLocation.TrolleySource,
                "BrsTagApi": true,
                "Remarks": BRSContainerRemarks,
                "IsLoaded": IsLoaded,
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

            AsyncStorage.setItem("InProgresslocation", String(Selected))

            let responseJson = await props.dispatch(Auth.BRS_LoadConfirm(request, props, setShowLoader));

            if (responseJson.IsSuccess) {
                BrsNumbers.current = '';
                setShowAlertPopup2(false);
                setShowBRS_InformationPopup(false);

                props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));

                if (parseInt(state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo) != 5 && IsLoaded) {
                    setSelected("");
                    setBRSContainerRemarks("");
                }
                else {
                    setBRSContainerRemarks("");
                    MultipleImageArray.current = [];
                    setImagesURI([]);
                    setShowCaptureImagepopup(true);
                }
            }
            else {
                AsyncStorage.removeItem("InProgresslocation")
                setShowLoader(false);
                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }


        } catch (error) {
            setShowLoader(false);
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
            "App": "T",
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
            if (!!responseJson.ResponseMessage) {
                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }
            else {
                setShowAlertTitle("No information available for " + BrsNumber)
                setShowAlert(true)
            }
        }

    }

    const Api_call_Load_Unload = async (IsLoaded, Selected, PermissionToUnload) => {

        try {
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(Selected);
            let CNo = await Encryptions(state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);

            let request = {
                "BrsTextInput": InsideOfSelectionLocation?.TrolleySource == "LIR" ? InsideOfSelectionLocation?.Remarks : InsideOfSelectionLocation?.TrolleySource == "BRS" ? BrsNumbers.current : "",
                "TrolleySource": InsideOfSelectionLocation?.TrolleySource == undefined ? "" : InsideOfSelectionLocation.TrolleySource,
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
                "App": "T",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ECompartmentNo": CNo,
                "ELirVersion": LV,
            };

            let responseJson = await props.dispatch(Auth.Load_Unload(request, props, setShowLoader));
            if (responseJson.IsSuccess) {
                BrsNumbers.current = '';
                props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
            }
            else {
                setShowLoader(false);
                if (responseJson.ResponseMessage.includes("offload all the bags loaded in")) {
                    setShowIsPermissionToUnloadPopup(responseJson.ResponseMessage);
                }
                else {
                    setShowAlertTitle(responseJson.ResponseMessage)
                    setShowAlert(true)
                }
            }

        } catch (error) {

        }

    }

    const Api_call_LockImage_UnlockImage = async (image, Selected) => {

        try {
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(Selected);
            let CNo = await Encryptions(state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);

            const formData = new FormData();

            formData.append("BagtagNo", "");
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
                MultipleImageArray.current = [];
                ImagesURI.forEach((img) => {
                    deleteTempFile(img.uri);
                });

                setImagesURI([]);
                props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));

            }
            else {
                MultipleImageArray.current = [];
                ImagesURI.forEach((img) => {
                    deleteTempFile(img.uri);
                });
                setImagesURI([]);
                setShowLoader(false);
                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }

            setConfirmationAlertData({});
            setSelected("");

        } catch (error) {
            ImagesURI.forEach((img) => {
                deleteTempFile(img.uri);
            });
            MultipleImageArray.current = [];
            setImagesURI([]);
            setShowLoader(false);
        }

    }

    const Api_call_NoFitComfirm = async (NoFitConfirm, image, Selected) => {

        try {
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(Selected);
            let CNo = await Encryptions(state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);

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
                "App": "T",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ECompartmentNo": CNo,
                "ELirVersion": LV,

            };

            let responseJson = await props.dispatch(Auth.NoFitComfirm_Image(request, props, setShowLoader));

            if (responseJson.IsSuccess) {
                props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));

                setConfirmationAlertData({});
                setSelected("");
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

    const Select = (value) => {

        if (state.FlightDetail.Signature.length > 10) {
            return;
        }

        if (Selected == value.LocationNo) {
            setSelected("");
            setSelected_OBJ({});
        }
        else {
            if (Rolls[state.RoleName] == "Assistant" && parseInt(value.CompartmentNo) == 5) {
                console.log("Assistant can't open cpt 5");
            }
            else if (check_true(value.IsLocked) && value.LocationImage.length > 10) {
                setIsLocked(true);
            }
            else if (Rolls[state.RoleName] != "Assistant" && value.Remarks.length > 2 && check_false(value.IsOperationClose)) {
                setSelected_OBJ(value)
                setSelected(value.LocationNo);
                CurrentPage.current = 1;
                MoveElementToFirst(value);
                setIsLocked(false);
            }
            else if ((Rolls[state.RoleName] != "Assistant" && value.Remarks.length > 2 && check_true(value.IsOperationClose) && String(value.LocationImage) == "0" && check_true(state.FlightDetail.IsCpt5Iamge)) || (Rolls[state.RoleName] != "Assistant" && (value.Remarks.toLowerCase() == "x" || value.Remarks.toLowerCase() == "n") && check_true(value.NoFitConfirm) && String(value.LocationImage) == "0" && check_true(state.FlightDetail.IsCpt5Iamge))) {
                setSelected_OBJ(value);
                setConfirmationAlertData(value);
                setSelected(value.LocationNo);
                setIsLocked(false);
                MultipleImageArray.current = [];
                setImagesURI([]);
                setShowCaptureImagepopup(true);
            }
        }

        setReset(new Date().getTime());
        setRefresh_On_Selected(new Date().getTime());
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
        }
    };

    const Open_Camera = () => {

        const options = {
            mediaType: 'photo',
            includeBase64: false,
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

            MultipleImageArray.current.push({ "ImageContent": result.name, "ImageStatus": 0, "ImageID": 0, "LockStatus": 1 })
            setRefreCaptureImagePopup(new Date().getTime())
            setIsConfirmDisabled(false);
            setShowLoader(false);

        } catch (error) {
            console.error('WebP conversion failed');
        }
    };

    const Get_Images = async (value) => {

        try {
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LNo = await Encryptions(value.LocationNo);
            let CNo = await Encryptions(state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);

            let request = {
                "LocationNo": LNo,
                "BagtagNo": "",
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

                setSelected(value.LocationNo);
                setSelected_OBJ(value);
                MultipleImageArray.current = responseJson.Images;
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

    const Delete_SelectedImage = (inde) => {

        let filter = inde.filter((item) => !item.selected);

        MultipleImageArray.current = filter;
        setRefreCaptureImagePopup(new Date().getTime())
        setIsConfirmDisabled(false)
    }

    // For change compartment 
    const NextCompartment = () => {

        if (Compartments < state.SelectedFlight.length - 1) {
            setCompartment(state.SelectedCompartmentIndex + 1)
            setSelected("")
            props.dispatch(Action.SetSelectedCompartment(state.SelectedCompartmentIndex + 1))
            setRefreshOnChange(new Date().getTime())
        }
    }

    const BackCompartment = () => {

        if (Compartments > 0) {
            setCompartment(state.SelectedCompartmentIndex - 1)
            setSelected("")
            props.dispatch(Action.SetSelectedCompartment(state.SelectedCompartmentIndex - 1))
            setRefreshOnChange(new Date().getTime())
        }
    }


    // Check oldValue
    const OldValue = (item) => {

        let flag = false;

        if (item.OldValue != null && item.OldValue != "" && item.OldValue != item.Remarks) {
            flag = true;
        }

        return flag;
    }

    const Calculate_page = () => {
        let total = parseInt(TotalCount.current) / ITEMS_PER_PAGE;

        if (total > parseInt(total)) {
            total = parseInt(total) + 1;
        }

        return total;
    }

    const check_false = (Value) => {
        return String(Value).toLowerCase() === "false";
    }

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    const ShowInfoAlert = (value) => {
        setOldValueData(value)
        setShowOldValuePopup(true);
    }

    const Check_Trolley_Pellet_Containor = () => {
        return "trolley";
    }

    const ClickOn_CameraIcon = (value) => {
        Get_Images(value);
    }

    const onEditClick = () => {

        Select({

            CompartmentNo: "5",
            ContainerNo: "",
            Destination: "",
            FinalStatusBy: null,
            FinalStatusOn: null,
            IsLoaded: false,
            IsLocked: false,
            LoadingStatus: "",
            Location: null,
            LocationID: 0,
            LocationImage: "",
            LocationNo: Selected,
            NoFitConfirm: false,
            OldValue: "",
            Pieces: 0,
            Remarks: "",
            Type: "",
            UpdatedOn: "",
            Weight: 0

        })

        if (BtnText == "Edit LIR") {
            props.dispatch(Action.SetEdit_LIR(true))
            AsyncStorage.setItem("Edit_LIR", "true")
            setBtnText("Cancel LIR")
            setShowEdit(true)
            setShowUpdate(true)
        }
        else {
            RollbackChanges()
        }
    }

    const onUpdateClick = () => {
        SubmitChanges()
    }

    const SubmitChanges = async () => {

        setShowLoader(true);

        let Id = await Encryptions(state.FlightId);
        let LV = await Encryptions(state.FlightDetail.LirVersion);
        let FN = await Encryptions(state.FlightDetail.FlightNo);
        let FD = await Encryptions(state.FlightDetail.FlightDate);

        let request = {
            "Action": "Commit",
            "FlightNo": FN,
            "FlightDate": FD,
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "T",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LV
        };

        props.dispatch(Auth.ControllerOperationSubmit(request, props, setShowLoader, onSuccess, setShowAlert, setShowAlertTitle));
    }

    const onSuccess = () => {
        setShowUpdate(false)
        props.dispatch(Action.SetEdit_LIR(false))
        AsyncStorage.removeItem("Edit_LIR")
        props.dispatch(Action.SetSubmitFlag(true))
        props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));

        if (BtnText == "Cancel LIR") {
            setBtnText("Edit LIR")
            setShowEdit(false)

        }

    }

    const RollbackChanges = async () => {

        setShowLoader(true);

        let Id = await Encryptions(state.FlightId);
        let LV = await Encryptions(state.FlightDetail.LirVersion);
        let FN = await Encryptions(state.FlightDetail.FlightNo);
        let FD = await Encryptions(state.FlightDetail.FlightDate);

        let request = {
            "Action": "RollBack",
            "FlightNo": FN,
            "FlightDate": FD,
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "T",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LV
        };

        props.dispatch(Auth.ControllerOperationSubmit(request, props, setShowLoader, onSuccess, setShowAlert, setShowAlertTitle));
    }


    const ShowConfirmationAlert = (flag, value) => {
        setShowConfirmationAlertPopup(true);
        setConfirmationAlertData(value);
    }

    const refresh = () => {
        props.dispatch(Action.SetRefresh_local_data_array(new Date().getTime()));

    }

    const checkEdit = (type) => {

        if (type == "FlightView" && !ShowEdit) {
            props.navigation.navigate('NarrowBody_FlightView')
        }
        else if (type == "AllCompartments" && !ShowEdit) {
            props.navigation.navigate("NarrowBody_AllCompartment")
        }
        else {
            setAlertTitle("You Have Unsubmitted Changes, Please Update or Rollback Your Changes First")
            setShowCustomAlertPopup(true)
        }

    }

    const Navigate_to_Scanner_screen = (item) => {
        props.dispatch(Action.SetLocation_details(item));
        props.navigation.navigate("Scanner_screen");
    }

    const Get_BRSBagTagList = async (item) => {
        try {

            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(item.LocationNo);
            let CNo = await Encryptions(item.CompartmentNo);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);

            let request = {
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
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(Selected_values.current.LocationNo);
            let CNo = await Encryptions(Selected_values.current.CompartmentNo);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("YYYY-MM-DD").toString());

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
                "App": "T",
                "AppVersion": Const.Appversion,
                "EFlightID": Id,
                "ELirVersion": LV,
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
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(item.LocationNo);
            let CNo = await Encryptions(state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);

            let request = {
                "OccurenceMode": OccurenceMode.current,
                "IsConfirmation": IsConfirmation.current,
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

            let responseJson = await props.dispatch(Auth.OperationClose(request, props, setShowLoader));

            if (responseJson.IsSuccess) {
                setShowClosehold("");
                IsConfirmation.current = false;
                OccurenceMode.current = "F";

                setSelected("");
                setSelected_OBJ({});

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

    }

    const GetNotificationList = async (setloader) => {
        setloader(true);

        let Id = await Encryptions(state.FlightId);
        let LV = await Encryptions(state.FlightDetail.LirVersion);

        let request = {
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "T",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LV
        };

        let responseJson = await props.dispatch(Auth.GetFlightUserNotifications(request, props, setloader));
        if (responseJson.IsSuccess && (responseJson.ObjFlightUserNotifications != null || responseJson.ObjFlightUserNotifications.length != 0)) {
            setloader(false);
            setNotificationList(responseJson.ObjFlightUserNotifications);
            dispatch(Action.Set_ImageNotificationMessage("Notification"));
        }
        else {
            setloader(false);
            setShowAlertTitle("Not found notification");
            setShowAlert(true);
        }

    }

    const ReadNotification = async (item) => {

        dispatch(Action.Set_ImageNotificationMessage(""));
        dispatch(Action.Set_ShowNotificationDot(false));

        if (item.IsRead) {
            NavigateOnNotification(item);
            return;
        }

        setShowLoader(true);

        let Id = await Encryptions(state.FlightId);
        let LV = await Encryptions(state.FlightDetail.LirVersion);

        let request = {
            "NotificationID": item.NotificationID,
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "T",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LV
        };

        let responseJson = await props.dispatch(Auth.UpdateFlightUserNotifications(request, props, setShowLoader));
        if (responseJson.IsSuccess) {
            setShowLoader(false);
            NavigateOnNotification(item)
        }
        else {
            setShowLoader(false);
            setShowAlertTitle(responseJson.ResponseMessage);
            setShowAlert(true);
        }
    }

    const NavigateOnNotification = (item) => {
        dispatch(Action.SetSelectedCompartment(item.CompartmentNo - 1));
    }

    const onRefresh = () => {
        GetNotificationList(setRefreshing);
    }

    const Override_api = async (item) => {

        try {
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LNo = await Encryptions(item.LocationNo);
            let CNo = await Encryptions(item.CompartmentNo);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);
            let LV = await Encryptions(state.FlightDetail.LirVersion);

            const request = {
                "UserName": await AsyncStorage.getItem("UserId"),
                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                "App": "T",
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
                    <StatusBar hidden={true} barStyle='dark-content' backgroundColor={colors.white} animated={true} />
                </SafeAreaView>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false} contentContainerStyle={{ flex: 1, justifyContent: 'center', alignItems: 'center', }}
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

                            <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                <TouchableOpacity activeOpacity={0.8} onPress={() => { checkEdit("FlightView") }} style={{ flexDirection: 'row', alignItems: 'center', zIndex: 0 }} >

                                    <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, marginRight: 5 }} />

                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.primary, marginTop: -1.5 }}>Flight View</Text>

                                </TouchableOpacity>

                                {state.ShowNotificationImage &&
                                    <TouchableOpacity activeOpacity={1} onPress={() => { GetNotificationList(setShowLoader) }} style={{ padding: 6, marginLeft: 8, zIndex: 0 }}>

                                        <MaterialCommunityIcons name='bell' size={FontSize.Size20} color={colors.DotActive} />

                                        {state.ShownotificationDot && <View style={{ height: 10, width: 10, borderRadius: 5, backgroundColor: colors.PartialReadback, position: 'absolute', top: 5, right: 5, zIndex: 2 }} />}

                                    </TouchableOpacity>
                                }

                            </View>

                            <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                <TouchableOpacity activeOpacity={0.8} onPress={() => { NextCompartment() }} style={{ height: 28, width: 28, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: Compartments > 0 && Compartments == state.SelectedFlight.length - 1 ? colors.grayopacity3 : colors.DotActive, borderWidth: 1, borderColor: colors.InputBorder }}>

                                    <MaterialIcons name='arrow-back-ios' style={{ marginLeft: 5, fontSize: FontSize.Size14, color: Compartments > 0 && Compartments == state.SelectedFlight.length - 1 ? colors.BackArrow : colors.white }} />

                                </TouchableOpacity>

                                <View style={{ height: 28, paddingHorizontal: 60, borderRadius: 5, marginHorizontal: 10, backgroundColor: colors.grayopacity3, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: colors.InputBorder }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>HOLD {state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo}</Text>

                                </View>

                                <TouchableOpacity activeOpacity={0.8} onPress={() => { BackCompartment() }} style={{ height: 28, width: 28, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: Compartments < state.SelectedFlight.length - 1 && Compartments == 0 ? colors.grayopacity3 : colors.DotActive, borderWidth: 1, borderColor: colors.InputBorder }}>

                                    <MaterialIcons name='arrow-back-ios' style={{ marginRight: 5, fontSize: FontSize.Size14, color: Compartments < state.SelectedFlight.length - 1 && Compartments == 0 ? colors.BackArrow : colors.white, transform: [{ rotate: '180deg' }] }} />

                                </TouchableOpacity>

                            </View>


                            <View style={{ flexDirection: 'row', marginTop: 0, alignItems: 'center' }}>

                                {Rolls[state.RoleName] == "Master" && state.FlightDetail.Signature.length < 10 &&
                                    <>
                                        <TouchableOpacity activeOpacity={1} onPress={() => { onEditClick() }} style={{ paddingHorizontal: 10, borderRadius: 10, backgroundColor: colors.DotActive, paddingVertical: 4, position: 'absolute', marginLeft: ShowUpdate ? -220 : -90 }}>

                                            <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', color: colors.white, }}>{BtnText}</Text>

                                        </TouchableOpacity>

                                        {(ShowUpdate) &&
                                            <TouchableOpacity activeOpacity={1} onPress={() => { onUpdateClick() }} style={{ paddingHorizontal: 10, borderRadius: 10, backgroundColor: colors.DotActive, paddingVertical: 4, position: 'absolute', marginLeft: -100 }}>

                                                <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', color: colors.white, }}>{"Update LIR"}</Text>

                                            </TouchableOpacity>
                                        }
                                    </>
                                }
                                <TouchableOpacity activeOpacity={1} onPress={() => { checkEdit("AllCompartments") }} style={{ marginLeft: 20, paddingVertical: 5 }}>

                                    <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', textDecorationLine: 'underline', color: colors.DotActive, }}>All Holds</Text>

                                </TouchableOpacity>
                            </View>

                        </View>

                        <View key={RefreshOnChange} style={{ width: screenWidth - 30, marginTop: 10, alignSelf: 'center', height: '50%', }}>

                            <View style={{ width: '100%', height: '10%', alignItems: 'center', flexDirection: 'row' }}>

                                {
                                    check_true(DynamicJsonData.IsShowDoor) && DynamicJsonData.VAlign == "T" &&

                                    <View style={{ height: '100%', width: DynamicJsonData.DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: DynamicJsonData.LeftMargin + "%" }}>

                                        <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                        <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                    </View>

                                }

                            </View>

                            <View style={{ width: '100%', height: '70%', marginTop: check_true(DynamicJsonData.IsShowDoor) && DynamicJsonData.VAlign == "T" ? 2 : 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0)' }}>

                                {
                                    DynamicJsonData.Locations.map((item, index) => {
                                        return (

                                            <View key={index} style={{ height: '100%', width: (screenWidth - 30) / DynamicJsonData.NoOfColumns }}>

                                                {
                                                    item.RowArray == undefined ?
                                                        <TouchableOpacity key={item.LocationNo} activeOpacity={1} onPress={() => { !ShowEdit && Select(item) }} style={{ height: '100%', width: '100%', borderRadius: 5, backgroundColor: Selected == item.LocationNo ? colors.SelectedHighlight : check_false(item.IsOperationClose) ? check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Light_Yellow : colors.Locking_SeatBG, borderWidth: Selected == item.LocationNo ? 2 : OldValue(item) ? 1.5 : 1, borderColor: Selected == item.LocationNo ? colors.red : OldValue(item) ? colors.FinalReadback : colors.InputBorder, }} >

                                                            <Text style={{ position: 'absolute', top: 2, left: 2, zIndex: 1, fontSize: FontSize.Size15, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>

                                                            <View onStartShouldSetResponder={() => true} style={{ justifyContent: 'center', alignItems: 'center', flex: 1, alignSelf: 'center', width: '40%' }}>

                                                                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ justifyContent: 'center', alignItems: 'center', alignSelf: 'center', flexGrow: 1, }} >

                                                                    {
                                                                        item.Remarks.length == 1 ?
                                                                            <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                                            :
                                                                            <Text onPress={() => { !ShowEdit && Select(item) }} style={{ fontSize: FontSize.Size17, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                                    }

                                                                </ScrollView>

                                                            </View>

                                                            <View style={{ flexDirection: 'row', width: '90%', justifyContent: 'space-between', alignItems: 'center', position: 'absolute', top: 3, right: 5, zIndex: 1, }}>

                                                                <View>

                                                                    {
                                                                        Rolls[state.RoleName] == "Assistant" ? null : state.FlightDetail.Signature.length > 10 ? null :
                                                                            < TouchableOpacity activeOpacity={1} onPress={() => {
                                                                                setSelected_OBJ(item);
                                                                                setShowAlertPopup(true)
                                                                            }} style={{}}>
                                                                                {
                                                                                    check_true(item.IsLoaded) &&
                                                                                    <Image source={images.Offload} style={{ height: 17, width: 17, tintColor: colors.BackArrow, marginHorizontal: 15, marginVertical: 10 }} />
                                                                                }
                                                                            </TouchableOpacity>}

                                                                </View>

                                                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                                                    {
                                                                        (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" && check_false(item.BOverride) &&
                                                                        <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(item) }} style={{ paddingVertical: 5 }}>
                                                                            <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                                        </TouchableOpacity>
                                                                    }

                                                                    {ShowEdit &&
                                                                        (item.Remarks.length > 0) &&
                                                                        <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                            setSelectedPallet(item.LocationNo);
                                                                            setShowSettings(true)
                                                                        }} style={{ alignSelf: 'flex-start' }}>
                                                                            <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 0 }} />
                                                                        </TouchableOpacity>
                                                                    }

                                                                </View>

                                                            </View>

                                                            {item.Remarks.length > 1 &&
                                                                <View style={{ flexDirection: 'row', position: 'absolute', bottom: 5, left: 5, zIndex: 1, alignItems: 'center', }}>

                                                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '500', color: colors.black, }}>Loaded {item.BagTagCount}pcs</Text>

                                                                </View>}

                                                            <View style={{ flexDirection: 'row', position: 'absolute', bottom: 0, right: 0, zIndex: 1, alignItems: 'center', }}>

                                                                {
                                                                    check_false(item.IsOperationClose) && item.Remarks.length > 1 && check_true(item.IsLoaded) &&
                                                                    <TouchableOpacity activeOpacity={1} onPress={() => { Operation_Close(item) }} style={{ paddingHorizontal: 10, paddingVertical: 5, }}>

                                                                        <MaterialCommunityIcons name='check-bold' size={FontSize.Size22} color={colors.black} />

                                                                    </TouchableOpacity>
                                                                }

                                                                {
                                                                    check_true(state.FlightDetail.BrsValidation) && check_true(item.IsLoaded) &&
                                                                    <BaggageImage onPress={() => { Get_BRSBagTagList(item) }} />
                                                                }

                                                                {
                                                                    OldValue(item) &&
                                                                    <TouchableOpacity onPress={() => { ShowInfoAlert(item) }} activeOpacity={0.9} style={{ paddingHorizontal: 10, paddingVertical: 5, justifyContent: 'center', alignItems: 'center', marginRight: 5 }}>
                                                                        <Entypo name='info-with-circle' size={FontSize.Size18} color={colors.black} />
                                                                    </TouchableOpacity>
                                                                }

                                                                {Rolls[state.RoleName] == "Master" && !["N", "X"].includes(item.Remarks.toUpperCase()) &&
                                                                    <TouchableOpacity activeOpacity={1} onPress={() => { Navigate_to_Scanner_screen(item) }} style={{ paddingHorizontal: 10, paddingVertical: 5, justifyContent: 'center', alignItems: 'center', }}>
                                                                        <Image source={images.Mobile_Scan} style={{ height: 26, width: 26, tintColor: colors.BackArrow, }} />
                                                                    </TouchableOpacity>
                                                                }
                                                            </View>

                                                            {
                                                                (item.Remarks.toLowerCase() == "x" || item.Remarks.toLowerCase() == "n") && state.FlightDetail.Signature.length < 5 ?
                                                                    check_false(item.NoFitConfirm) ?
                                                                        <TouchableOpacity onPress={() => { ShowConfirmationAlert(true, item) }} activeOpacity={1} style={{ padding: 8, position: 'absolute', zIndex: 1, alignSelf: 'center', bottom: 0 }}>
                                                                            <AntDesign name='checkcircle' size={FontSize.Size19} color={colors.black} />
                                                                        </TouchableOpacity>
                                                                        :
                                                                        <TouchableOpacity onPress={() => { ShowConfirmationAlert(false, item) }} activeOpacity={1} style={{ padding: 8, position: 'absolute', zIndex: 1, alignSelf: 'center', bottom: 0 }}>
                                                                            <AntDesign name='closecircle' size={FontSize.Size19} color={colors.black} />
                                                                        </TouchableOpacity>
                                                                    : null
                                                            }

                                                        </TouchableOpacity>
                                                        :
                                                        item.RowArray.map((item, index) => {
                                                            return (
                                                                <TouchableOpacity key={item.LocationNo} activeOpacity={1} onPress={() => { Select(item) }} style={{ height: '50%', width: '100%', borderTopLeftRadius: index == 0 ? 5 : 0, borderTopRightRadius: index == 0 ? 5 : 0, borderBottomLeftRadius: index == 1 ? 5 : 0, borderBottomRightRadius: index == 1 ? 5 : 0, backgroundColor: Selected == item.LocationNo ? colors.SelectedHighlight : check_false(item.IsLoaded) ? check_true(item.NoFitConfirm) ? colors.Locking_SeatBG : colors.LockingBG : colors.Locking_SeatBG, borderWidth: Selected == item.LocationNo ? 2 : OldValue(item) ? 1.5 : 1, borderColor: Selected == item.LocationNo ? colors.red : OldValue(item) ? colors.FinalReadback : colors.InputBorder, }}>

                                                                    {
                                                                        index == 0 &&
                                                                        <Text style={{ position: 'absolute', top: 2, left: 2, zIndex: 1, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                                    }

                                                                    <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1, alignSelf: 'center', width: '40%' }}>

                                                                        {
                                                                            item.Remarks.length == 1 ?
                                                                                <Text style={{ fontSize: FontSize.Size35, fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>
                                                                                :
                                                                                <Text style={{ fontSize: FontSize.Size15, fontWeight: '400', textAlign: 'center', color: colors.black, }}>{item.Remarks}</Text>
                                                                        }

                                                                    </View>

                                                                    <View style={{ flexDirection: 'row', width: '90%', justifyContent: 'space-between', alignItems: 'center', position: 'absolute', top: 3, right: 5, zIndex: 1, }}>

                                                                        <View>

                                                                            {
                                                                                Rolls[state.RoleName] == "Assistant" ? null : state.FlightDetail.Signature.length > 10 ? null :
                                                                                    <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                                        setSelected_OBJ(item);
                                                                                        setShowAlertPopup(true)
                                                                                    }} style={{}}>
                                                                                        {
                                                                                            check_true(item.IsLoaded) &&
                                                                                            <Image source={images.Offload} style={{ height: 17, width: 17, tintColor: colors.BackArrow, marginHorizontal: 15, marginVertical: 10 }} />
                                                                                        }
                                                                                    </TouchableOpacity>
                                                                            }

                                                                        </View>

                                                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                                                            {
                                                                                (check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && item.LocationImage != "0" && check_false(item.BOverride) &&
                                                                                <TouchableOpacity activeOpacity={1} onPress={() => { ClickOn_CameraIcon(item) }} style={{ paddingVertical: 0 }}>
                                                                                    <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginLeft: 10 }} />
                                                                                </TouchableOpacity>
                                                                            }

                                                                            {ShowEdit &&
                                                                                (item.Remarks.length > 0) &&
                                                                                <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                                    setSelectedPallet(item.LocationNo);
                                                                                    setShowSettings(true)
                                                                                }} style={{ alignSelf: 'flex-start' }}>
                                                                                    <FontAwesome name='pencil' style={{ fontSize: FontSize.Size18, color: colors.BackArrow, marginHorizontal: 15, marginVertical: 0 }} />
                                                                                </TouchableOpacity>
                                                                            }

                                                                        </View>

                                                                    </View>

                                                                    {item.Remarks.length > 1 &&
                                                                        <View style={{ flexDirection: 'row', position: 'absolute', bottom: 5, left: 5, zIndex: 1, alignItems: 'center', }}>

                                                                            <Text style={{ fontSize: FontSize.Size15, fontWeight: '500', color: colors.black, }}>Loaded {item.BagTagCount}pcs</Text>

                                                                        </View>}

                                                                    <View style={{ flexDirection: 'row', position: 'absolute', bottom: 0, right: 0, zIndex: 1, alignItems: 'center', }}>

                                                                        {
                                                                            OldValue(item) &&
                                                                            <TouchableOpacity onPress={() => { ShowInfoAlert(item) }} activeOpacity={0.9} style={{ paddingHorizontal: 10, paddingVertical: 4, justifyContent: 'center', alignItems: 'center', }}>
                                                                                <Entypo name='info-with-circle' size={FontSize.Size18} color={colors.black} />
                                                                            </TouchableOpacity>
                                                                        }

                                                                        {Rolls[state.RoleName] == "Master" && !["N", "X"].includes(item.Remarks.toUpperCase()) &&
                                                                            <TouchableOpacity activeOpacity={1} onPress={() => { Navigate_to_Scanner_screen(item) }} style={{ paddingHorizontal: 10, paddingVertical: 4, justifyContent: 'center', alignItems: 'center', }}>
                                                                                <Image source={images.Mobile_Scan} style={{ height: 26, width: 26, tintColor: colors.BackArrow, }} />
                                                                            </TouchableOpacity>
                                                                        }

                                                                    </View>

                                                                    {
                                                                        index == 1 &&
                                                                        <Text style={{ position: 'absolute', bottom: 2, left: 2, zIndex: 1, fontSize: FontSize.Size11, color: colors.black, fontWeight: '400', }}>{item.LocationNo}</Text>
                                                                    }

                                                                    {
                                                                        (item.Remarks.toLowerCase() == "x" || item.Remarks.toLowerCase() == "n") && state.FlightDetail.Signature.length < 5 ?
                                                                            check_false(item.NoFitConfirm) ?
                                                                                <TouchableOpacity onPress={() => { ShowConfirmationAlert(true, item) }} activeOpacity={1} style={{ padding: 8, position: 'absolute', zIndex: 1, alignSelf: 'center', bottom: 0 }}>
                                                                                    <AntDesign name='checkcircle' size={FontSize.Size19} color={colors.black} />
                                                                                </TouchableOpacity>
                                                                                :
                                                                                <TouchableOpacity onPress={() => { ShowConfirmationAlert(false, item) }} activeOpacity={1} style={{ padding: 8, position: 'absolute', zIndex: 1, alignSelf: 'center', bottom: 0 }}>
                                                                                    <AntDesign name='closecircle' size={FontSize.Size19} color={colors.black} />
                                                                                </TouchableOpacity>
                                                                            : null
                                                                    }

                                                                </TouchableOpacity>
                                                            )
                                                        })
                                                }

                                            </View>
                                        )
                                    })
                                }

                            </View >

                            <View style={{ width: '100%', height: '10%', alignItems: 'center', flexDirection: 'row' }}>

                                {
                                    check_true(DynamicJsonData.IsShowDoor) && DynamicJsonData.VAlign == "B" &&

                                    <View style={{ height: '100%', marginTop: 2, width: DynamicJsonData.DoorWidth + "%", backgroundColor: colors.LockingBG, borderRadius: 5, borderWidth: 1, flexDirection: 'row', borderColor: colors.InputBorder, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, marginLeft: DynamicJsonData.LeftMargin + "%" }}>

                                        <Image source={images.Door} style={{ height: 15, width: 10, }} />

                                        <Text style={{ fontSize: FontSize.Size12, marginLeft: 5, color: colors.black, fontWeight: '700', }}>DOOR</Text>

                                    </View>

                                }

                            </View>

                        </View>

                        <View style={{ flex: 1, marginHorizontal: 12, marginBottom: 5, marginTop: -14, }}>

                            <View style={{ width: '100%', flex: 1, flexDirection: 'row', }}>

                                <View style={{ flex: 1, borderTopLeftRadius: 10, borderBottomLeftRadius: 10, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: colors.LockingBG, }}>

                                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

                                        <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', marginTop: 2, color: colors.primary, marginLeft: 14 }}>To Be Loaded </Text>

                                        <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                            <TouchableOpacity activeOpacity={0.8} onPress={() => { BackPage() }} style={{ height: 25, width: 28, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: CurrentPage.current > 1 ? colors.DotActive : colors.grayopacity3, borderWidth: 1, borderColor: colors.InputBorder }}>

                                                <MaterialIcons name='arrow-back-ios' style={{ marginLeft: 5, fontSize: FontSize.Size14, color: CurrentPage.current > 1 ? colors.white : colors.BackArrow }} />

                                            </TouchableOpacity>

                                            <View style={{ height: 25, paddingHorizontal: 20, borderRadius: 5, marginHorizontal: 10, justifyContent: 'center', alignItems: 'center', }}>

                                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{CurrentPage.current} of {Calculate_page()}</Text>

                                            </View>

                                            <TouchableOpacity activeOpacity={0.8} onPress={() => { NextPage() }} style={{ height: 25, width: 28, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: CurrentPage.current < Calculate_page() ? colors.DotActive : colors.grayopacity3, borderWidth: 1, borderColor: colors.InputBorder }}>

                                                <MaterialIcons name='arrow-back-ios' style={{ marginRight: 5, fontSize: FontSize.Size14, color: CurrentPage.current < Calculate_page() ? colors.white : colors.BackArrow, transform: [{ rotate: '180deg' }] }} />

                                            </TouchableOpacity>

                                        </View>

                                    </View>


                                    <View style={{ marginTop: 0, width: '100%', height: 1, backgroundColor: colors.InputBorder }} />

                                    <View key={Refresh_On_Selected} style={{ flex: 1, flexDirection: 'row', zIndex: 9999, alignItems: 'center', }}>

                                        {state.FlightDetail.Signature.length < 10 &&
                                            dataArray.map((item, index) =>
                                                <DropDown
                                                    key={index}
                                                    item={item}
                                                    Reset={Reset}
                                                    Selected={Selected}
                                                    dropZoneValues={dropZoneValues}
                                                    InsideOfSelectionLocation={(items) => {

                                                        if (Selected == "") {
                                                            setShowAlertTitle("Please select Location for loading.");
                                                            setShowAlert(true);
                                                        }
                                                        else {
                                                            setInsideOfSelectionLocation(items);
                                                            setShowAlertPopup2(true);
                                                        }

                                                    }} />
                                            )
                                        }

                                    </View>

                                </View>

                                <View style={{ width: 200, zIndex: -1, borderBottomRightRadius: 10, borderTopRightRadius: 10, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: colors.LockingBG, }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', marginTop: 3, color: colors.primary, marginLeft: 10 }}>Selected Location</Text>

                                    <View style={{ marginTop: 3, width: '100%', height: 1, backgroundColor: colors.InputBorder }} />

                                    <View ref={View_Selected_Location} onLayout={setDropZone} style={{ flex: 1, zIndex: 0, justifyContent: 'center', alignItems: 'center' }}>

                                        <View style={{ height: '80%', width: '50%', borderStyle: 'dashed', borderRadius: 10, borderWidth: 1, borderColor: colors.Selected_LocationBorder, justifyContent: 'center', alignItems: 'center' }}>

                                            <Text style={{ fontSize: FontSize.Size18, color: colors.Selected_Location_Text, fontWeight: '700' }}>{Selected}</Text>

                                            <Text style={{ fontSize: FontSize.Size13, color: colors.Selected_Location_Text, fontWeight: '700' }}>{"Drag & Drop"}</Text>

                                            <Text style={{ fontSize: FontSize.Size20, marginTop: -5, color: colors.Selected_Location_Text, fontWeight: '700' }}>{"HERE"}</Text>

                                        </View>

                                    </View>

                                </View>

                            </View>

                        </View>

                    </View>

                </ImageBackground>

            </ScrollView >

            {showsettings &&
                <Settings setdata={setDetailsData} close={() => { setShowSettings(false) }} selectedpallet={selectedpallet}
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
                    data={detailsdata}
                    selectedindex={selectedsetting}
                    selectedpallet={selectedpallet}
                    onPress={() => { }}
                    navigation={props.navigation}
                    setShowApiAlert={(item) => setShowApiAlert(item)}
                    setApiAlertTitle={(item) => setApiAlertTitle(item)}
                />

            }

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

            {ShowConfirmationPopup &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    Title={`You are trying to load wrong ${Check_Trolley_Pellet_Containor()} to this location, please check location and retry again`}
                    ShowOk={true}
                    Close={() => {
                        setReset(new Date().getTime())
                        setRefresh_On_Selected(new Date().getTime())
                        setInsideOfSelectionLocation({});
                        setShowConfirmationPopup(false)
                    }}
                    onPress={() => {
                        setInsideOfSelectionLocation({});
                        setReset(new Date().getTime())
                        setRefresh_On_Selected(new Date().getTime())
                        setShowConfirmationPopup(false)
                    }} />}

            {ShowAlertPopup &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    Title={`${Selected_OBJ.Remarks.length > 60 ? Selected_OBJ.Remarks.slice(0, 60) + "..." : Selected_OBJ.Remarks} is being offloaded.`}
                    Close={() => {
                        setShowAlertPopup(false);
                        setSelected_OBJ({})
                    }}
                    onPress={() => { ToTobe() }} />}

            {ShowIsPermissionToUnloadPopup != "" &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    Title={ShowIsPermissionToUnloadPopup}
                    Close={() => {
                        setShowIsPermissionToUnloadPopup("");
                        setSelected_OBJ({});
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

                    Title={`${InsideOfSelectionLocation?.Remarks} is being loaded into HOLD ${state.SelectedFlight[state.SelectedCompartmentIndex].CompartmentNo}.`}

                    InsideOfSelectionLocation={InsideOfSelectionLocation}
                    Close={() => {
                        setShowAlertPopup2(false);
                        setReset(new Date().getTime());
                        setRefresh_On_Selected(new Date().getTime())
                    }}
                    onPress={(Number) => {
                        BrsNumbers.current = Number;
                        TobeToSelection()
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
                    Close={() => {
                        setShowBRS_InformationPopup(false);
                        setReset(new Date().getTime());
                        setRefresh_On_Selected(new Date().getTime())
                    }}
                    onPress={() => {
                        Api_call_BRS_Load()
                    }}
                    Old={() => {
                        Api_call_Load_Unload(true, Selected_OBJ.LocationNo);
                        setShowBRS_InformationPopup(false)
                    }}
                />
            }

            {ShowLocationLockpopup &&
                <LocationLockAlert
                    Title={IsLocked ? `Unlock Location` : `Lock Location`}
                    Message={IsLocked ? `Click confirm to unlock location` : `Click confirm to lock location`}
                    Close={() => {
                        setSelected("");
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
                    Title={ConfirmationAlertData.NoFitConfirm != undefined ? ConfirmationAlertData.LocationNo + ` Location & Hold ${ConfirmationAlertData.CompartmentNo}` : Selected + ` Location & Hold ${Selected_OBJ.CompartmentNo}`}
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
                        setSelected("");
                        setIsConfirmDisabled(true)
                        setImagesURI([]);
                    }}
                    Confirm={() => {
                        setIsConfirmDisabled(true)
                        setShowCaptureImagepopup(false);
                        setIsConfirmDisabled(true)

                        if (ConfirmationAlertData.NoFitConfirm != undefined) {

                            Api_call_LockImage_UnlockImage(MultipleImageArray.current, ConfirmationAlertData.LocationNo)
                            return;
                        }

                        Api_call_LockImage_UnlockImage(MultipleImageArray.current, Selected)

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
                        setIsLocked(true);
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
                        if (check_false(ConfirmationAlertData.NoFitConfirm) && state.FlightDetail.AircraftModel == "Narrow Body") {
                            Api_call_NoFitComfirm(true, "", ConfirmationAlertData.LocationNo)
                        }
                        else if (check_false(ConfirmationAlertData.NoFitConfirm) && state.FlightDetail.AircraftModel != "Narrow Body") {
                            MultipleImageArray.current = [];
                            setImagesURI([]);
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
                    Close={() => {

                        setApiAlertTitle("")
                        setShowApiAlert(false)
                        refresh()
                    }}
                    onPress={() => {
                        setShowApiAlert(false);
                        setApiAlertTitle("");
                        refresh()
                    }} />

            }

            {(ShowAlert && ShowAlertTitle !== "") &&
                <Alertpopup
                    Title={ShowAlertTitle}
                    ShowOk={true}
                    Close={() => {
                        setShowAlertTitle("")
                        setShowAlert(false)
                    }}
                    onPress={() => {
                        if (ShowAlertTitle.includes("Last loading activity")) {
                            setRefresh_On_Selected(new Date().getTime());
                            setReset(new Date().getTime());
                        }
                        if (ShowAlertTitle.includes("Please select Location for loading.")) {
                            setReset(new Date().getTime())
                            setRefresh_On_Selected(new Date().getTime())
                        }
                        setShowAlertTitle("")
                        setShowAlert(false)
                    }} />
            }


            {ShowCustomAlertPopup &&
                <CustomAlertpopup
                    Title={alerttitle}
                    ongoBackPress={() => {
                    }}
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

            {state.ImageNotificationMessage != "" &&
                <ImageNotificationPopup
                    data={NotificationList}
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    onPress={(item) => { ReadNotification(item) }}
                />}

            {state.Show_Notification && <NotificationPopup />}

            {ShowLoader && <Loader visible={ShowLoader} />}

        </View >
    )
}

export default connect()(SingleCompartment);
