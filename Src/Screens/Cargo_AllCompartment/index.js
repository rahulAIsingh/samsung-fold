import {
    ImageBackground, BackHandler, Text, TouchableOpacity,
    View, Platform, SafeAreaView, StatusBar, Dimensions, ScrollView,
    PermissionsAndroid, NativeModules,
    RefreshControl
, useWindowDimensions} from 'react-native'
import React, { useCallback, useEffect, useRef, useState } from 'react';
import images from '../../Utility/Images';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import NetInfo from "@react-native-community/netinfo";

import AsyncStorage from '@react-native-async-storage/async-storage';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';

import * as Action from '../../Utility/Redux/actions';
import * as Auth from '../../Utility/Apis/auth';

const {width: screenWidth} = useWindowDimensions();
const {height: screenHeight} = useWindowDimensions();

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { connect, useDispatch, useSelector } from 'react-redux';

import Loader from '../Component/Loader';
import Special_Instructions_popup from '../Component/Special_Instructions_popup';
import SignaturePopup from '../Component/SignaturePopup';
import moment from 'moment';
import NotificationPopup from '../Component/NotificationPopup';

import SQLite from 'react-native-sqlite-2';
import Alertpopup from '../Component/Alertpopup';
let db = SQLite.openDatabase({ name: 'EreadbackDatabase.db' });

import A350900 from './Component/A350-900';
import Topdeck from './Component/Topdeck';
import ImageNotificationPopup from '../Component/ImageNotificationPopup';
import LockingInstrunctionImagePopup from '../Component/LockingInstrunctionImagePopup';
import { Rolls } from '../../Utility/Rollids';
import { Decryptions, Encryptions } from '../../Utility/Encryption';
import CaptureImageAlert from '../Component/CaptureImageAlert';
import { launchCamera } from 'react-native-image-picker';
import ZoomImagePopup from '../Component/ZoomImagePopup';
import { deleteTempFile } from '../../Utility/DeleteFile';
import ImageResizer from '@bam.tech/react-native-image-resizer';
import Const from '../../Utility/Const';
import RejectImageRemarks from '../Component/RejectImageRemarks';

const { LockUnlockModule } = NativeModules;

const Cargo_AllCompartment = (props) => {
    const state = useSelector(state => state);
    const dispatch = useDispatch();

    const [ShowLoader, setShowLoader] = useState(false);

    const [ShowSpecialInstruction, setShowSpecialInstruction] = useState(false);
    const [Special_Instructions_text, setSpecial_Instructions_text] = useState(state.FlightDetail.SpecalInstructions);

    const [ShowSignaturepopup, setShowSignaturepopup] = useState(false);

    const [ShowAlert, setShowAlert] = useState(false);
    const [ShowAlertTitle, setShowAlertTitle] = useState("");

    const [RefreshView, setRefreshView] = useState(0);

    const [TotalCheckedIn, setTotalCheckedIn] = useState("0");
    const [TotalScanned, setTotalScanned] = useState("0");

    const [NotificationList, setNotificationList] = useState([]);

    const [refreshing, setRefreshing] = useState(false);

    const [ShowLockingInstrunctionImagePopup, setShowLockingInstrunctionImagePopup] = useState(false);

    const [ShowCaptureImagepopup, setShowCaptureImagepopup] = useState(false);
    const MultipleImageArray = useRef([]);
    const [RefreCaptureImagePopup, setRefreCaptureImagePopup] = useState(1);
    const [Selected_OBJ, setSelected_OBJ] = useState({});
    const [ImageURI, setImageURI] = useState("");
    const Images_changes = useRef(false);
    const [ShowImageCaptureAIAlert, setShowImageCaptureAIAlert] = useState(false);
    const [ImagesURI, setImagesURI] = useState([]); // Store multiple images
    const [cameraPermission, setCameraPermission] = useState(false);

    const [ShowZoomImagePopup, setShowZoomImagePopup] = useState(false);
    const [SelectionZoomImages, setSelectionZoomImages] = useState("");

    const [ShowApiAlert, setShowApiAlert] = useState(false);
    const [ApiAlertTitle, setApiAlertTitle] = useState("");

    const [isConfirmDisabled, setIsConfirmDisabled] = useState(true);

    const [ShowRejectImageRemarks, setShowRejectImageRemarks] = useState([]);

    const [refreshingapi, setRefreshingapi] = useState(false);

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

    const Get_BRS_info = async () => {

        let Id = await Encryptions(state.FlightId);
        let LR = await Encryptions(state.FlightDetail.LirVersion);

        let request = {
            "FlightNo": state.FlightDetail.FlightNo,
            "FlightDate": moment(state.FlightDetail.FlightDate, "MM/DD/YYYY").format("YYYY-MM-DD").toString(),
            "LirVersion": state.FlightDetail.LirVersion,
            "CompartmentNo": 0,
            "LocationNo": "",
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "T",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ECompartmentNo": "",
            "ELirVersion": LR
        };

        let responseJson = await props.dispatch(Auth.Get_FlightBRSData(request, props, setShowLoader));

        if (responseJson.IsSuccess) {
            setShowLoader(false);
            setTotalCheckedIn(responseJson.TotalCheckedIn)
            setTotalScanned(responseJson.TotalScanned)
        }
        else {
            setShowLoader(false);

        }

    }

    useEffect(() => {

        setSpecial_Instructions_text(state.FlightDetail.SpecalInstructions);
        setRefreshView(new Date().getTime())
        setShowLoader(false)

        if (check_true(state.FlightDetail.BrsValidation)) {
            Get_BRS_info();
        }

        return () => {

        }
    }, [state.Refresh_all_screen])

    const handleBackButton = () => {
        return true;
    }

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    const SpecialLoadingInstruction_Apicall = async (SpecalInstructions) => {

        let Id = await Encryptions(state.FlightId);
        let LR = await Encryptions(state.FlightDetail.LirVersion);
        let Fnumber = await Encryptions(state.FlightDetail.FlightNo);
        let Fdate = await Encryptions(state.FlightDetail.FlightDate);

        let request = {
            "SpecalInstructions": SpecalInstructions,
            "FlightNo": Fnumber,
            "FlightDate": Fdate,
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "T",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LR
        };

        setShowLoader(true)
        let responseJson = await props.dispatch(Auth.Get_SpecialLoadingInstruction(request, props, setShowLoader));

        if (responseJson.IsSuccess) {
            setShowLoader(false);
            Update_SpecialLoadingInstruction(state.FlightId, SpecalInstructions)
        }
        else {
            setShowLoader(false);
            alert(responseJson.ResponseMessage);
        }

    }

    const Update_SpecialLoadingInstruction = async (FlightId, SpecialLoadingInstruction) => {

        let query = `UPDATE FlightLIR SET SpecalInstructions = '${SpecialLoadingInstruction}' WHERE FlightId = '${FlightId}'`;

        db.transaction(function (tx) {

            tx.executeSql(
                query,
                [],
                (tx, results) => {

                    if (results.rowsAffected > 0) {
                        console.log('Successfully FlightLIR Updation.');

                    }
                    else {
                        console.log('Failed FlightLIR Updation.');
                    }
                },
                (tx, error) => {
                    console.log('Updation FlightLIR error');
                }
            );

        });

    }

    const EreadbackComplete_validation = (image) => {

        if (image.trim() == "") {
            setShowAlertTitle("Signature Required")
            setShowAlert(true);
        }
        else {
            setShowSignaturepopup(false)
            EreadbackComplete_APi(image);
        }

    }

    const EreadbackComplete_APi = async (image) => {

        let Id = await Encryptions(state.FlightId);
        let LR = await Encryptions(state.FlightDetail.LirVersion);
        let Fnumber = await Encryptions(state.FlightDetail.FlightNo);
        let Fdate = await Encryptions(state.FlightDetail.FlightDate);

        let signature = await Encryptions(image);

        let request = {
            "Signature": signature,
            "FlightNo": Fnumber,
            "FlightDate": Fdate,
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "T",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LR,
        };

        setShowLoader(true)
        let responseJson = await props.dispatch(Auth.EReadbackFinal(request, props, setShowLoader));

        if (responseJson.IsSuccess) {
            setShowLoader(false);
            if (responseJson.IsEreadbackFinal) {

                setShowAlert(true);
                setShowAlertTitle(responseJson.ResponseMessage)
                props.dispatch(Action.SetRefresh_local_data_array(0));

                props.navigation.reset({
                    index: 0,
                    routes: [{ name: 'Dashboard' }],
                });
            }
            else {

                setShowAlert(true);
                setShowAlertTitle(responseJson.ResponseMessage)
            }
        }
        else {
            setShowLoader(false);

            setShowAlert(true);
            setShowAlertTitle(responseJson.ResponseMessage)
        }

    }

    const GetNotificationList = async (setloader) => {

        let Id = await Encryptions(state.FlightId);
        let LR = await Encryptions(state.FlightDetail.LirVersion);

        let request = {

            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "T",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LR
        };

        setloader(true)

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

        setShowLoader(true)

        let Id = await Encryptions(state.FlightId);
        let LR = await Encryptions(state.FlightDetail.LirVersion);

        let request = {

            "NotificationID": item.NotificationID,
            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
            "UserName": await AsyncStorage.getItem("UserId"),
            "SerialNo": await AsyncStorage.getItem("SerialNo"),
            "App": "T",
            "AppVersion": Const.Appversion,
            "EFlightID": Id,
            "ELirVersion": LR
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
        if (item.CompartmentNo == '0') {
            dispatch(Action.Set_Deck("Top"));
        }
        else {
            dispatch(Action.Set_Deck("Lower"));
            dispatch(Action.SetSelectedCompartment(item.CompartmentNo - 1));
        }
        props.navigation.push("Cargo_SingleCompartment");
    }

    const onRefresh = () => {
        GetNotificationList(setRefreshing);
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
            let LNo = await Encryptions(Selected_OBJ.LocationNo);
            let CNo = await Encryptions(Selected_OBJ.CompartmentNo);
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
            let LNo = await Encryptions(Selected_OBJ.LocationNo);
            let CNo = await Encryptions(Selected_OBJ.CompartmentNo);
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

    const Api_call_LockImage_UnlockImage = async (image, Selected) => {

        try {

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

            if (statusCount.ApprovedImages == image.length && image.length != 0 && Rolls[state.RoleName] == "Master" && Selected_OBJ.CompartmentNo != 5) {
                IsLock = true;
            }
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LV = await Encryptions(state.FlightDetail.LirVersion);
            let LNo = await Encryptions(Selected_OBJ.LocationNo);
            let CNo = await Encryptions(Selected_OBJ.CompartmentNo);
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

            if (responseJson.IsSuccess) {

                Images_changes.current = false;
                MultipleImageArray.current = [];

                ImagesURI.forEach((img) => {
                    deleteTempFile(img.uri);
                });

                setImagesURI([]);

                Lock_Unlock_Location(IsLock, false, image, Selected_OBJ.LocationNo, state.FlightId, Selected_OBJ.CompartmentNo)

                setSelected_OBJ({});

                props.dispatch(Action.SetRefresh_LIR_Api(new Date().getTime()));
            }
            else {

                AsyncStorage.removeItem("InProgresslocation")

                setShowLoader(false);

                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }

            setImageURI("");

        } catch (error) {

        }
        finally {
            setShowLoader(false);
        }

    }

    const Lock_Unlock_Location = async (IsLocked, IsBroken, images, LocationNo, FlightId, CompartmentNo) => {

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

        let query = `UPDATE Locations SET IsLocked = '${IsLocked}', UpdatedOn = '${moment().utc().format("YYYY-MM-DD HH:mm:ss")}', IsBroken = '${IsBroken}', LocationImage = '${images.length}', PendingImages = '${statusCount.PendingImages}', RejectedImages = '${statusCount.RejectedImages}', ApprovedImages = '${statusCount.ApprovedImages}' WHERE LocationNo = '${LocationNo}' AND FlightId = '${FlightId}' AND CompartmentNo = '${CompartmentNo}'`;


        db.transaction(function (tx) {

            tx.executeSql(
                query,
                [],
                (tx, results) => {

                    if (results.rowsAffected > 0) {

                        AsyncStorage.removeItem("InProgresslocation")

                    }
                    else {
                        AsyncStorage.removeItem("InProgresslocation")
                        console.log('Failed lock unlock Updation.');
                        setShowLoader(false);
                    }
                },
                (tx, error) => {
                    setShowLoader(false);
                    AsyncStorage.removeItem("InProgresslocation")
                }
            );

        });

    }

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

            setImageURI({
                uri: result.uri,
                fileName: result.name,
                type: 'image/webp',
            });

            if (state.FlightDetail.IsAIEnableOn == "Device") {

                checkLock(response.assets[0], result);
            }
            else {
                setShowLoader(false);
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
                setIsConfirmDisabled(false);
                setShowLoader(false);
            }

        } catch (error) {
            console.log('WebP conversion failed');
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

    const Get_Images = async (value) => {

        try {
            setShowLoader(true);

            let Id = await Encryptions(state.FlightId);
            let LNo = await Encryptions(value.LocationNo);
            let CNo = await Encryptions(value.CompartmentNo);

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
                setSelected_OBJ(value);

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
        finally {
            setShowLoader(false);
        }

    }

    const Checklist_Api = async (item) => {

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
                "ELirVersion": LV,
                "IsCheckFlag": !check_true(item.IsCheckFlag)
            }

            let responseJson = await props.dispatch(Auth.ChecklistAcceptance(request, props, setShowLoader));

            if (responseJson.IsSuccess) {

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
            let CNo = await Encryptions(value.CompartmentNo);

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

                    <View key={RefreshView} style={{ flex: 1, width: "100%" }} >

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

                                    <View style={{ flexDirection: 'row', marginLeft: 4, alignItems: 'center' }}>

                                        <Text style={{ fontSize: FontSize.Size11, fontWeight: '300', color: colors.primary, }}>Time Sent:</Text>

                                        <Text style={{ fontSize: FontSize.Size11, fontWeight: '700', color: colors.primary, }}> {state.FlightDetail.PreparedTimeSent}</Text>

                                    </View>

                                </View>

                            </View>

                            <View style={{ paddingHorizontal: 8, justifyContent: 'center', paddingVertical: 7 }}>

                                <Text style={{ fontSize: FontSize.Size14, fontWeight: '700', color: colors.primary, }}>{state.FlightDetail.AircraftType}</Text>

                            </View>

                        </View>

                        <View style={{ flexDirection: 'row', paddingHorizontal: 16, marginTop: 5, justifyContent: 'space-between', alignItems: 'center' }}>

                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                <TouchableOpacity activeOpacity={0.8} onPress={() => { props.navigation.navigate("Cargo_FlightView") }} style={{ flexDirection: 'row', alignItems: 'center', zIndex: 0 }} >

                                    <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, marginRight: 5 }} />

                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.primary, marginTop: -1.5 }}>Flight View</Text>

                                </TouchableOpacity>

                                {state.ShowNotificationImage &&
                                    <TouchableOpacity activeOpacity={1} onPress={() => { GetNotificationList(setShowLoader) }} style={{ padding: 6, marginLeft: 10, }}>

                                        <MaterialCommunityIcons name='bell' size={FontSize.Size20} color={colors.DotActive} />

                                        {state.ShownotificationDot && <View style={{ height: 10, width: 10, borderRadius: 5, backgroundColor: colors.PartialReadback, position: 'absolute', top: 5, right: 5, zIndex: 1 }} />}

                                    </TouchableOpacity>
                                }

                                {state.FlightDetail.LockingInstrunctionImage != "" &&
                                    <TouchableOpacity activeOpacity={1} onPress={() => { setShowLockingInstrunctionImagePopup(true) }} style={{ padding: 6, marginLeft: 6, }}>

                                        <Entypo name='lock' size={FontSize.Size20} color={colors.DotActive} />

                                    </TouchableOpacity>}


                            </View>

                            {
                                check_true(state.FlightDetail.BrsValidation) &&
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                                    <Text style={{ fontSize: FontSize.Size15, fontWeight: '700', color: colors.black, }}>{`Baggage Count - ${TotalScanned}/${TotalCheckedIn}`}</Text>

                                </View>
                            }

                            {Rolls[state.RoleName] == "Master" && state.FlightDetail.Signature.length < 5 ?
                                < TouchableOpacity activeOpacity={1} onPress={() => { setShowSignaturepopup(true) }} style={{ paddingHorizontal: 20, borderRadius: 10, backgroundColor: colors.DotActive, paddingVertical: 4 }}>

                                    <Text style={{ fontSize: FontSize.Size14, fontWeight: '600', color: colors.white, }}>eReadback Complete</Text>

                                </TouchableOpacity>
                                :
                                <View />
                            }

                        </View>

                        <View style={{ height: '83%', marginTop: 5, }}>

                            <Topdeck navigation={props.navigation} onLongPress={(item) => { Checklist_Api(item); }} onPress={(item) => { Get_Images(item); }} />

                            <View style={{ height: 1, marginVertical: 5, width: "100%", backgroundColor: colors.InputBorder }} />

                            <A350900 navigation={props.navigation} onLongPress={(item) => { Checklist_Api(item); }} onPress={(item) => { Get_Images(item); }} />

                        </View>

                        {
                            ShowLockingInstrunctionImagePopup &&
                            <LockingInstrunctionImagePopup img={state.FlightDetail.LockingInstrunctionImage} Close={() => { setShowLockingInstrunctionImagePopup(false) }} />
                        }

                    </View>

                </ImageBackground>

            </ScrollView >

            {
                ShowCaptureImagepopup &&
                <CaptureImageAlert
                    key={RefreCaptureImagePopup}
                    Title={Selected_OBJ.CompartmentNo == "0" ? Selected_OBJ.LocationNo + ` Location Top Deck` : Selected_OBJ.LocationNo + ` Location & Compartment ${Selected_OBJ.CompartmentNo} Lower Deck`}
                    MultipleImageArray={MultipleImageArray.current}
                    Delete_SelectedImage={Delete_SelectedImage}
                    RejectImage={RejectImage}
                    setShowRejectImageRemarks={setShowRejectImageRemarks}
                    ApproveImage={ApproveImage}
                    ShowZoomImage={(value) => {
                        setSelectionZoomImages(value);
                        setShowZoomImagePopup(true);
                    }}
                    Get_Images_refresh={(setRefreshing) => Get_Images_refresh(setRefreshing, Selected_OBJ)}
                    isConfirmDisabled={isConfirmDisabled}
                    Close={() => {

                        if (state.FlightDetail.Signature.length < 10 && Images_changes.current) {
                            setShowAlertTitle("You haven’t confirmed your changes")
                            setShowAlert(true)
                            return;
                        }
                        setIsConfirmDisabled(true)
                        setImagesURI([]);
                        MultipleImageArray.current = [];
                        setShowCaptureImagepopup(false);
                        setImageURI("")
                    }}
                    Confirm={() => {
                        setIsConfirmDisabled(true)
                        setShowCaptureImagepopup(false);
                        setIsConfirmDisabled(true)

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

            {
                ShowZoomImagePopup &&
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
                (ShowApiAlert && ApiAlertTitle !== "") &&
                <Alertpopup
                    Title={ApiAlertTitle}
                    Close={() => {
                        setApiAlertTitle("");
                        setShowApiAlert(false);
                    }}
                    onPress={() => {
                        setShowApiAlert(false);
                        setApiAlertTitle("")
                    }} />
            }

            {
                ShowSpecialInstruction &&
                <Special_Instructions_popup
                    Close={() => { setShowSpecialInstruction(false) }}
                    onPress={(text) => {
                        SpecialLoadingInstruction_Apicall(text);
                        setSpecial_Instructions_text(text);
                        setShowSpecialInstruction(false)
                    }}
                    defaultValue={Special_Instructions_text}
                />
            }

            {
                ShowSignaturepopup &&
                <SignaturePopup
                    Close={() => { setShowSignaturepopup(false) }}
                    onPress={(image) => {

                        EreadbackComplete_validation(image)
                    }}
                />
            }

            {state.ImageNotificationMessage != "" &&
                <ImageNotificationPopup
                    data={NotificationList}
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    onPress={(item) => { ReadNotification(item) }}
                />}

            {state.Show_Notification && <NotificationPopup />}

            {(ShowAlert && ShowAlertTitle !== "") &&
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

            {ShowLoader && <Loader visible={ShowLoader} />}

        </View >
    )
}

export default connect()(Cargo_AllCompartment);
