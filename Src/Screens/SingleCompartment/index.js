import {
    ImageBackground, BackHandler, Text, TouchableOpacity, NativeModules,
    View, Platform, SafeAreaView, StatusBar, Dimensions, Image, PermissionsAndroid, DeviceEventEmitter,
    RefreshControl
, useWindowDimensions} from 'react-native'
import React, { useRef, useEffect, useState, useCallback } from 'react'
import images from '../../Utility/Images';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import NetInfo from "@react-native-community/netinfo";

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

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

import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { ScrollView } from 'react-native-gesture-handler';

import DropDown from './Components/DropDown';
import moment from 'moment';

import SQLite from 'react-native-sqlite-2';
import NotificationPopup from '../Component/NotificationPopup';
import OldValuePopup from '../Component/OldValuePopup';
let db = SQLite.openDatabase({ name: 'EreadbackDatabase.db' });

import A350900 from './Components/A350-900';
import E777300ER from './Components/E777-300ER';
import ImagePopup from '../Component/ImagePopup';
import ZoomImagePopup from '../Component/ZoomImagePopup';
import SettingsPopup from '../Component/SettingsPopup';
import Settings from '../Component/Settings';
import CustomAlertpopup from '../Component/CustomAlertpopup';
import A350941PAX from './Components/A350-941-PAX';
import A330300 from './Components/A330-300';
import Scanner from '../Component/Scanner';
import BRS_InformationPopup from '../Component/BRS_InformationPopup';
import ComanView from './Components/ComanView';

import B777_200ERA from './Components/B777_200ERA';
import A321_231 from './Components/A321_231';
import A321_271N from './Components/A321_271N';
import B777_200EA from './Components/B777_200EA';
import B777_200ERB from './Components/B777_200ERB';
import ImageSelection from '../Component/ImageSelection';

const { ZSDKScannerModule, LockUnlockModule } = NativeModules;

const ITEMS_PER_PAGE = 4; // Number of items to fetch per page

import TextRecognition from '@react-native-ml-kit/text-recognition';
import A321_231E from './Components/A321_231E';
import A321_231C from './Components/A321_231C';
import BRSBagTagListPopup from '../Component/BRSBagTagListPopup';
import ImageNotificationPopup from '../Component/ImageNotificationPopup';
import LockingInstrunctionImagePopup from '../Component/LockingInstrunctionImagePopup';
import { Rolls } from '../../Utility/Rollids';
import { Decryptions, Encryptions } from '../../Utility/Encryption';
import { deleteTempFile } from '../../Utility/DeleteFile';
import ImageResizer from '@bam.tech/react-native-image-resizer';
import RejectImageRemarks from '../Component/RejectImageRemarks';

const SingleCompartment = React.memo((props) => {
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

    const [ShowIsPermissionToUnloadPopup, setShowIsPermissionToUnloadPopup] = useState("");

    const [ShowAlertPopup2, setShowAlertPopup2] = useState(false);

    const [Selected, setSelected] = useState("");
    const [Selected_OBJ, setSelected_OBJ] = useState({});
    const [Refresh_On_Selected, setRefresh_On_Selected] = useState(0);

    const [ShowScannerPopup, setShowScannerPopup] = useState(false);

    const [Reset, setReset] = useState(0);

    const [ShowConfirmationPopup, setShowConfirmationPopup] = useState(false);

    const [ShowOldValuePopup, setShowOldValuePopup] = useState(false);
    const [OldValueData, setOldValueData] = useState({});

    const [ShowConfirmationAlertPopup, setShowConfirmationAlertPopup] = useState(false);
    const [ConfirmationAlertData, setConfirmationAlertData] = useState({});

    const [BrockenLock, setBrockenLock] = useState(false);
    const [ShowLocationLockpopup, setShowLocationLockpopup] = useState(false);
    const [IsLocked, setIsLocked] = useState(false);

    const [ShowImagePopup, setShowImagePopup] = useState(false);

    const [ShowZoomImagePopup, setShowZoomImagePopup] = useState(false);
    const [SelectionZoomImages, setSelectionZoomImages] = useState("");

    const [ShowCaptureImagepopup, setShowCaptureImagepopup] = useState(false);
    const [ImageURI, setImageURI] = useState("");

    const [cameraPermission, setCameraPermission] = useState(false);

    const [dataArray, setdataArray] = useState([]);

    const [InsideOfSelectionLocation, setInsideOfSelectionLocation] = useState({});

    const [DynamicJsonData, setDynamicJsonData] = useState(state.SelectedFlight[state.SelectedCompartmentIndex])

    const TotalCount = useRef(0);
    const CurrentPage = useRef(1);
    const BaggagesArray = useRef([]);
    const MultipleImageArray = useRef([]);
    const [RefreCaptureImagePopup, setRefreCaptureImagePopup] = useState(1);

    const [ImagesURI, setImagesURI] = useState([]); // Store multiple images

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

    const [WrongSequenceSelection, setWrongSequenceSelection] = useState(false);
    const [WrongSequenceMessage, setWrongSequenceMessage] = useState("");

    const BrsNumbers = useRef("");

    const [showimageselection, setShowImageSelection] = useState(false);

    const [BRSBagTagList, setBRSBagTagList] = useState("");
    const [ShowBRSBagTagListPopup, setShowBRSBagTagListPopup] = useState(false);

    const [ShowClosehold, setShowClosehold] = useState("");

    const [NotificationList, setNotificationList] = useState([]);

    const [refreshing, setRefreshing] = useState(false);

    const [ShowLockingInstrunctionImagePopup, setShowLockingInstrunctionImagePopup] = useState(false);

    const OccurenceMode = useRef("F");
    const IsConfirmation = useRef(false);
    const CloseOperaionItem = useRef({});

    const Selected_values = useRef({});

    const Images_changes = useRef(false);

    const [ShowImageCaptureAIAlert, setShowImageCaptureAIAlert] = useState(false);

    const [isConfirmDisabled, setIsConfirmDisabled] = useState(true);

    const [ShowRejectImageRemarks, setShowRejectImageRemarks] = useState([]);

    const [refreshingapi, setRefreshingapi] = useState(false);

    useEffect(() => {
        ZSDKScannerModule.zsdkScannerEnabled("Hello");

        const event = DeviceEventEmitter.addListener("barcodeScanned", (barcode) => {
            check_insideofscanner_screen(barcode);
        })

        return () => {
            event.remove();
            ZSDKScannerModule.zsdkScannerDisable("Hello");
        }
    }, [])

    const check_insideofscanner_screen = async (barcode) => {

        let insideofscanner = await AsyncStorage.getItem("insideofscanner");

        if (insideofscanner != "true") {
            Scanner_Select_Location(barcode);
        }

    }

    const fetchItemsFromDatabase = (page) => {
        let query = `SELECT * FROM Baggages where FlightId = ${state.FlightId} AND CompartmentNo = ${state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo}`

        if (state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo == 5) {
            query = `SELECT * FROM Baggages where FlightId = ${state.FlightId} AND CompartmentNo IN ('${state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo}', '')`
        }

        db.transaction((tx) => {
            tx.executeSql(
                query,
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
                (error) => console.log("error")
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
        setDynamicJsonData(state.SelectedFlight[state.SelectedCompartmentIndex]);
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

    const Get_Validate_LastLoading_Approval = async (value) => {
        return await Validate_LastLoading_Approval(value);
    }

    const Loading_Validations = async (value) => {
        let LastLoaingArray = await Get_Validate_LastLoading_Approval(value);

        let back = false;

        if (LastLoaingArray.length > 1) {
            setShowAlertTitle(`Last loading activity on ${LastLoaingArray.reverse()[LastLoaingArray.length - 1].LocationNo} is pending`);
            setShowAlert(true);
            back = true;
        }

        return back;
    }

    const TobeToSelection = async () => {

        Api_call_Load_Unload(true, Selected);
        setShowAlertPopup2(false);

    }

    const Api_call_Load_Unload = async (IsLoaded, Selected, PermissionToUnload) => {

        try {
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(Selected);
            let CNo = await Encryptions(state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo);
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
                "ELirVersion": LV,
                "ECompartmentNo": CNo
            };

            AsyncStorage.setItem("InProgresslocation", String(Selected))

            let responseJson = await props.dispatch(Auth.Load_Unload(request, props, setShowLoader));

            setReset(new Date().getTime());
            setRefresh_On_Selected(new Date().getTime());

            if (responseJson.IsSuccess) {
                BrsNumbers.current = '';

                if (parseInt(state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo) != 5) {
                    Load_Unload_Location(IsLoaded, Selected, state.FlightId, state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo)
                }

                if (parseInt(state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo) != 5 && IsLoaded) {
                    setShowCaptureImagepopup(true);
                }
                else if (parseInt(state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo) == 5) {
                    props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
                }
            }
            else {
                AsyncStorage.removeItem("InProgresslocation")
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

        }
    }

    const Load_Unload_Location = async (IsLoaded, LocationNo, FlightId, CompartmentNo, bypass) => {

        let query = ``;

        if (LocationNo.slice(-1) == "P" && state.FlightDetail.LirSource != "TXT" && bypass == undefined) {
            query = `UPDATE Pallets SET IsLoaded = '${IsLoaded}', UpdatedOn = '${moment().utc().format("YYYY-MM-DD HH:mm:ss")}', IsBroken = 'false', IsLocked = 'false', LocationImage = '0', PendingImages = '0', RejectedImages = '0', ApprovedImages = '0' WHERE LocationNo = '${LocationNo}' AND FlightId = '${FlightId}' AND CompartmentNo = '${CompartmentNo}'`;
        }
        else {
            query = `UPDATE Locations SET IsLoaded = '${IsLoaded}', UpdatedOn = '${moment().utc().format("YYYY-MM-DD HH:mm:ss")}', IsManualLoading = '${IsLoaded ? true : false}', IsBroken = 'false', IsLocked = 'false', LocationImage = '0', PendingImages = '0', RejectedImages = '0', ApprovedImages = '0' WHERE LocationNo = '${LocationNo}' AND FlightId = '${FlightId}' AND CompartmentNo = '${CompartmentNo}'`;
        }

        db.transaction(function (tx) {

            tx.executeSql(
                query,
                [],
                (tx, results) => {
                    if (results.rowsAffected > 0) {
                        props.dispatch(Action.SetRefresh_local_data_array(new Date().getTime()));

                        if (IsLoaded) {
                            Delete_Baggage_on_loading(InsideOfSelectionLocation.Location, FlightId);
                            setInsideOfSelectionLocation({});
                        }
                        else if (!IsLoaded) {
                            Insert_New_Baggage_on_offloading();
                            setInsideOfSelectionLocation({});
                        }

                        AsyncStorage.removeItem("InProgresslocation")

                    }
                    else {
                        AsyncStorage.removeItem("InProgresslocation")
                        setShowLoader(false);

                        if (LocationNo.slice(-1) == "P") {
                            Load_Unload_Location(IsLoaded, LocationNo, FlightId, CompartmentNo, true)
                        }
                    }
                },
                (error) => {
                    AsyncStorage.removeItem("InProgresslocation")
                    setShowLoader(false);
                }
            );

        });

    }

    const Delete_Baggage_on_loading = async (LocationNo, FlightId) => {

        let query = `DELETE FROM Baggages WHERE Location = '${LocationNo}' AND FlightId = '${FlightId}'`;

        db.transaction(function (tx) {

            tx.executeSql(
                query,
                [],
                (tx, results) => {
                    if (results.rowsAffected > 0) {

                        fetchItemsFromDatabase(CurrentPage.current);

                    }

                },
                (tx, error) => {
                    console.log('Deletaion error ');
                }
            );

        });
    }

    const Insert_New_Baggage_on_offloading = async () => {

        let Baggage = "('" +
            state.FlightId + "','" +
            Selected_OBJ.ContainerNo + "','" +
            Selected_OBJ.Destination + "','" +
            Selected_OBJ.LocationNo + "','" +
            Selected_OBJ.CompartmentNo + "','" +
            Selected_OBJ.Type + "','" +
            Selected_OBJ.Weight + "','" +
            Selected_OBJ.Pieces + "','" +
            Selected_OBJ.Remarks + "')";

        let query = `INSERT INTO Baggages (FlightId, ContainerNo, Destination, Location, CompartmentNo, Type, Weight, Pieces, Remarks) VALUES ` + Baggage;

        db.transaction(function (tx) {

            tx.executeSql(
                query,
                [],
                (tx, results) => {
                    if (results.rowsAffected > 0) {

                        fetchItemsFromDatabase(CurrentPage.current);

                    }

                },
                (tx, error) => {
                    console.log('Insert error');
                }
            );

        });

    }

    const Api_call_LockImage_UnlockImage = async (image, Selected) => {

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

            if (state.FlightDetail.AircraftModel != "Narrow Body" && image.length != 0 && statusCount.ApprovedImages == image.length && Rolls[state.RoleName] == "Master" && state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo != 5) {
                IsLock = true;
            }

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(Selected);
            let CNo = await Encryptions(state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);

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

            AsyncStorage.setItem("InProgresslocation", String(Selected))

            let responseJson = await props.dispatch(Auth.LockImage_UnlockImage(formData, props, setShowLoader));

            setSelected("");
            setSelected_OBJ({});
            Selected_values.current = {};

            if (responseJson.IsSuccess) {
                Images_changes.current = false;
                MultipleImageArray.current = [];
                ImagesURI.forEach((img) => {
                    deleteTempFile(img.uri);
                });

                setImagesURI([]);
                setBrockenLock(false)
                Lock_Unlock_Location(IsLock, false, image, Selected, state.FlightId, state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo)
            }
            else {

                AsyncStorage.removeItem("InProgresslocation")

                setShowLoader(false);
                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }
            setConfirmationAlertData({});
            setImageURI("");


        } catch (error) {

        }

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

            if (state.FlightDetail.AircraftModel != "Narrow Body" && image.length != 0 && statusCount.ApprovedImages == image.length && Rolls[state.RoleName] == "Master" && state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo != 5) {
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
            let CNo = await Encryptions(state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo);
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
            formData.append("FirstLocationNo.App", "T");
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
            formData.append("SecondLocatioNo.App", "T");
            formData.append("SecondLocatioNo.AppVersion", Const.Appversion);

            AsyncStorage.setItem("InProgresslocation", String(Selected))

            let responseJson = await props.dispatch(Auth.SaveParallelNoFit(formData, props, setShowLoader));

            setSelected("");
            setSelected_OBJ({});
            Selected_values.current = {};
            setConfirmationAlertData({});

            if (responseJson.IsSuccess) {
                Images_changes.current = false;
                MultipleImageArray.current = [];
                ImagesURI.forEach((img) => {
                    deleteTempFile(img.uri);
                });

                setImagesURI([]);
                setBrockenLock(false)
                Lock_Unlock_Location(IsLock, false, image, Selected, state.FlightId, state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo)
            }
            else {

                AsyncStorage.removeItem("InProgresslocation")

                setShowLoader(false);
                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }
            setConfirmationAlertData({});
            setImageURI("");


        } catch (error) {
            setShowLoader(false);
        }

    }

    const Lock_Unlock_Location = async (IsLocked, IsBroken, images, LocationNo, FlightId, CompartmentNo, bypass) => {

        const statusCount = images.reduce((count, image) => {
            if (image.ImageStatus === 1) {
                count.PendingImages += 1;
            } else if (image.ImageStatus === 2) {
                count.RejectedImages += 1;
            } else if (image.ImageStatus === 3) {
                count.ApprovedImages += 1;
            }
            return count;
        }, { PendingImages: 0, RejectedImages: 0, ApprovedImages: 0 });

        let query = ``;

        if (LocationNo.slice(-1) == "P" && state.FlightDetail.LirSource != "TXT" && bypass == undefined) {
            query = `UPDATE Pallets SET IsLocked = '${IsLocked}', UpdatedOn = '${moment().utc().format("YYYY-MM-DD HH:mm:ss")}', IsBroken = '${IsBroken}', LocationImage = '${images.length}', PendingImages = '${statusCount.PendingImages}', RejectedImages = '${statusCount.RejectedImages}', ApprovedImages = '${statusCount.ApprovedImages}' WHERE LocationNo = '${LocationNo}' AND FlightId = '${FlightId}' AND CompartmentNo = '${CompartmentNo}'`;
        }
        else {
            query = `UPDATE Locations SET IsLocked = '${IsLocked}', UpdatedOn = '${moment().utc().format("YYYY-MM-DD HH:mm:ss")}', IsBroken = '${IsBroken}', LocationImage = '${images.length}', PendingImages = '${statusCount.PendingImages}', RejectedImages = '${statusCount.RejectedImages}', ApprovedImages = '${statusCount.ApprovedImages}' WHERE LocationNo = '${LocationNo}' AND FlightId = '${FlightId}' AND CompartmentNo = '${CompartmentNo}'`;
        }

        db.transaction(function (tx) {

            tx.executeSql(
                query,
                [],
                (tx, results) => {
                    if (results.rowsAffected > 0) {
                        props.dispatch(Action.SetRefresh_local_data_array(new Date().getTime()));

                        AsyncStorage.removeItem("InProgresslocation")
                    }
                    else {
                        AsyncStorage.removeItem("InProgresslocation")
                        console.log('Failed lock unlock Updation.');
                        setShowLoader(false);

                        if (LocationNo.slice(-1) == "P") {
                            Lock_Unlock_Location(IsLocked, IsBroken, images, LocationNo, FlightId, CompartmentNo, true);
                        }
                    }
                },
                (tx, error) => {
                    setShowLoader(false);
                    AsyncStorage.removeItem("InProgresslocation")
                }
            );

        });

    }

    const Api_call_NoFitComfirm = async (NoFitConfirm, image, Selected) => {

        try {
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(Selected);
            let CNo = await Encryptions(state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo);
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
                "ELirVersion": LV,
                "ECompartmentNo": CNo
            };

            AsyncStorage.setItem("InProgresslocation", String(Selected))

            let responseJson = await props.dispatch(Auth.NoFitComfirm_Image(request, props, setShowLoader));

            if (responseJson.IsSuccess) {
                if (NoFitConfirm) {
                    MultipleImageArray.current = [];
                    setImagesURI([]);
                    setShowCaptureImagepopup(true);
                }

                NoFitConfirm_Updation(NoFitConfirm, image.length, Selected, state.FlightId, state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo)

                setSelected("");
                setImageURI("");

            }
            else {
                AsyncStorage.removeItem("InProgresslocation")

                setShowLoader(false);
                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }


        } catch (error) {

        }

    }

    const NoFitConfirm_Updation = async (NoFitConfirm, image, LocationNo, FlightId, CompartmentNo, bypass) => {

        let query = ``;

        if (LocationNo.slice(-1) == "P" && state.FlightDetail.LirSource != "TXT" && bypass == undefined) {
            query = `UPDATE Pallets SET NoFitConfirm = '${NoFitConfirm}', UpdatedOn = '${moment().utc().format("YYYY-MM-DD HH:mm:ss")}', IsLocked = '${false}', LocationImage = '${image}'  WHERE LocationNo = '${LocationNo}' AND FlightId = '${FlightId}' AND CompartmentNo = '${CompartmentNo}'`;
        }
        else {
            query = `UPDATE Locations SET NoFitConfirm = '${NoFitConfirm}', UpdatedOn = '${moment().utc().format("YYYY-MM-DD HH:mm:ss")}', IsLocked = '${false}', LocationImage = '${image}' WHERE LocationNo = '${LocationNo}' AND FlightId = '${FlightId}' AND CompartmentNo = '${CompartmentNo}'`;
        }

        db.transaction(function (tx) {

            tx.executeSql(
                query,
                [],
                (tx, results) => {
                    if (results.rowsAffected > 0) {

                        props.dispatch(Action.SetRefresh_local_data_array(new Date().getTime()));

                        AsyncStorage.removeItem("InProgresslocation")

                    }
                    else {
                        AsyncStorage.removeItem("InProgresslocation")
                        console.log('Failed NoFitConfirm Updation.');

                        if (LocationNo.slice(-1) == "P") {
                            NoFitConfirm_Updation(NoFitConfirm, image, LocationNo, FlightId, CompartmentNo, true);
                        }
                    }
                },
                (error) => {
                    AsyncStorage.removeItem("InProgresslocation")
                }
            );

        });

    }

    const Validate_Sequence = async (value) => {

        let LoadSequence = String(value.LoadSequence).length == 1 ? "0" + String(value.LoadSequence) : String(value.LoadSequence);

        let CPT = state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo < 3 ? "'1','2'" : state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo == 5 ? "'5'" : "'3','4'";

        return new Promise((resolve, reject) => {

            let query = `SELECT LoadSequence, LocationNo, Remarks, CompartmentNo, IsLoaded, NoFitConfirm, LocationImage,
            PendingImages, ApprovedImages, RejectedImages
            FROM Locations where FlightId = '${state.FlightId}' and CompartmentNo in (${CPT}) and LoadSequence < '${LoadSequence}' and LoadSequence != '0' and Remarks<>'' and ((LENGTH(Remarks) > 1 AND IsLoaded = 'false') OR (LENGTH(Remarks) == 1 AND NoFitConfirm = 'false')) 
            UNION ALL
            SELECT LoadSequence, LocationNo, Remarks, CompartmentNo, IsLoaded, NoFitConfirm, LocationImage,
            PendingImages, ApprovedImages, RejectedImages 
            FROM Pallets where FlightId = '${state.FlightId}' and CompartmentNo in (${CPT}) and LoadSequence < '${LoadSequence}' and LoadSequence != '0' and Remarks<>'' and ((LENGTH(Remarks) > 1 AND IsLoaded = 'false') OR (LENGTH(Remarks) == 1 AND NoFitConfirm = 'false')) ORDER BY LoadSequence ;`

            db.transaction((tx) => {

                tx.executeSql(
                    query,
                    [],
                    (tx, results) => {
                        let locationArray = [];
                        for (let i = 0; i < results.rows.length; i++) {
                            locationArray.push(results.rows.item(i))
                        }

                        if (locationArray.length > 0) {
                            resolve(locationArray);
                        }
                        else {
                            resolve([]);
                        }

                    },
                    (tx, error) => {
                        resolve([]);
                    }
                );

            })

        });

    }

    const Validate_LastLoading_Approval = async (value) => {

        let LoadSequence = value.LoadSequence;

        let CPT = state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo < 3 ? "'1','2'" : state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo == 5 ? "'5'" : "'3','4'";

        return new Promise((resolve, reject) => {

            let query = `SELECT LoadSequence, LocationNo, Remarks, CompartmentNo, IsLoaded, NoFitConfirm, LocationImage,
                            PendingImages, ApprovedImages, RejectedImages
                            FROM Locations 
                            where FlightId = '${state.FlightId}' and CompartmentNo in (${CPT}) and (LoadSequence < '${LoadSequence}' OR LoadSequence > '${LoadSequence}') and LoadSequence != '0' and Remarks<>'' 
                            and ((LENGTH(Remarks) > 1 AND IsLoaded = 'true') OR (LENGTH(Remarks) == 1 AND NoFitConfirm = 'true')) 
                            and (LocationImage == '0' OR (LocationImage > '0' AND LocationImage != ApprovedImages))
                            ORDER BY LoadSequence ;`

            db.transaction((tx) => {

                tx.executeSql(
                    query,
                    [],
                    (tx, results) => {
                        let locationArray = [];
                        for (let i = 0; i < results.rows.length; i++) {
                            locationArray.push(results.rows.item(i))
                        }

                        if (locationArray.length > 0) {
                            resolve(locationArray);
                        }
                        else {
                            resolve([]);
                        }

                    },
                    (tx, error) => {
                        resolve([]);
                    }
                );

            })

        });

    }

    const Sequence_Validate = async (value) => {

        let ValidateSequence = await Validate_Sequence(value);

        if ((value.Remarks.toUpperCase() == "N" || value.Remarks.toUpperCase() == "X") && check_false(value.NoFitConfirm)) {
            console.log("X||N");
        }
        else if (Selected != value.LocationNo && ValidateSequence.length > 0 && ((value.Remarks.toUpperCase() == "N" || value.Remarks.toUpperCase() == "X") ? check_false(value.NoFitConfirm) : check_false(value.IsLoaded)) && value.LocationImage == "0") {

            Selected_values.current = value;

            setWrongSequenceMessage("This is not as per sequential loading, still you want to continue loading ?")
            setWrongSequenceSelection(true)
        }
        else {
            Select(value);
        }


    }

    const Select = (value) => {

        try {

            if (state.FlightDetail.Signature.length > 10) {
                return;
            }

            if (Selected == value.LocationNo) {
                setSelected("");
                setSelected_OBJ({});
                Selected_values.current = {};
            }
            else {
                if (check_false(value.IsLoaded) && value.Remarks.length > 2 && Rolls[state.RoleName] != "Assistant") {
                    setSelected_OBJ(value)
                    setSelected(value.LocationNo);
                    Selected_values.current = value;
                    CurrentPage.current = 1;
                    MoveElementToFirst(value);
                    setIsLocked(false);
                }
                else if (((check_true(value.IsLoaded) && check_true(value.IsManualLoading)) || check_true(value.NoFitConfirm)) && value.LocationImage != "0") {
                    setSelected("");
                    setIsLocked(true);
                    Selected_values.current = value;
                    ClickOn_CameraIcon(value)
                }
                else if ((check_true(value.IsLoaded) && parseInt(value.CompartmentNo) == 5 && check_true(state.FlightDetail.IsCpt5Iamge)) || (value.Remarks.toUpperCase() !== "N" && value.Remarks.length > 2 && check_true(value.IsLoaded) && String(value.LocationImage) == "0" && parseInt(value.CompartmentNo) != 5)) {
                    setSelected_OBJ(value)
                    setSelected(value.LocationNo);
                    Selected_values.current = value;
                    setIsLocked(false);
                    MultipleImageArray.current = [];
                    setImagesURI([]);
                    setShowCaptureImagepopup(true);
                }
                else if ((check_true(value.NoFitConfirm) && parseInt(value.CompartmentNo) == 5 && check_true(state.FlightDetail.IsCpt5Iamge)) || ((value.Remarks.toUpperCase() === "N" || value.Remarks.toUpperCase() === "X") && parseInt(value.CompartmentNo) != 5 && check_true(value.NoFitConfirm))) {
                    setConfirmationAlertData(value)
                    setSelected_OBJ(value)
                    Selected_values.current = value;
                    setSelected(value.LocationNo);
                    MultipleImageArray.current = [];
                    setImagesURI([]);
                    setIsLocked(false);
                    setShowCaptureImagepopup(true);
                }
                else if ((value.Remarks.toUpperCase() === "N" || value.Remarks.toUpperCase() === "X") && check_true(value.NoFitConfirm) && String(value.LocationImage) == "0" && parseInt(value.CompartmentNo) != 5) {
                    setIsLocked(true);
                    setSelected(value.LocationNo);
                    Selected_values.current = value;
                    setConfirmationAlertData(value)
                    MultipleImageArray.current = [];
                    setImagesURI([]);
                    setShowCaptureImagepopup(true);
                }

            }

            setReset(new Date().getTime());
            setRefresh_On_Selected(new Date().getTime());


        } catch (error) {

        }
    }

    // Camera access
    const requestCameraPermission = async (val) => {

        if (Selected == "" && val == "OCR_Camera") {
            setShowAlertTitle(`Please select location for loading`);
            setShowAlert(true);
            return;
        }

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
                if (val == "OCR_Camera") {
                    OCR_Camera();
                }
                else if (val == "From_Camera") {
                    From_Camera();
                }
                else {
                    Open_Camera();
                }
            } else {
                setCameraPermission(false)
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

            if (state.FlightDetail.IsAIEnableOn == "Device") {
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
                setIsConfirmDisabled(false)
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
                    setIsConfirmDisabled(false)
                }

            },
            (error) => {
                setShowLoader(false);
                setShowImageCaptureAIAlert(true);

            }
        );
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

        if (ShowEdit) {
            setAlertTitle("You Have Unsubmitted Changes, Please Update or Rollback Your Changes First")
            setShowCustomAlertPopup(true)
        }
        else {
            if (Compartments > 0) {
                setCompartment(state.SelectedCompartmentIndex - 1)
                setSelected("")
                props.dispatch(Action.SetSelectedCompartment(state.SelectedCompartmentIndex - 1))
                setRefreshOnChange(new Date().getTime())
            }
        }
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

    const Check_Trolley_Pellet_Containor = (item) => {

        try {

            let flag = "";

            if (item.CompartmentNo == "5") {
                flag = "trolley";
            }
            else if (item.Location.slice(-1) == "P") {
                flag = "pellet";
            }
            else if (item.Location.slice(-1) != "P" && item.CompartmentNo != "5") {
                flag = "container";
            }

            return flag;


        } catch (error) {

        }

    }

    const ClickOn_CameraIcon = (value) => {

        Get_Images(value);

    }

    const Get_Images = async (value) => {

        try {
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LNo = await Encryptions(value.LocationNo);
            let CNo = await Encryptions(state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo);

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

            let responseJson = await props.dispatch(Auth.Get_LocationImages(request, props, setShowLoader));

            if (responseJson.IsSuccess) {
                setShowLoader(false);
                Selected_values.current = value;
                setSelected(value.LocationNo);
                setSelected_OBJ(value);
                setIsLocked(true);

                dispatch(Action.stopBlink(value.LocationNo));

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

        }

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

    const ShowConfirmationAlert = async (flag, value) => {

        let ValidateSequence = await Validate_Sequence(value);

        if (ValidateSequence.length > 0 && check_false(value.NoFitConfirm)) {

            setConfirmationAlertData(value);

            setWrongSequenceMessage("This is not as per sequential loading, still you want to continue loading ?");
            setWrongSequenceSelection(true);
            return;
        }

        setShowConfirmationAlertPopup(true);
        setConfirmationAlertData(value);
    }

    const refresh = () => {
        props.dispatch(Action.SetRefresh_local_data_array(new Date().getTime()));

    }

    const checkEdit = (type) => {

        if (type == "FlightView" && !ShowEdit) {

            props.dispatch(Action.SetRefreshInterval(new Date().getTime()));
            props.navigation.navigate('FlightView')

        }
        else if (type == "AllCompartments" && !ShowEdit) {
            props.dispatch(Action.SetRefreshInterval(new Date().getTime()));
            props.navigation.navigate("AllCompartment")

        }
        else {
            setAlertTitle("You Have Unsubmitted Changes, Please Update or Rollback Your Changes First")
            setShowCustomAlertPopup(true)
        }

    }

    const Navigate_to_Scanner_screen = (item) => {
        props.dispatch(Action.SetLocation_details(item));
        AsyncStorage.setItem("insideofscanner", "true")
        props.navigation.navigate("Scanner_screen");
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

    const Scanner_Select_Location = (barcode) => {

        ZSDKScannerModule.zsdkScannerStop("Hello");

        const numbers = barcode.replace(/\D/g, '');

        if (numbers.length < 4) {
            setShowScannerPopup(false);
            setShowAlertTitle(`Invalid barcode please try again`);
            setShowAlert(true);
        }
        else {

            setShowScannerPopup(false);

            try {

                let showInvalid = true;

                for (const compartment of state.FlightDetail.LowerDeckInfo.Compartments) {
                    let location = compartment.Locations.find(loc => loc.Remarks.includes(numbers));

                    if (location == undefined) {
                        location = compartment.Pallets.find(loc => loc.Remarks.includes(numbers));
                    }

                    if (location != undefined) {
                        setCompartment(compartment.CompartmentNo - 1);
                        props.dispatch(Action.SetSelectedCompartment(compartment.CompartmentNo - 1));
                        setRefreshOnChange(new Date().getTime());

                        Sequence_Validate(location);
                        showInvalid = false;
                        break;
                    }
                }

                if (showInvalid) {
                    setShowScannerPopup(false);
                    setShowAlertTitle(`Please check barcode and retry!`);
                    setShowAlert(true);
                }


            } catch (error) {
            }

        }

    }

    const Get_BRS_info = async (BrsNumber) => {

        try {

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

            setShowLoader(true)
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

        } catch (error) {
            setShowLoader(false);

        }
    }

    const Api_call_BRS_Load = async () => {

        try {
            setShowLoader(true);

            let Selected = Selected_OBJ.LocationNo;
            let IsLoaded = true;

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(Selected);
            let CNo = await Encryptions(state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo);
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

            setReset(new Date().getTime());
            setRefresh_On_Selected(new Date().getTime());

            if (responseJson.IsSuccess) {
                BrsNumbers.current = '';
                setShowAlertPopup2(false);
                setShowBRS_InformationPopup(false);

                if (parseInt(state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo) != 5) {
                    Load_Unload_Location(IsLoaded, Selected, state.FlightId, state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo)
                }

                if (parseInt(state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo) != 5 && IsLoaded) {
                    setShowLocationLockpopup(true);
                }
                else {

                    props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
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

        if (filter.length == 0) {
            Images_changes.current = false;
        }
        else {
            Images_changes.current = true;
        }
        setIsConfirmDisabled(false)
    }

    const RejectImage = async (array, remark) => {

        try {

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

            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(Selected);
            let CNo = await Encryptions(state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);

            let request = {
                "ImageStatus": ImageStatus,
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

            let responseJson = await props.dispatch(Auth.LocationImageStatus(request, props, setShowLoader));

            if (responseJson.IsSuccess) {
                setShowLoader(false);
                array.map((item, index) => {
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
            setShowLoader(false);
        }
    }

    const ApproveImage = async (array) => {

        try {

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
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(Selected);
            let CNo = await Encryptions(state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo);
            let FN = await Encryptions(state.FlightDetail.FlightNo);
            let FD = await Encryptions(state.FlightDetail.FlightDate);

            let request = {
                "ImageStatus": ImageStatus,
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
            setShowLoader(false);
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
            OCR_Data(result.text, Selected_OBJ);

        }
    }

    const OCR_Data = async (barcode, Selected_OBJ) => {

        if (Selected_OBJ.Remarks == undefined) {
            setShowAlertTitle(`Please select location for loading`);
            setShowAlert(true);
        }
        else if (Selected_OBJ.LocationNo != barcode) {
            setShowAlertTitle(`You are trying to load wrong location, please check location and retry again`);
            setShowAlert(true);
        }
        else if (Selected_OBJ.LocationNo == barcode.toUpperCase() && !await Loading_Validations(Selected_OBJ)) {
            if (check_true(state.FlightDetail.BrsValidation)) {
                setShowAlertPopup2(true);
            }
            else {
                Api_call_Load_Unload(true, Selected_OBJ.LocationNo);
            }

        }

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
            setShowLoader(true);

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
        if (responseJson.IsSuccess && responseJson.ObjFlightUserNotifications != null) {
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

    const Operation_Close = async (item) => {

        try {
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(item.LocationNo);
            let CNo = await Encryptions(state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo);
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
                "ECompartmentNo": CNo,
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


    const Get_Images_refresh = async (setRefreshing, value) => {

        try {
            setRefreshing(true);

            let Id = await Encryptions(state.FlightId);
            let LNo = await Encryptions(value.LocationNo);
            let CNo = await Encryptions(state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo);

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

                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                                    checkEdit("FlightView")

                                }} style={{ flexDirection: 'row', alignItems: 'center', zIndex: 0 }} >

                                    <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, marginRight: 5 }} />

                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.primary, marginTop: -1.5 }}>Flight View</Text>

                                </TouchableOpacity>

                                {state.ShowNotificationImage &&
                                    <TouchableOpacity activeOpacity={1} onPress={() => { GetNotificationList(setShowLoader) }} style={{ padding: 6, marginLeft: 10, }}>

                                        <MaterialCommunityIcons name='bell' size={FontSize.Size20} color={colors.DotActive} />

                                        {state.ShownotificationDot && <View style={{ height: 10, width: 10, borderRadius: 5, backgroundColor: colors.PartialReadback, position: 'absolute', top: 5, right: 5, zIndex: 1 }} />}

                                    </TouchableOpacity>
                                }

                                <TouchableOpacity activeOpacity={1} onPress={() => { setShowLockingInstrunctionImagePopup(true) }} style={{ padding: 6, marginLeft: 6, }}>

                                    <Entypo name='lock' size={FontSize.Size20} color={colors.DotActive} />

                                </TouchableOpacity>
                            </View>

                            <View style={{ flexDirection: 'row', alignItems: 'center', }}>

                                <TouchableOpacity activeOpacity={0.8} onPress={() => { NextCompartment() }} style={{ height: 28, width: 28, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: Compartments > 0 && Compartments == state.SelectedFlight.length - 1 ? colors.grayopacity3 : colors.DotActive, borderWidth: 1, borderColor: colors.InputBorder }}>

                                    <MaterialIcons name='arrow-back-ios' style={{ marginLeft: 5, fontSize: FontSize.Size14, color: Compartments > 0 && Compartments == state.SelectedFlight.length - 1 ? colors.BackArrow : colors.white }} />

                                </TouchableOpacity>

                                <View style={{ height: 28, paddingHorizontal: 60, borderRadius: 5, marginHorizontal: 10, backgroundColor: colors.grayopacity3, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: colors.InputBorder }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>Compartment {state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo}</Text>

                                </View>

                                <TouchableOpacity activeOpacity={0.8} onPress={() => { BackCompartment() }} style={{ height: 28, width: 28, borderRadius: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: Compartments < state.SelectedFlight.length - 1 && Compartments == 0 ? colors.grayopacity3 : colors.DotActive, borderWidth: 1, borderColor: colors.InputBorder }}>

                                    <MaterialIcons name='arrow-back-ios' style={{ marginRight: 5, fontSize: FontSize.Size14, color: Compartments < state.SelectedFlight.length - 1 && Compartments == 0 ? colors.BackArrow : colors.white, transform: [{ rotate: '180deg' }] }} />

                                </TouchableOpacity>

                            </View>


                            <View style={{ flexDirection: 'row', marginTop: 0, alignItems: 'center' }}>

                                {Rolls[state.RoleName] == "Master" && state.SelectedCompartmentIndex == 4 && state.FlightDetail.Signature.length < 10 &&
                                    <>
                                        <TouchableOpacity activeOpacity={1} onPress={() => { onEditClick() }} style={{ paddingHorizontal: 10, borderRadius: 10, backgroundColor: colors.DotActive, paddingVertical: 4, position: 'absolute', marginLeft: ShowUpdate ? -190 : -65 }}>

                                            <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', color: colors.white, }}>{BtnText}</Text>

                                        </TouchableOpacity>

                                        {(ShowUpdate) &&
                                            <TouchableOpacity activeOpacity={1} onPress={() => { onUpdateClick() }} style={{ paddingHorizontal: 10, borderRadius: 10, backgroundColor: colors.DotActive, paddingVertical: 4, position: 'absolute', marginLeft: -85 }}>

                                                <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', color: colors.white, }}>{"Update LIR"}</Text>

                                            </TouchableOpacity>
                                        }
                                    </>
                                }


                                {!ShowUpdate && state.SelectedCompartmentIndex != 4 && state.FlightDetail.Signature.length < 10 &&
                                    <TouchableOpacity activeOpacity={1} onPress={() => { requestCameraPermission("OCR_Camera") }} style={{ paddingHorizontal: 12, paddingVertical: 9, position: 'absolute', right: state.SelectedCompartmentIndex != 4 ? 201 : 240, }}>

                                        <MaterialCommunityIcons name='magnify-scan' size={FontSize.Size25} color={colors.primary} />

                                    </TouchableOpacity>
                                }

                                {

                                    !ShowUpdate && state.SelectedCompartmentIndex != 4 && state.FlightDetail.Signature.length < 10 &&
                                    <TouchableOpacity activeOpacity={1} onPress={() => { Check_ZEBRA_Scanner() }} style={{ paddingHorizontal: 10, paddingVertical: 8, justifyContent: 'center', alignItems: 'center', position: 'absolute', right: 150, }}>
                                        <Image source={images.Mobile_Scan} style={{ height: 26, width: 26, tintColor: colors.primary, }} />
                                    </TouchableOpacity>
                                }

                                <TouchableOpacity activeOpacity={1} onPress={() => { checkEdit("AllCompartments") }} style={{ marginLeft: 20, paddingVertical: 5 }}>

                                    <Text style={{ fontSize: FontSize.Size16, fontWeight: '700', textDecorationLine: 'underline', color: colors.DotActive, }}>All Compartments</Text>

                                </TouchableOpacity>
                            </View>

                        </View>



                        {
                            state.FlightDetail.AircraftType == "A350-900" ?
                                <A350900
                                    navigation={props.navigation}
                                    DynamicJsonData={DynamicJsonData}
                                    RefreshOnChange={RefreshOnChange}

                                    Select={Sequence_Validate}
                                    Selected={Selected}
                                    setSelected_OBJ={setSelected_OBJ}
                                    setShowAlertPopup={setShowAlertPopup}
                                    ShowInfoAlert={ShowInfoAlert}
                                    ClickOn_CameraIcon={ClickOn_CameraIcon}
                                    ShowConfirmationAlert={ShowConfirmationAlert}

                                    Showedit={ShowEdit}
                                    setSelectedPallet={setSelectedPallet}
                                    setShowSettings={setShowSettings}

                                    Navigate_to_Scanner_screen={Navigate_to_Scanner_screen}
                                    Get_BRSBagTagList={Get_BRSBagTagList}

                                    Operation_Close={Operation_Close}

                                />
                                :
                                state.FlightDetail.AircraftType == "A350 941 PAX" ?
                                    <A350941PAX
                                        navigation={props.navigation}
                                        DynamicJsonData={DynamicJsonData}
                                        RefreshOnChange={RefreshOnChange}

                                        Select={Sequence_Validate}
                                        Selected={Selected}
                                        setSelected_OBJ={setSelected_OBJ}
                                        setShowAlertPopup={setShowAlertPopup}
                                        ShowInfoAlert={ShowInfoAlert}
                                        ClickOn_CameraIcon={ClickOn_CameraIcon}
                                        ShowConfirmationAlert={ShowConfirmationAlert}

                                        Showedit={ShowEdit}
                                        setSelectedPallet={setSelectedPallet}
                                        setShowSettings={setShowSettings}

                                        Navigate_to_Scanner_screen={Navigate_to_Scanner_screen}
                                        Get_BRSBagTagList={Get_BRSBagTagList}

                                        Operation_Close={Operation_Close}

                                    />
                                    :
                                    state.FlightDetail.AircraftType == "A330-300" ?
                                        <A330300
                                            navigation={props.navigation}
                                            DynamicJsonData={DynamicJsonData}
                                            RefreshOnChange={RefreshOnChange}

                                            Select={Sequence_Validate}
                                            Selected={Selected}
                                            setSelected_OBJ={setSelected_OBJ}
                                            setShowAlertPopup={setShowAlertPopup}
                                            ShowInfoAlert={ShowInfoAlert}
                                            ClickOn_CameraIcon={ClickOn_CameraIcon}
                                            ShowConfirmationAlert={ShowConfirmationAlert}

                                            Showedit={ShowEdit}
                                            setSelectedPallet={setSelectedPallet}
                                            setShowSettings={setShowSettings}

                                            Navigate_to_Scanner_screen={Navigate_to_Scanner_screen}
                                            Get_BRSBagTagList={Get_BRSBagTagList}

                                            Operation_Close={Operation_Close}

                                        />
                                        :
                                        state.FlightDetail.AircraftType == "777-300ER" ?
                                            <E777300ER
                                                navigation={props.navigation}
                                                DynamicJsonData={DynamicJsonData}
                                                RefreshOnChange={RefreshOnChange}

                                                Select={Sequence_Validate}
                                                Selected={Selected}
                                                ClickOn_CameraIcon={ClickOn_CameraIcon}
                                                setSelected_OBJ={setSelected_OBJ}
                                                setShowAlertPopup={setShowAlertPopup}
                                                ShowConfirmationAlert={ShowConfirmationAlert}
                                                ShowInfoAlert={ShowInfoAlert}

                                                Showedit={ShowEdit}
                                                setSelectedPallet={setSelectedPallet}
                                                setShowSettings={setShowSettings}

                                                Navigate_to_Scanner_screen={Navigate_to_Scanner_screen}
                                                Get_BRSBagTagList={Get_BRSBagTagList}

                                                Operation_Close={Operation_Close}

                                            />
                                            :
                                            state.FlightDetail.AircraftType == "B777-200ERA" ?
                                                <B777_200ERA
                                                    navigation={props.navigation}
                                                    DynamicJsonData={DynamicJsonData}
                                                    RefreshOnChange={RefreshOnChange}

                                                    Select={Sequence_Validate}
                                                    Selected={Selected}
                                                    ClickOn_CameraIcon={ClickOn_CameraIcon}
                                                    setSelected_OBJ={setSelected_OBJ}
                                                    setShowAlertPopup={setShowAlertPopup}
                                                    ShowConfirmationAlert={ShowConfirmationAlert}
                                                    ShowInfoAlert={ShowInfoAlert}

                                                    Showedit={ShowEdit}
                                                    setSelectedPallet={setSelectedPallet}
                                                    setShowSettings={setShowSettings}

                                                    Navigate_to_Scanner_screen={Navigate_to_Scanner_screen}
                                                    Get_BRSBagTagList={Get_BRSBagTagList}

                                                    Operation_Close={Operation_Close}

                                                />
                                                :
                                                state.FlightDetail.AircraftType == "B777-200ERB" ?
                                                    <B777_200ERB
                                                        navigation={props.navigation}
                                                        DynamicJsonData={DynamicJsonData}
                                                        RefreshOnChange={RefreshOnChange}

                                                        Select={Sequence_Validate}
                                                        Selected={Selected}
                                                        ClickOn_CameraIcon={ClickOn_CameraIcon}
                                                        setSelected_OBJ={setSelected_OBJ}
                                                        setShowAlertPopup={setShowAlertPopup}
                                                        ShowConfirmationAlert={ShowConfirmationAlert}
                                                        ShowInfoAlert={ShowInfoAlert}

                                                        Showedit={ShowEdit}
                                                        setSelectedPallet={setSelectedPallet}
                                                        setShowSettings={setShowSettings}

                                                        Navigate_to_Scanner_screen={Navigate_to_Scanner_screen}
                                                        Get_BRSBagTagList={Get_BRSBagTagList}

                                                        Operation_Close={Operation_Close}

                                                    />
                                                    :
                                                    state.FlightDetail.AircraftType == "B777 200EA" ?
                                                        <B777_200EA
                                                            navigation={props.navigation}
                                                            DynamicJsonData={DynamicJsonData}
                                                            RefreshOnChange={RefreshOnChange}
                                                            Select={Sequence_Validate}
                                                            Selected={Selected}
                                                            ClickOn_CameraIcon={ClickOn_CameraIcon}
                                                            setSelected_OBJ={setSelected_OBJ}
                                                            setShowAlertPopup={setShowAlertPopup}
                                                            ShowConfirmationAlert={ShowConfirmationAlert}
                                                            ShowInfoAlert={ShowInfoAlert}

                                                            Showedit={ShowEdit}
                                                            setSelectedPallet={setSelectedPallet}
                                                            setShowSettings={setShowSettings}

                                                            Navigate_to_Scanner_screen={Navigate_to_Scanner_screen}
                                                            Get_BRSBagTagList={Get_BRSBagTagList}

                                                            Operation_Close={Operation_Close}

                                                        />
                                                        :
                                                        state.FlightDetail.AircraftType == "A321-231" ?
                                                            <A321_231
                                                                navigation={props.navigation}
                                                                DynamicJsonData={DynamicJsonData}
                                                                RefreshOnChange={RefreshOnChange}
                                                                Select={Sequence_Validate}
                                                                Selected={Selected}
                                                                ClickOn_CameraIcon={ClickOn_CameraIcon}
                                                                setSelected_OBJ={setSelected_OBJ}
                                                                setShowAlertPopup={setShowAlertPopup}
                                                                ShowConfirmationAlert={ShowConfirmationAlert}
                                                                ShowInfoAlert={ShowInfoAlert}

                                                                Showedit={ShowEdit}
                                                                setSelectedPallet={setSelectedPallet}
                                                                setShowSettings={setShowSettings}

                                                                Navigate_to_Scanner_screen={Navigate_to_Scanner_screen}
                                                                Get_BRSBagTagList={Get_BRSBagTagList}

                                                                Operation_Close={Operation_Close}

                                                            />
                                                            :
                                                            state.FlightDetail.AircraftType == "A321-271N" ?
                                                                <A321_271N
                                                                    navigation={props.navigation}
                                                                    DynamicJsonData={DynamicJsonData}
                                                                    RefreshOnChange={RefreshOnChange}
                                                                    Select={Sequence_Validate}
                                                                    Selected={Selected}
                                                                    ClickOn_CameraIcon={ClickOn_CameraIcon}
                                                                    setSelected_OBJ={setSelected_OBJ}
                                                                    setShowAlertPopup={setShowAlertPopup}
                                                                    ShowConfirmationAlert={ShowConfirmationAlert}
                                                                    ShowInfoAlert={ShowInfoAlert}

                                                                    Showedit={ShowEdit}
                                                                    setSelectedPallet={setSelectedPallet}
                                                                    setShowSettings={setShowSettings}

                                                                    Navigate_to_Scanner_screen={Navigate_to_Scanner_screen}
                                                                    Get_BRSBagTagList={Get_BRSBagTagList}

                                                                    Operation_Close={Operation_Close}

                                                                />
                                                                :
                                                                state.FlightDetail.AircraftType == "A321-231E" ?
                                                                    <A321_231E
                                                                        navigation={props.navigation}
                                                                        DynamicJsonData={DynamicJsonData}
                                                                        RefreshOnChange={RefreshOnChange}
                                                                        Select={Sequence_Validate}
                                                                        Selected={Selected}
                                                                        setSelected_OBJ={setSelected_OBJ}
                                                                        setShowAlertPopup={setShowAlertPopup}
                                                                        ShowInfoAlert={ShowInfoAlert}
                                                                        ClickOn_CameraIcon={ClickOn_CameraIcon}
                                                                        ShowConfirmationAlert={ShowConfirmationAlert}

                                                                        Showedit={ShowEdit}
                                                                        setSelectedPallet={setSelectedPallet}
                                                                        setShowSettings={setShowSettings}

                                                                        Navigate_to_Scanner_screen={Navigate_to_Scanner_screen}
                                                                        Get_BRSBagTagList={Get_BRSBagTagList}

                                                                        Operation_Close={Operation_Close}
                                                                    />
                                                                    :
                                                                    state.FlightDetail.AircraftType == "A321-231C" ?
                                                                        <A321_231C
                                                                            navigation={props.navigation}
                                                                            DynamicJsonData={DynamicJsonData}
                                                                            RefreshOnChange={RefreshOnChange}
                                                                            Select={Sequence_Validate}
                                                                            Selected={Selected}
                                                                            setSelected_OBJ={setSelected_OBJ}
                                                                            setShowAlertPopup={setShowAlertPopup}
                                                                            ShowInfoAlert={ShowInfoAlert}
                                                                            ClickOn_CameraIcon={ClickOn_CameraIcon}
                                                                            ShowConfirmationAlert={ShowConfirmationAlert}

                                                                            Showedit={ShowEdit}
                                                                            setSelectedPallet={setSelectedPallet}
                                                                            setShowSettings={setShowSettings}

                                                                            Navigate_to_Scanner_screen={Navigate_to_Scanner_screen}
                                                                            Get_BRSBagTagList={Get_BRSBagTagList}

                                                                            Operation_Close={Operation_Close}
                                                                        />
                                                                        :
                                                                        <ComanView
                                                                            navigation={props.navigation}
                                                                            DynamicJsonData={DynamicJsonData}
                                                                            RefreshOnChange={RefreshOnChange}
                                                                            Select={Sequence_Validate}
                                                                            Selected={Selected}
                                                                            setSelected_OBJ={setSelected_OBJ}
                                                                            setShowAlertPopup={setShowAlertPopup}
                                                                            ShowInfoAlert={ShowInfoAlert}
                                                                            ClickOn_CameraIcon={ClickOn_CameraIcon}
                                                                            ShowConfirmationAlert={ShowConfirmationAlert}

                                                                            Showedit={ShowEdit}
                                                                            setSelectedPallet={setSelectedPallet}
                                                                            setShowSettings={setShowSettings}

                                                                            Navigate_to_Scanner_screen={Navigate_to_Scanner_screen}
                                                                            Get_BRSBagTagList={Get_BRSBagTagList}

                                                                            Operation_Close={Operation_Close}

                                                                        />
                        }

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
                                            dataArray.map((item) =>
                                                <DropDown
                                                    key={item.Location}
                                                    item={item}
                                                    Reset={Reset}
                                                    Selected={Selected}
                                                    dropZoneValues={dropZoneValues}
                                                    InsideOfSelectionLocation={async (items) => {

                                                        if (Selected == "") {
                                                            setShowAlertTitle("Please select Location for loading.");
                                                            setShowAlert(true);
                                                        }
                                                        else if ((state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo == 5) || (items.Location == Selected)) {
                                                            if (await Loading_Validations(Selected_OBJ)) {
                                                                console.log("nothing")
                                                            } else {
                                                                setInsideOfSelectionLocation(items);
                                                                setShowAlertPopup2(true);
                                                            }
                                                        }
                                                        else {
                                                            setInsideOfSelectionLocation(items);
                                                            setShowConfirmationPopup(true);
                                                        }

                                                    }} />
                                            )
                                        }

                                    </View>

                                </View>

                                <View style={{ width: 200, zIndex: -1, borderBottomRightRadius: 10, borderTopRightRadius: 10, borderWidth: 1, borderColor: colors.InputBorder, backgroundColor: colors.grayopacity3, }}>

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

                        {
                            ShowLockingInstrunctionImagePopup &&
                            <LockingInstrunctionImagePopup img={state.FlightDetail.LockingInstrunctionImage} Close={() => { setShowLockingInstrunctionImagePopup(false) }} />
                        }

                    </View>

                </ImageBackground >

            </ScrollView >

            {showsettings &&
                <Settings setdata={setDetailsData} close={() => { setShowSettings(false) }} selectedpallet={selectedpallet} selectedindex={(val) => {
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
                ShowScannerPopup &&
                <Scanner
                    Close={() => { setShowScannerPopup(false) }}
                    onSuccess={(e) => {
                        Scanner_Select_Location(e.data)
                    }}
                />
            }

            {
                ShowOldValuePopup &&
                <OldValuePopup
                    Title={OldValueData}
                    Override={() => { Override_api(OldValueData) }}
                    onPress={() => {
                        setOldValueData({})
                        setShowOldValuePopup(false);
                    }} />
            }

            {
                ShowConfirmationPopup &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    Title={`You are trying to load wrong ${Check_Trolley_Pellet_Containor(InsideOfSelectionLocation)} to this location, please check location and retry again`}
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
                    }} />
            }

            {
                ShowAlertPopup &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    Title={`${Selected_OBJ.Remarks.length > 60 ? Selected_OBJ.Remarks.slice(0, 60) + "..." : Selected_OBJ.Remarks} is being offloaded.`}
                    Close={() => {
                        setShowAlertPopup(false);
                        setSelected_OBJ({});
                        Selected_values.current = {};
                    }}
                    onPress={() => { ToTobe() }} />
            }

            {
                ShowIsPermissionToUnloadPopup != "" &&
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

            {
                ShowAlertPopup2 &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    Loading={true}
                    Title={`${InsideOfSelectionLocation?.Remarks} is being loaded into Compartment ${state.SelectedFlight[state.SelectedCompartmentIndex]?.CompartmentNo}.`}
                    Close={() => {
                        setShowAlertPopup2(false);
                        setReset(new Date().getTime());
                        Selected_values.current = {};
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
                />
            }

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
                        Api_call_BRS_Load();

                    }}
                    Old={() => {
                        setShowBRS_InformationPopup(false)
                        Api_call_Load_Unload(true, Selected_OBJ.LocationNo);

                    }}
                />
            }

            {
                ShowLocationLockpopup &&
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
                        setBrockenLock(false)
                        setSelected("");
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

            {
                showimageselection &&
                <ImageSelection selectedindex={(val) => { SelectedIndex(val) }} />
            }

            {
                ShowCaptureImagepopup &&
                <CaptureImageAlert
                    key={RefreCaptureImagePopup}
                    Title={Selected_values.current.LocationNo + ` Location & Compartment ${Selected_values.current.CompartmentNo}`}
                    ImageURI={ImageURI}
                    LocationNo={ConfirmationAlertData.NoFitConfirm != undefined ? ConfirmationAlertData.LocationNo : Selected}
                    MultipleImageArray={MultipleImageArray.current}
                    Delete_SelectedImage={Delete_SelectedImage}
                    RejectImage={RejectImage}
                    setShowRejectImageRemarks={setShowRejectImageRemarks}
                    ApproveImage={ApproveImage}
                    Get_Images_refresh={(setRefreshing) => Get_Images_refresh(setRefreshing, Selected_values.current)}
                    ShowZoomImage={(value) => {
                        setSelectionZoomImages(value);
                        setShowZoomImagePopup(true);
                    }}
                    isConfirmDisabled={isConfirmDisabled}
                    Close={() => {

                        if (state.FlightDetail.Signature.length < 10 && Images_changes.current) {
                            setShowAlertTitle("You haven’t confirmed your changes")
                            setShowAlert(true)
                            return;
                        }

                        setSelected_OBJ({});

                        setIsConfirmDisabled(true)
                        setSelected("");
                        setImagesURI([]);
                        MultipleImageArray.current = [];
                        setShowCaptureImagepopup(false);
                        setImageURI("")

                    }}
                    ConfirmParallelNoFit={() => {
                        setIsConfirmDisabled(true);
                        setShowCaptureImagepopup(false);
                        setIsConfirmDisabled(true)

                        if (ConfirmationAlertData.NoFitConfirm != undefined) {
                            Api_call_ConfirmParallelNoFit(MultipleImageArray.current, ConfirmationAlertData.LocationNo)
                            return;
                        }

                        Api_call_ConfirmParallelNoFit(MultipleImageArray.current, Selected)
                    }}
                    Confirm={() => {
                        setIsConfirmDisabled(true);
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

            {
                ShowImagePopup &&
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

            {
                ShowZoomImagePopup &&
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

            {
                ShowConfirmationAlertPopup &&
                <Alertpopup
                    Screen={"MasterSingle"}
                    Title={check_false(ConfirmationAlertData.NoFitConfirm) ? `Do you confirm to proceed as no fit position?` : `Do you confirm to change the action from no fit to normal ?`}
                    Close={() => {
                        setShowConfirmationAlertPopup(false);
                        setConfirmationAlertData({})
                    }}
                    onPress={async () => {
                        setShowConfirmationAlertPopup(false);
                        if (await Loading_Validations(ConfirmationAlertData)) {
                            console.log("nothing")
                        }
                        else {
                            if (check_false(ConfirmationAlertData.NoFitConfirm)) {

                                Api_call_NoFitComfirm(true, "", ConfirmationAlertData.LocationNo)
                            }
                            else {
                                Api_call_NoFitComfirm(false, "", ConfirmationAlertData.LocationNo)
                            }
                        }

                    }} />
            }

            {
                (ShowApiAlert && ApiAlertTitle !== "") &&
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

            {
                (WrongSequenceSelection && WrongSequenceMessage !== "") &&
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
                        if (ConfirmationAlertData.LocationNo != undefined) {
                            setShowConfirmationAlertPopup(true);
                        }
                        else {
                            Select(Selected_values.current);
                        }
                        setWrongSequenceMessage("")
                        setWrongSequenceSelection(false)
                    }} />
            }

            {
                ShowCustomAlertPopup &&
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
})

export default connect()(SingleCompartment);
