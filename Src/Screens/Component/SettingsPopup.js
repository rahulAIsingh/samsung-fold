import { StyleSheet, Text, TouchableOpacity, View, TextInput } from 'react-native'
import { useEffect, useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";
import * as Action from '../../Utility/Redux/actions';

import { connect, useSelector } from 'react-redux';
import { Dropdown } from 'react-native-element-dropdown';
import Alertpopup from './Alertpopup';
import SQLite from 'react-native-sqlite-2';
let db = SQLite.openDatabase({ name: 'EreadbackDatabase.db' });
import * as Auth from '../../Utility/Apis/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Loader from './Loader';

import DeviceInfo from 'react-native-device-info';
import { Encryptions } from '../../Utility/Encryption';
import { checkRemarkExists } from '../../Utility/Remarksfinding';
import Const from '../../Utility/Const';


const SettingsPopup = (props) => {
    const state = useSelector(state => state);

    const [remarks, setRemarks] = useState("");
    const [oldremarks, setOldRemarks] = useState("");
    const [deleteOption, setDeleteOption] = useState("");
    const [addOption, setAddOption] = useState("");
    const [delOption, setDelOption] = useState("");

    const [ShowAlertPopup, setShowAlertPopup] = useState();
    const [alerttitle, setAlertTitle] = useState("");
    const [ShowOk, setShowOk] = useState(false);
    const [ShowLoader, setShowLoader] = useState(false);

    const [IsTablet, setIsTablet] = useState(false);

    const deleteOptions = [
        { label: 'Empty Container(X)', value: 'X' },
        { label: 'Empty Space (N)', value: 'N' }
    ];

    const deleteMoveOptions = [
        { label: 'Empty Container(X)', value: 'X' },
        { label: 'Empty Space (N)', value: 'N' }
    ];

    const [deleteMoveOption, setDeleteMoveOption] = useState("");

    const [selectedSwap, setSelectedSwap] = useState("");
    const [swapList, setSwapList] = useState([
        { label: '12L', value: '12L' },
        { label: '12R', value: '12R' },
        { label: '24P', value: '24P' },
        { label: '23P', value: '23P' },
        { label: '21L', value: '21L' },
        { label: '21R', value: '21R' }
    ]);


    const [selectedMove, setSelectedMove] = useState("");
    const [moveList, setMoveList] = useState(
        [
            { label: '14R', value: '14R' },
            { label: '12R', value: '12R' },
            { label: '24P', value: '24P' },
            { label: '23P', value: '23P' },
            { label: '11L', value: '11L' },
            { label: '21R', value: '21R' }
        ]
    );

    const [no, setNo] = useState("");
    const [type, setType] = useState("");
    const [destination, setDestination] = useState("");
    const [editpieces, setEditPieces] = useState("");
    const [pieces, setPieces] = useState("");
    const [weight, setWeight] = useState("");
    const [checkflag, setcheckflag] = useState(false);
    const [selectedRemarks, setSelectedRemarks] = useState("");
    const [delno, setDelNo] = useState("");
    const [deltype, setDelType] = useState("X");
    const [deldestination, setDelDestination] = useState("");
    const [delpieces, setDelPieces] = useState("");
    const [delweight, setDelWeight] = useState("");
    const { selectedpallet, selectedindex, Close, setShowApiAlert, setApiAlertTitle, Selected_OBJ } = props;

    useEffect(() => {

        setIsTablet(DeviceInfo.isTablet())
        return () => {

        }
    }, [])

    useEffect(() => {

        if (selectedindex == 3) {
            const filtered = state.SwapList.filter((item) => {
                return item.label.length == selectedpallet.length && item.label != selectedpallet
            })
            setSwapList(filtered)
        }


        if (selectedindex == 4) {

            const filteredmove = state.SwapList.filter((item) => {
                return item.label.length == selectedpallet.length && item.label != selectedpallet
            })
            setMoveList(filteredmove)

        }
        if (selectedpallet !== "") {

            if (DeviceInfo.isTablet()) {
                fetchDetailsFromDatabase()
            }
            else {
                setRemarks(Selected_OBJ.Remarks)
                setOldRemarks(Selected_OBJ.Remarks)
                setEditPieces(Selected_OBJ.Pieces)
            }

        }

        return () => {

        }

    }, [])


    const fetchDetailsFromDatabase = () => {

        let val = ""
        if (selectedpallet.endsWith("P")) {
            val = "SELECT * FROM Pallets where LocationNo ='" + selectedpallet + "' and (CompartmentNo=1 or CompartmentNo=2 or CompartmentNo=3 or CompartmentNo=4) AND FlightId ='" + state.FlightId + "'"
        }

        else if (selectedpallet.length > 2 && selectedindex == 3) {
            val = "SELECT * FROM Locations WHERE LocationNo like '" + selectedpallet.substring(0, 2) + "%' AND FlightId ='" + state.FlightId + "'"
        }

        else {
            val = "SELECT * FROM Locations where LocationNo ='" + selectedpallet + "' and (CompartmentNo=1 or CompartmentNo=2 or CompartmentNo=3 or CompartmentNo=4 or CompartmentNo=5) AND FlightId ='" + state.FlightId + "' "
        }

        db.transaction((tx) => {
            tx.executeSql(
                val,
                [],
                (tx, results) => {
                    let data = [];
                    for (let i = 0; i < results.rows.length; i++) {
                        data.push(results.rows.item(i))
                    }

                    setRemarks(data[0].Remarks)
                    setOldRemarks(data[0].Remarks)
                    setEditPieces(data[0].Pieces)

                },
                (tx, error) => console.log("error")
            );
        });
    };

    const filterDataMove = (item) => {
        let val = ""

        let name = item
        if (name.endsWith("P")) {
            val = "SELECT * FROM Pallets where LocationNo ='" + name + "' and (CompartmentNo=1 or CompartmentNo=2 or CompartmentNo=3 or CompartmentNo=4) AND FlightId =" + state.FlightId
        }
        else {
            val = "SELECT * FROM Locations where LocationNo ='" + name + "' and (CompartmentNo=1 or CompartmentNo=2 or CompartmentNo=3 or CompartmentNo=4 or CompartmentNo=5) AND FlightId =" + state.FlightId
        }

        db.transaction((tx) => {
            tx.executeSql(
                val,
                [],
                async (tx, results) => {
                    let data = [];
                    for (let i = 0; i < results.rows.length; i++) {
                        data.push(results.rows.item(i))
                    }

                    setSelectedRemarks(data[0].Remarks)
                    return data[0].Remarks

                },
                (tx, error) => console.log("error")
            );
        });
    }


    const onClick = async () => {

        let request = "";

        if (DeviceInfo.isTablet()) {

            if (selectedindex == 0) {

                if (state.SelectedCompartmentIndex !== 4) {
                    if (addOption == "") {
                        setAlertTitle("Please Select An Option For Baggage")
                        setShowAlertPopup(true)
                    }

                    else if (no.trim() != "" && destination.trim() != "" && type.trim() != ""
                    ) {
                        let val = no + "\n" + " " + destination + " " + type

                        if (pieces !== "")
                            val = val + "\n" + " " + pieces + " pcs"

                        if (weight !== "") {
                            if (pieces !== "")
                                val = val + weight + " kg"
                            else {
                                val = val + "\n" + " " + weight + " kg"
                            }

                        }
                        val = val + "(" + addOption.charAt(0) + ")"

                        let Id = await Encryptions(state.FlightId);
                        let LV = await Encryptions(state.FlightDetail.LirVersion);
                        let LNo = await Encryptions(selectedpallet);
                        let CNo = await Encryptions(state.SelectedCompartmentIndex + 1);
                        let FN = await Encryptions(state.FlightDetail.FlightNo);
                        let FD = await Encryptions(state.FlightDetail.FlightDate);

                        let ControllerOperations = [
                            {
                                "Action": "add",
                                "LocationNo": LNo,
                                "ContainerNo": no.trim(),
                                "Destination": destination.trim(),
                                "BaggageType": type.trim(),
                                "NumberOfPieces": pieces.trim(),
                                "Weight": weight.trim(),
                                "MaterialType": addOption.charAt(0),
                                "Remarks": val,
                                "OldRemarks": "N",
                                "OldLocation": "",
                                "ECompartmentNo": CNo,
                            }
                        ]

                        request = {
                            "EFlightId": Id,
                            "ELirVersion": LV,
                            "ControllerOperations": ControllerOperations,
                            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                            "UserName": await AsyncStorage.getItem("UserId"),
                            "SerialNo": await AsyncStorage.getItem("SerialNo"),
                            "App": "T",
                            "AppVersion": Const.Appversion,
                            "FlightNo": FN,
                            "FlightDate": FD
                        }

                        UpdateLocation(request)
                    }
                    else {
                        setAlertTitle("Please fill all the details")
                        setShowAlertPopup(true)
                    }

                }
                else if (state.SelectedCompartmentIndex == 4) {

                    if (destination.trim() != "" && type.trim() != "") {
                        let val = ""
                        if (no !== "")
                            val = no + "\n" + " "

                        val = val + destination + " " + type

                        if (pieces !== "")
                            val = val + "\n" + " " + pieces + " pcs"

                        if (weight !== "") {
                            if (pieces !== "")
                                val = val + weight + " kg"
                            else {
                                val = val + "\n" + " " + weight + " kg"
                            }

                        }

                        if (addOption !== "") {
                            val = val + "(" + addOption.charAt(0) + ")"
                        }

                        let Id = await Encryptions(state.FlightId);
                        let LV = await Encryptions(state.FlightDetail.LirVersion);
                        let LNo = await Encryptions(selectedpallet);
                        let CNo = await Encryptions(state.SelectedCompartmentIndex + 1);
                        let FN = await Encryptions(state.FlightDetail.FlightNo);
                        let FD = await Encryptions(state.FlightDetail.FlightDate);

                        let ControllerOperations = [
                            {
                                "Action": "add",

                                "LocationNo": LNo,
                                "ContainerNo": no.trim(),
                                "Destination": destination.trim(),
                                "BaggageType": type.trim(),
                                "NumberOfPieces": pieces.trim(),
                                "Weight": weight.trim(),
                                "MaterialType": addOption.charAt(0),
                                "Remarks": val,
                                "OldRemarks": "X",
                                "OldLocation": "",
                                "ECompartmentNo": CNo,
                            }
                        ]

                        request = {
                            "EFlightId": Id,
                            "ELirVersion": LV,
                            "ControllerOperations": ControllerOperations,
                            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                            "UserName": await AsyncStorage.getItem("UserId"),
                            "SerialNo": await AsyncStorage.getItem("SerialNo"),
                            "App": "T",
                            "AppVersion": Const.Appversion,
                            "FlightNo": FN,
                            "FlightDate": FD
                        }

                        UpdateLocation(request)

                    }
                    else {
                        if (destination == "")
                            setAlertTitle("Please fill Destination Detail")

                        else
                            setAlertTitle("Please fill Type Detail")

                        setShowAlertPopup(true)
                    }

                }

            }

            else if (selectedindex == 1) {

                if (remarks.trim() == "") {
                    setAlertTitle("Please Enter Remarks")
                    setShowAlertPopup(true);

                    return;
                }

                const result = checkRemarkExists(state.FlightDetail, remarks);

                if (result.exists) {
                    setAlertTitle("Duplicate remark detected. Remark already exists at " + result.location);
                    setShowOk(true);
                    setShowAlertPopup(true);

                    return;
                }

                let Id = await Encryptions(state.FlightId);
                let LV = await Encryptions(state.FlightDetail.LirVersion);
                let LNo = await Encryptions(selectedpallet);
                let CNo = await Encryptions(state.SelectedCompartmentIndex + 1);
                let FN = await Encryptions(state.FlightDetail.FlightNo);
                let FD = await Encryptions(state.FlightDetail.FlightDate);

                let ControllerOperations = [
                    {
                        "Action": "edit",
                        "LocationNo": LNo,
                        "ContainerNo": "",
                        "Destination": "",
                        "BaggageType": "",
                        "NumberOfPieces": editpieces,
                        "Weight": 0,
                        "MaterialType": "",
                        "Remarks": remarks,
                        "OldRemarks": oldremarks,
                        "OldLocation": "",
                        "ECompartmentNo": CNo
                    }
                ]
                request = {
                    "EFlightID": Id,
                    "ELirVersion": LV,
                    "ControllerOperations": ControllerOperations,
                    "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                    "UserName": await AsyncStorage.getItem("UserId"),
                    "SerialNo": await AsyncStorage.getItem("SerialNo"),
                    "App": "T",
                    "AppVersion": Const.Appversion,
                    "FlightNo": FN,
                    "FlightDate": FD
                }

                if (remarks != oldremarks) {
                    UpdateLocation(request)
                }
                else {
                    Close()
                }

            }

            else if (selectedindex == 2) {

                if (deleteOption !== "" && deleteOption == "N") {

                    let Id = await Encryptions(state.FlightId);
                    let LV = await Encryptions(state.FlightDetail.LirVersion);
                    let LNo = await Encryptions(selectedpallet);
                    let CNo = await Encryptions(state.SelectedCompartmentIndex + 1);
                    let FN = await Encryptions(state.FlightDetail.FlightNo);
                    let FD = await Encryptions(state.FlightDetail.FlightDate);

                    let ControllerOperations = [
                        {
                            "Action": "delete",
                            "LocationNo": LNo,
                            "ContainerNo": "",
                            "Destination": "",
                            "BaggageType": "",
                            "NumberOfPieces": "",
                            "Weight": 0,
                            "MaterialType": "",
                            "Remarks": deleteOption,
                            "OldRemarks": oldremarks,
                            "OldLocation": "",
                            "ECompartmentNo": CNo
                        }
                    ]
                    request = {
                        "EFlightID": Id,
                        "ELirVersion": LV,
                        "ControllerOperations": ControllerOperations,
                        "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                        "UserName": await AsyncStorage.getItem("UserId"),
                        "SerialNo": await AsyncStorage.getItem("SerialNo"),
                        "App": "T",
                        "AppVersion": Const.Appversion,
                        "FlightNo": FN,
                        "FlightDate": FD
                    }

                    UpdateLocation(request)

                }
                else if (deleteOption !== "" && deleteOption == "X") {

                    if (state.SelectedCompartmentIndex !== 4) {
                        if (delOption !== "" && delno.trim() != "" && deldestination.trim() != "") {
                            let val = delno + "\n" + " " + deldestination + " " + deltype

                            if (delpieces !== "")
                                val = val + "\n" + " " + delpieces + " pcs"

                            if (delweight !== "") {
                                if (delpieces !== "")
                                    val = val + delweight + " kg"
                                else {
                                    val = val + "\n" + " " + delweight + " kg"
                                }

                            }
                            val = val + "(" + delOption.charAt(0) + ")";

                            let Id = await Encryptions(state.FlightId);
                            let LV = await Encryptions(state.FlightDetail.LirVersion);
                            let LNo = await Encryptions(selectedpallet);
                            let CNo = await Encryptions(state.SelectedCompartmentIndex + 1);
                            let FN = await Encryptions(state.FlightDetail.FlightNo);
                            let FD = await Encryptions(state.FlightDetail.FlightDate);

                            let ControllerOperations = [
                                {
                                    "Action": "delete",
                                    "LocationNo": LNo,
                                    "ContainerNo": delno,
                                    "Destination": deldestination,
                                    "BaggageType": deltype,
                                    "NumberOfPieces": delpieces,
                                    "Weight": delweight,
                                    "MaterialType": delOption.charAt(0),
                                    "Remarks": val,
                                    "OldRemarks": oldremarks,
                                    "OldLocation": "",
                                    "ECompartmentNo": CNo
                                }
                            ]

                            request = {
                                "EFlightID": Id,
                                "ELirVersion": LV,
                                "ControllerOperations": ControllerOperations,
                                "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                                "UserName": await AsyncStorage.getItem("UserId"),
                                "SerialNo": await AsyncStorage.getItem("SerialNo"),
                                "App": "T",
                                "AppVersion": Const.Appversion,
                                "FlightNo": FN,
                                "FlightDate": FD

                            }

                            UpdateLocation(request)

                        }
                        else {
                            setAlertTitle("Please fill all the details")
                            setShowAlertPopup(true)
                        }

                    }
                    else if (state.SelectedCompartmentIndex == 4) {

                        let Id = await Encryptions(state.FlightId);
                        let LV = await Encryptions(state.FlightDetail.LirVersion);
                        let LNo = await Encryptions(selectedpallet);
                        let CNo = await Encryptions(state.SelectedCompartmentIndex + 1);
                        let FN = await Encryptions(state.FlightDetail.FlightNo);
                        let FD = await Encryptions(state.FlightDetail.FlightDate);

                        let ControllerOperations = [
                            {
                                "Action": "delete",

                                "LocationNo": LNo,
                                "ContainerNo": "",
                                "Destination": "",
                                "BaggageType": "",
                                "NumberOfPieces": "",
                                "Weight": 0,
                                "MaterialType": "",
                                "Remarks": deleteOption,
                                "OldRemarks": oldremarks,
                                "OldLocation": "",
                                "ECompartmentNo": CNo
                            }
                        ]
                        request = {
                            "EFlightID": Id,
                            "ELirVersion": LV,
                            "ControllerOperations": ControllerOperations,
                            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                            "UserName": await AsyncStorage.getItem("UserId"),
                            "SerialNo": await AsyncStorage.getItem("SerialNo"),
                            "App": "T",
                            "AppVersion": Const.Appversion,
                            "FlightNo": FN,
                            "FlightDate": FD

                        }

                        UpdateLocation(request)
                    }

                }
                else {
                    setAlertTitle("Please select an option")
                    setShowAlertPopup(true)
                }
            }

            else if (selectedindex == 3) {
                if (selectedSwap == "") {
                    setAlertTitle("Please select an option")
                    setShowAlertPopup(true)
                }

            }

            else if (selectedindex == 4) {

                if (selectedMove != "") {

                    let to = selectedRemarks

                    if (selectedMove !== "") {
                        to = selectedRemarks
                    }

                    if (to !== "N" && to !== "X") {
                        setAlertTitle("Please delete the existing container from the 'TO' location and then move the current container")
                        setShowAlertPopup(true)
                    }

                    else {

                        if (deleteMoveOption == "") {
                            setcheckflag(true)
                        }
                        else {

                            if (deleteMoveOption !== "" && deleteMoveOption == "N") {
                                let ControllerOperations = [
                                    {
                                        "Action": "move",
                                        "FlightID": state.FlightId,
                                        "LirVersion": state.FlightDetail.LirVersion,
                                        "CompartmentNo": selectedMove.charAt(0),
                                        "LocationNo": selectedMove,
                                        "ContainerNo": "",
                                        "Destination": "",
                                        "BaggageType": "",
                                        "NumberOfPieces": "",
                                        "Weight": 0,
                                        "MaterialType": "",
                                        "Remarks": oldremarks,
                                        "OldRemarks": deleteMoveOption,
                                        "OldLocation": "",
                                        "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                                        "UserId": await AsyncStorage.getItem("UserId"),
                                        "FlightNo": state.FlightDetail.FlightNo,
                                        "SerialNo": await AsyncStorage.getItem("SerialNo")

                                    },
                                    {
                                        "Action": "move",
                                        "FlightID": state.FlightId,
                                        "LirVersion": state.FlightDetail.LirVersion,
                                        "CompartmentNo": state.SelectedCompartmentIndex + 1,
                                        "LocationNo": selectedpallet,
                                        "ContainerNo": "",
                                        "Destination": "",
                                        "BaggageType": "",
                                        "NumberOfPieces": "",
                                        "Weight": 0,
                                        "MaterialType": "",
                                        "Remarks": deleteMoveOption,
                                        "OldRemarks": oldremarks,
                                        "OldLocation": "",
                                        "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                                        "UserId": await AsyncStorage.getItem("UserId"),
                                        "FlightNo": state.FlightDetail.FlightNo,
                                        "SerialNo": await AsyncStorage.getItem("SerialNo")

                                    }
                                ]

                                let request = {

                                    "ControllerOperations": ControllerOperations,
                                    "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                                    "UserName": await AsyncStorage.getItem("UserId"),
                                    "SerialNo": await AsyncStorage.getItem("SerialNo"),
                                    "App": "T",
                                    "AppVersion": Const.Appversion,
                                    "FlightNo": state.FlightDetail.FlightNo,
                                    "FlightDate": state.FlightDetail.FlightDate
                                }

                                UpdateLocation(request)
                            }
                            else if (deleteMoveOption !== "" && deleteMoveOption == "X") {
                                if (delOption !== "" && delno.trim() != "" && deldestination.trim() != "" && deltype.trim() != "") {

                                    let val = delno + "\n" + " " + deldestination + " " + deltype

                                    if (delpieces !== "")
                                        val = val + "\n" + " " + delpieces + " pcs"

                                    if (delweight !== "") {
                                        if (delpieces !== "")
                                            val = val + delweight + " kg"
                                        else {
                                            val = val + "\n" + " " + delweight + " kg"
                                        }

                                    }
                                    val = val + "(" + delOption.charAt(0) + ")"

                                    let ControllerOperations = [
                                        {
                                            "Action": "move",
                                            "FlightID": state.FlightId,
                                            "LirVersion": state.FlightDetail.LirVersion,
                                            "CompartmentNo": selectedMove.charAt(0),
                                            "LocationNo": selectedMove,
                                            "ContainerNo": "",
                                            "Destination": "",
                                            "BaggageType": "",
                                            "NumberOfPieces": "",
                                            "Weight": 0,
                                            "MaterialType": "",
                                            "Remarks": oldremarks,
                                            "OldRemarks": selectedRemarks,
                                            "OldLocation": "",
                                            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                                            "UserId": await AsyncStorage.getItem("UserId"),
                                            "FlightNo": state.FlightDetail.FlightNo,
                                            "SerialNo": await AsyncStorage.getItem("SerialNo")

                                        },
                                        {
                                            "Action": "move",
                                            "FlightID": state.FlightId,
                                            "LirVersion": state.FlightDetail.LirVersion,
                                            "CompartmentNo": state.SelectedCompartmentIndex + 1,
                                            "LocationNo": selectedpallet,
                                            "ContainerNo": "",
                                            "Destination": "",
                                            "BaggageType": "",
                                            "NumberOfPieces": "",
                                            "Weight": 0,
                                            "MaterialType": "",
                                            "Remarks": val,
                                            "OldRemarks": oldremarks,
                                            "OldLocation": "",

                                            "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                                            "UserId": await AsyncStorage.getItem("UserId"),
                                            "FlightNo": state.FlightDetail.FlightNo,
                                            "SerialNo": await AsyncStorage.getItem("SerialNo")


                                        }
                                    ]

                                    let request = {

                                        "ControllerOperations": ControllerOperations,
                                        "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                                        "UserName": await AsyncStorage.getItem("UserId"),
                                        "SerialNo": await AsyncStorage.getItem("SerialNo"),
                                        "App": "T",
                                        "AppVersion": Const.Appversion,
                                        "FlightNo": state.FlightDetail.FlightNo,
                                        "FlightDate": state.FlightDetail.FlightDate
                                    }

                                    UpdateLocation(request)

                                }
                                else {
                                    setAlertTitle("Please fill all the details")
                                    setShowAlertPopup(true)
                                }


                            }
                            else {
                                setAlertTitle("Please select an option")
                                setShowAlertPopup(true)
                            }
                        }


                    }
                }
                else {
                    setAlertTitle("Please select an option")
                    setShowAlertPopup(true)
                }
            }

        }
        else {

            if (selectedindex == 1) {

                if (remarks.trim() == "") {
                    setAlertTitle("Please Enter Remarks")
                    setShowAlertPopup(true)

                    return;
                }

                const result = checkRemarkExists(state.FlightDetail, remarks);

                if (result.exists) {

                    setAlertTitle("Duplicate remark detected. Remark already exists at " + result.location);
                    setShowOk(true);
                    setShowAlertPopup(true);

                    return;
                }

                let Id = await Encryptions(state.FlightId);
                let LV = await Encryptions(state.FlightDetail.LirVersion);
                let LNo = await Encryptions(selectedpallet);
                let CNo = await Encryptions(Selected_OBJ.CompartmentNo);
                let FN = await Encryptions(state.FlightDetail.FlightNo);
                let FD = await Encryptions(state.FlightDetail.FlightDate);

                let ControllerOperations = [
                    {
                        "Action": "edit",
                        "LocationNo": LNo,
                        "ContainerNo": "",
                        "Destination": "",
                        "BaggageType": "",
                        "NumberOfPieces": editpieces,
                        "Weight": 0,
                        "MaterialType": "",
                        "Remarks": remarks,
                        "OldRemarks": oldremarks,
                        "OldLocation": "",
                        "ECompartmentNo": CNo,
                    }
                ]
                request = {
                    "EFlightID": Id,
                    "ELirVersion": LV,
                    "ControllerOperations": ControllerOperations,
                    "DeviceToken": await AsyncStorage.getItem("DeviceToken"),
                    "UserName": await AsyncStorage.getItem("UserId"),
                    "SerialNo": await AsyncStorage.getItem("SerialNo"),
                    "App": "M",
                    "AppVersion": Const.Appversion,
                    "FlightNo": FN,
                    "FlightDate": FD

                }

                if (remarks != oldremarks) {
                    UpdateLocation(request)
                }
                else {
                    Close()
                }

            }

        }

    }

    const UpdateDB = (request) => {
        if (DeviceInfo.isTablet()) {

            if (request.ControllerOperations[0].Action == "add") {
                UpdateAddDB(request)
            }
            else if (request.ControllerOperations[0].Action == "edit") {
                UpdateEditDB(request)
            }
            else if (request.ControllerOperations[0].Action == "delete") {
                UpdateDeleteDB(request)
            }
            else if (request.ControllerOperations[0].Action == "swap") {
                UpdateSwapDB(request)
            }
            else if (request.ControllerOperations[0].Action == "move") {
                UpdateMoveDB(request)
            }
        }
        else {
            if (Selected_OBJ.CompartmentNo == "5" && request.ControllerOperations[0].Action == "edit") {

                const { NumberOfPieces, OldRemarks, Remarks } = request.ControllerOperations[0];

                state.FlightDetail?.LowerDeckInfo.Compartments[4].Locations.map((item) => {
                    if (item.LocationNo == Selected_OBJ.LocationNo) {
                        item.Pieces = NumberOfPieces;
                        item.OldRemarks = OldRemarks;
                        item.Remarks = Remarks;
                    }
                });

            }

            Close();
        }
    }

    const UpdateEditDB = (request) => {
        let val = ""
        if (selectedpallet.endsWith("P")) {
            val = `Update Pallets  set OldValue=? , Remarks=?, Pieces=? where LocationNo=? AND FlightId ='${state.FlightId}'`
        }
        else {
            val = `Update Locations  set OldValue=? , Remarks=?, Pieces=? where LocationNo =? AND FlightId ='${state.FlightId}'`
        }

        db.transaction((tx) => {
            tx.executeSql(
                val,
                [request.ControllerOperations[0].OldRemarks, request.ControllerOperations[0].Remarks, request.ControllerOperations[0].NumberOfPieces, selectedpallet],
                (tx, results) => {

                    Close()

                },
                (tx, error) => console.log("error")
            );
        });
    }

    const SetSubmitFlags = () => {
        if (DeviceInfo.isTablet()) {
            props.dispatch(Action.SetSubmitFlag(false))
        }

    }

    const UpdateAddDB = (request) => {

        let val = ""
        if (selectedpallet.endsWith("P")) {
            val = `Update Pallets  set OldValue=? , Remarks=?, ContainerNo=?, Destination=?, Type=?, Pieces=?, Weight=?  where LocationNo=? AND FlightId ='${state.FlightId}'`
        }
        else {
            val = `Update Locations set OldValue=? , Remarks=?, ContainerNo=?, Destination=?, Type=?, Pieces=?, Weight=?  where LocationNo=? AND FlightId ='${state.FlightId}'`
        }

        db.transaction((tx) => {
            tx.executeSql(
                val,
                [request.ControllerOperations[0].OldRemarks, request.ControllerOperations[0].Remarks, request.ControllerOperations[0].ContainerNo, request.ControllerOperations[0].Destination, request.ControllerOperations[0].BaggageType, request.ControllerOperations[0].NumberOfPieces, request.ControllerOperations[0].Weight, selectedpallet],
                (tx, results) => {

                    Close()

                },
                (tx, error) => {
                    setShowLoader(false);
                    setApiAlertTitle("Data Update UnSuccessfull")
                    setShowApiAlert(true)
                }
            );
        });

    }

    const UpdateDeleteDB = (request) => {

        let val = ""
        if (selectedpallet.endsWith("P")) {
            val = `Update Pallets  set OldValue=? , Remarks=?, ContainerNo=?, Destination=?, Type=?, Pieces=?, Weight=?, IsLoaded='${false}', IsLocked='${false}', LocationImage='${null}' where LocationNo=? AND FlightId ='${state.FlightId}'`
        }
        else {
            val = `Update Locations set OldValue=? , Remarks=?, ContainerNo=?, Destination=?, Type=?, Pieces=?, Weight=? , IsLoaded='${false}', IsLocked='${false}', LocationImage='${null}' where LocationNo=? AND FlightId ='${state.FlightId}'`
        }

        db.transaction((tx) => {
            tx.executeSql(
                val,
                [request.ControllerOperations[0].OldRemarks, request.ControllerOperations[0].Remarks, request.ControllerOperations[0].ContainerNo, request.ControllerOperations[0].Destination, request.ControllerOperations[0].BaggageType, request.ControllerOperations[0].NumberOfPieces, request.ControllerOperations[0].Weight, selectedpallet],
                (tx, results) => {

                    Close()

                },
                (tx, error) => console.log("error")
            );
        });

    }

    const UpdateSwapDB = (request) => {

        let val = ""
        if (selectedpallet.endsWith("P")) {
            val = `Update Pallets  set OldValue=? , Remarks=?, IsLoaded='${false}', IsLocked='${false}', LocationImage='${null}' where LocationNo=? AND FlightId ='${state.FlightId}'`
        }
        else {
            val = `Update Locations set OldValue=? , Remarks=?, IsLoaded='${false}', IsLocked='${false}', LocationImage='${null}' where LocationNo=? AND FlightId ='${state.FlightId}'`
        }

        db.transaction((tx) => {
            tx.executeSql(
                val,
                [request.ControllerOperations[0].OldRemarks, request.ControllerOperations[0].Remarks, request.ControllerOperations[0].LocationNo],
                (_, resultSet1) => {
                    // Update the second row
                    tx.executeSql(
                        val,
                        [request.ControllerOperations[1].OldRemarks, request.ControllerOperations[1].Remarks, request.ControllerOperations[1].LocationNo],
                        (_, resultSet2) => {

                            Close()
                        },
                        (tx, error) => {
                            console.log('Error updating second rowaaa');
                        }
                    );
                },
                (tx, error) => {
                    console.log('Error updating first row');
                }
            );
        });

    }

    const UpdateMoveDB = (request) => {

        let val = ""
        if (selectedpallet.endsWith("P")) {
            val = `Update Pallets  set OldValue=? , Remarks=?, IsLoaded='${false}', IsLocked='${false}', LocationImage='${null}' where LocationNo=? AND FlightId ='${state.FlightId}'`
        }
        else {
            val = `Update Locations set OldValue=? , Remarks=?, IsLoaded='${false}', IsLocked='${false}', LocationImage='${null}' where LocationNo=? AND FlightId ='${state.FlightId}'`
        }

        db.transaction((tx) => {
            tx.executeSql(
                val,
                [request.ControllerOperations[0].OldRemarks, request.ControllerOperations[0].Remarks, request.ControllerOperations[0].LocationNo],
                (_, resultSet1) => {
                    // Update the second row
                    tx.executeSql(
                        val,
                        [request.ControllerOperations[1].OldRemarks, request.ControllerOperations[1].Remarks, request.ControllerOperations[1].LocationNo],
                        (_, resultSet2) => {

                            Close()
                        },
                        (tx, error) => {
                            console.log('Error updating second row');
                        }
                    );
                },
                (tx, error) => {
                    console.log('Error updating first row');
                }
            );
        });

    }

    const UpdateLocation = (request) => {
        setShowLoader(true)

        props.dispatch(Auth.Updatelocation(request, props.navigation, setShowLoader, UpdateDB,
            setApiAlertTitle, setShowApiAlert, SetSubmitFlags))
    }

    const RadioButton = ({ options, selectedOption, onSelect }) => {

        return (
            <View style={{ flexDirection: 'row' }}>
                {options ? options.map((option, index) => (
                    <TouchableOpacity
                        key={option}
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            marginVertical: 10,
                            marginLeft: index == 0 ? 10 : 30
                        }}
                        onPress={() => {

                            onSelect(option)
                        }}
                    >
                        <View
                            style={{
                                height: 18,
                                width: 18,
                                borderRadius: 12,
                                borderWidth: 2,
                                borderColor: 'gray',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            {option === selectedOption && (
                                <View
                                    style={{
                                        height: 12,
                                        width: 12,
                                        borderRadius: 6,
                                        backgroundColor: 'gray',
                                    }}
                                />
                            )}
                        </View>
                        <Text style={{ marginLeft: 5, color: colors.primary, fontSize: FontSize.Size17 }}>{option.charAt(0)}</Text>
                    </TouchableOpacity>
                )
                ) : ""
                }
            </View>
        );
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

                <View style={{ width: IsTablet ? '50%' : '96%', backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ paddingHorizontal: 13, paddingVertical: 8, alignSelf: 'flex-end' }}>

                            <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                        </TouchableOpacity>

                    </View>
                    <Text style={{ textAlign: 'center', marginTop: -10, fontSize: FontSize.Size22, color: colors.primary, fontWeight: '400' }}>{selectedindex == 0 ? 'Add' : selectedindex == 1 ? 'Edit' : selectedindex == 2 ? 'Delete' : selectedindex == 3 ? 'Swap' : selectedindex == 4 ? 'Move' : ''}</Text>

                    {selectedindex == 0 &&
                        <View style={{ width: "100%", alignItems: 'center' }}>

                            <View style={{ height: 40, width: "90%", marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
                                <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                    <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Baggage"}</Text>
                                </View>

                                <View style={{ width: "62%", height: 45, }}>

                                    <RadioButton options={["Baggage", "Cargo", "Mail", "Others"]} selectedOption={addOption} onSelect={(option) => { setAddOption(option) }}></RadioButton>

                                </View>

                            </View>

                            <View style={{ height: 40, width: "90%", marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
                                <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                    <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Container No."}</Text>
                                </View>

                                <View style={{ width: "62%", height: 45 }}>

                                    <TextInput
                                        style={[{
                                            borderWidth: 2, borderColor: colors.InputBorder,
                                            color: colors.primary,
                                            height: "90%", width: "100%",
                                            fontSize: FontSize.Size17,
                                            borderRadius: 6,
                                            justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                        }]}
                                        value={no}
                                        placeholder='Enter No.'
                                        placeholderTextColor={"gray"}
                                        onChangeText={(text) => {
                                            let value = text.replace(/[^0-9 A-Za-z]/g, '')
                                            setNo(value.toUpperCase())

                                        }}
                                        maxLength={15}
                                        textAlignVertical="top"
                                        returnKeyType='done'

                                    />
                                </View>

                            </View>

                            <View style={{ height: 40, width: "90%", marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
                                <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                    <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Destination"}</Text>
                                </View>

                                <View style={{ width: "62%", height: 45 }}>

                                    <TextInput
                                        style={[{
                                            borderWidth: 2, borderColor: colors.InputBorder,
                                            color: colors.primary,
                                            height: "90%", width: "100%",
                                            fontSize: FontSize.Size17,
                                            borderRadius: 6,
                                            justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                        }]}
                                        placeholder='Enter Destination'
                                        placeholderTextColor={"gray"}
                                        value={destination}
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

                            <View style={{ height: 40, width: "90%", marginTop: 13, flexDirection: 'row', alignItems: 'center' }}>
                                <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                    <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Type"}</Text>
                                </View>

                                <View style={{ width: "62%", height: 45 }}>

                                    <TextInput
                                        style={[{
                                            borderWidth: 2, borderColor: colors.InputBorder,
                                            color: colors.primary,
                                            height: "90%", width: "100%",
                                            fontSize: FontSize.Size17,
                                            borderRadius: 6,
                                            justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                        }]}
                                        placeholder='Enter Type'
                                        placeholderTextColor={"gray"}
                                        value={type}
                                        onChangeText={(text) => {
                                            let value = text.replace(/[^0-9A-Za-z]/g, '')
                                            setType(value.toUpperCase())
                                        }}
                                        maxLength={4}
                                        textAlignVertical="top"
                                        returnKeyType='done'

                                    />
                                </View>

                            </View>

                            <View style={{ height: 40, width: "90%", marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
                                <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                    <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Pieces"}</Text>
                                </View>

                                <View style={{ width: "62%", height: 45 }}>

                                    <TextInput
                                        style={[{
                                            borderWidth: 2, borderColor: colors.InputBorder,
                                            color: colors.primary,
                                            height: "90%", width: "100%",
                                            fontSize: FontSize.Size17,
                                            borderRadius: 6,
                                            justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                        }]}
                                        placeholder='Enter Pieces'
                                        placeholderTextColor={"gray"}
                                        value={pieces}
                                        onChangeText={(text) => {
                                            let value = text.replace(/\D/g, '');
                                            setPieces(value.toUpperCase())
                                        }}
                                        maxLength={3}
                                        textAlignVertical="top"
                                        returnKeyType='done'

                                    />
                                </View>

                            </View>

                            <View style={{ height: 40, width: "90%", marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
                                <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                    <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Weight"}</Text>
                                </View>

                                <View style={{ width: "62%", height: 45 }}>

                                    <TextInput
                                        style={[{
                                            borderWidth: 2, borderColor: colors.InputBorder,
                                            color: colors.primary,
                                            height: "90%", width: "100%",
                                            fontSize: FontSize.Size17,
                                            borderRadius: 6,
                                            justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                        }]}
                                        placeholder='Enter Weight'
                                        placeholderTextColor={"gray"}
                                        value={weight}
                                        onChangeText={(text) => {
                                            let value = text.replace(/[^0-9.]/g, '')
                                            setWeight(value.toUpperCase())
                                        }}
                                        maxLength={8}
                                        textAlignVertical="top"
                                        returnKeyType='done'

                                    />
                                </View>

                            </View>

                        </View>
                    }


                    {selectedindex == 1 &&
                        <View style={{ width: "100%", alignItems: 'center' }}>

                            <View style={{ width: "90%", marginTop: 30, marginBottom: 30, }}>
                                <View style={{ paddingLeft: 10, marginBottom: 4, }}>
                                    <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Remarks"}</Text>
                                </View>

                                <View style={{ width: "100%", height: 140, flexDirection: 'column' }}>

                                    <TextInput
                                        style={[{
                                            borderWidth: 2, borderColor: colors.InputBorder,
                                            color: colors.primary,
                                            height: "100%", width: "100%",
                                            fontSize: FontSize.Size14,
                                            backgroundColor: colors.white, borderRadius: 6,
                                            justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                        }]}
                                        value={remarks}
                                        onChangeText={(text) => {
                                            setRemarks(text)
                                        }}
                                        multiline={true}
                                        maxLength={500}
                                        textAlignVertical="top"
                                        returnKeyType='done'

                                    />

                                </View>

                            </View>

                        </View>

                    }

                    {selectedindex == 2 &&
                        <View style={{ width: "100%", alignItems: 'center' }}>

                            <View style={[{ borderWidth: 2, borderColor: colors.InputBorder, height: 50, width: "62%", marginLeft: 5, backgroundColor: colors.AA_popup_white, borderRadius: 10, marginTop: 10 }]}>

                                <Dropdown
                                    style={[styless.dropdown, { color: 'black' }]}
                                    itemTextStyle={{ color: 'black', fontSize: FontSize.Size20 }}
                                    containerStyle={{ borderWidth: 1, borderColor: colors.HedingBg, marginTop: -20 }}
                                    placeholderStyle={[styless.placeholderStyle, { color: "#acacac" }]}
                                    selectedTextStyle={styless.selectedTextStyle}
                                    inputSearchStyle={styless.inputSearchStyle}
                                    iconStyle={styless.iconStyle}
                                    data={state.SelectedCompartmentIndex != 4 ? deleteOptions : [{ label: 'Empty Container(X)', value: 'X' }]}
                                    search={false}
                                    maxHeight={300}
                                    labelField="label"
                                    valueField="value"
                                    placeholder={'Select An Option...'}
                                    searchPlaceholder="Search..."
                                    value={deleteOption}
                                    onChange={item => {
                                        setDeleteOption(item.value)

                                    }}
                                />

                            </View>
                            {(deleteOption == 'X' && state.SelectedCompartmentIndex != 4) &&
                                <>
                                    <View style={{ height: 40, width: "90%", marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                            <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Baggage"}</Text>
                                        </View>

                                        <View style={{ width: "62%", height: 45, }}>

                                            <RadioButton options={["Baggage", "Cargo", "Mail", "Others"]} selectedOption={delOption} onSelect={(option) => { setDelOption(option) }}></RadioButton>

                                        </View>

                                    </View>

                                    <View style={{ height: 40, width: "90%", marginTop: 20, flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                            <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{" Container No."}</Text>
                                        </View>


                                        <View style={{ width: "62%", height: 45 }}>

                                            <TextInput
                                                style={[{
                                                    borderWidth: 2, borderColor: colors.InputBorder,
                                                    color: colors.primary,
                                                    height: "90%", width: "100%",
                                                    fontSize: FontSize.Size17,
                                                    borderRadius: 6,
                                                    justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                }]}
                                                value={delno}
                                                placeholder='Enter No.'
                                                placeholderTextColor={"gray"}
                                                onChangeText={(text) => {
                                                    let value = text.replace(/[^0-9 A-Za-z]/g, '')
                                                    setDelNo(value.toUpperCase())

                                                }}
                                                maxLength={15}
                                                textAlignVertical="top"
                                                returnKeyType='done'

                                            />
                                        </View>

                                    </View>

                                    <View style={{ height: 40, width: "90%", marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                            <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Destination"}</Text>
                                        </View>

                                        <View style={{ width: "62%", height: 45 }}>

                                            <TextInput
                                                style={[{
                                                    borderWidth: 2, borderColor: colors.InputBorder,
                                                    color: colors.primary,
                                                    height: "90%", width: "100%",
                                                    fontSize: FontSize.Size17,
                                                    borderRadius: 6,
                                                    justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                }]}
                                                placeholder='Enter Destination'
                                                placeholderTextColor={"gray"}
                                                value={deldestination}
                                                onChangeText={(text) => {
                                                    let value = text.replace(/[^A-Za-z]/g, '')
                                                    setDelDestination(value.toUpperCase())
                                                }}
                                                maxLength={3}
                                                textAlignVertical="top"
                                                returnKeyType='done'

                                            />
                                        </View>

                                    </View>

                                    <View style={{ height: 40, width: "90%", marginTop: 13, flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                            <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Type"}</Text>
                                        </View>


                                        <View style={{ width: "62%", height: 45 }}>

                                            <TextInput
                                                style={[{
                                                    borderWidth: 2, borderColor: colors.InputBorder,
                                                    color: colors.primary,
                                                    height: "90%", width: "100%",
                                                    fontSize: FontSize.Size17,
                                                    borderRadius: 6,
                                                    justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                }]}
                                                placeholder='Enter Type'
                                                placeholderTextColor={"gray"}
                                                value={deltype}
                                                onChangeText={(text) => {
                                                    setDelType("X")
                                                }}
                                                maxLength={4}
                                                textAlignVertical="top"
                                                returnKeyType='done'

                                            />
                                        </View>

                                    </View>

                                    <View style={{ height: 40, width: "90%", marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                            <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Pieces"}</Text>
                                        </View>


                                        <View style={{ width: "62%", height: 45 }}>

                                            <TextInput
                                                style={[{
                                                    borderWidth: 2, borderColor: colors.InputBorder,
                                                    color: colors.primary,
                                                    height: "90%", width: "100%",
                                                    fontSize: FontSize.Size17,
                                                    borderRadius: 6,
                                                    justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                }]}
                                                placeholder='Enter Pieces'
                                                placeholderTextColor={"gray"}
                                                value={delpieces}
                                                onChangeText={(text) => {
                                                    let value = text.replace(/\D/g, '');
                                                    setDelPieces(value.toUpperCase())
                                                }}
                                                maxLength={3}
                                                textAlignVertical="top"
                                                returnKeyType='done'

                                            />
                                        </View>

                                    </View>

                                    <View style={{ height: 40, width: "90%", marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                            <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Weight"}</Text>
                                        </View>


                                        <View style={{ width: "62%", height: 45 }}>

                                            <TextInput
                                                style={[{
                                                    borderWidth: 2, borderColor: colors.InputBorder,
                                                    color: colors.primary,
                                                    height: "90%", width: "100%",
                                                    fontSize: FontSize.Size17,
                                                    borderRadius: 6,
                                                    justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                }]}
                                                placeholder='Enter Weight'
                                                placeholderTextColor={"gray"}
                                                value={delweight}
                                                onChangeText={(text) => {
                                                    let value = text.replace(/[^0-9.]/g, '')
                                                    setDelWeight(value.toUpperCase())
                                                }}
                                                maxLength={8}
                                                textAlignVertical="top"
                                                returnKeyType='done'

                                            />
                                        </View>

                                    </View>
                                </>
                            }

                        </View>

                    }

                    {selectedindex == 3 &&
                        <View style={{ width: "100%", alignItems: 'center' }}>
                            <View style={[{ height: 50, width: "62%", marginLeft: 5, backgroundColor: colors.AA_popup_white, borderRadius: 10, marginTop: 10, justifyContent: 'center' }]}>

                                <Text style={{ textAlign: 'left', marginTop: -10, fontSize: FontSize.Size20, color: colors.primary, fontWeight: '300' }}>{"From -  " + selectedpallet}</Text>
                            </View>

                            <View style={[{ borderWidth: 2, borderColor: colors.InputBorder, height: 50, width: "62%", marginLeft: 5, backgroundColor: colors.AA_popup_white, borderRadius: 10, marginTop: 10 }]}>

                                <Dropdown
                                    style={[styless.dropdown, { color: colors.primary }]}
                                    itemTextStyle={{ color: colors.primary, fontSize: FontSize.Size20 }}
                                    containerStyle={{ borderWidth: 1, borderColor: colors.HedingBg, marginTop: -20 }}
                                    placeholderStyle={[styless.placeholderStyle, { color: "#acacac" }]}
                                    selectedTextStyle={styless.selectedTextStyle}
                                    inputSearchStyle={styless.inputSearchStyle}
                                    iconStyle={styless.iconStyle}
                                    data={swapList}
                                    search={false}
                                    maxHeight={300}
                                    labelField="label"
                                    valueField="value"
                                    placeholder={'To Location'}
                                    searchPlaceholder="Search..."
                                    value={selectedSwap}
                                    onChange={item => {
                                        setSelectedSwap(item)
                                    }}
                                />

                            </View>

                        </View>
                    }

                    {selectedindex == 4 &&
                        <View style={{ width: "100%", alignItems: 'center' }}>
                            {!checkflag &&
                                <View style={[{ height: 50, width: "62%", marginLeft: 5, backgroundColor: colors.AA_popup_white, borderRadius: 10, marginTop: 10, justifyContent: 'center' }]}>

                                    <Text style={{ textAlign: 'left', marginTop: -10, fontSize: FontSize.Size20, color: colors.primary, fontWeight: '300' }}>{"From -  " + selectedpallet}</Text>
                                </View>
                            }
                            {!checkflag &&
                                <View style={[{ borderWidth: 2, borderColor: colors.InputBorder, height: 50, width: "62%", marginLeft: 5, backgroundColor: colors.AA_popup_white, borderRadius: 10, marginTop: 10 }]}>

                                    <Dropdown
                                        style={[styless.dropdown, { color: colors.primary }]}
                                        itemTextStyle={{ color: colors.primary, fontSize: FontSize.Size20 }}
                                        containerStyle={{ borderWidth: 1, borderColor: colors.HedingBg, marginTop: -20 }}
                                        placeholderStyle={[styless.placeholderStyle, { color: "#acacac" }]}
                                        selectedTextStyle={styless.selectedTextStyle}
                                        inputSearchStyle={styless.inputSearchStyle}
                                        iconStyle={styless.iconStyle}
                                        data={moveList}
                                        search={false}
                                        maxHeight={300}
                                        labelField="label"
                                        valueField="value"
                                        placeholder={'To Location'}
                                        searchPlaceholder="Search..."
                                        value={selectedMove}
                                        onChange={(item) => {
                                            setSelectedMove(item.value)
                                            filterDataMove(item.value)

                                        }}
                                    />

                                </View>

                            }

                            {checkflag &&
                                <View style={[{ borderWidth: 2, borderColor: colors.InputBorder, height: 50, width: "62%", marginLeft: 5, backgroundColor: colors.AA_popup_white, borderRadius: 10, marginTop: 10 }]}>

                                    <Dropdown

                                        style={[styless.dropdown, { color: colors.primary }]}
                                        itemTextStyle={{ color: colors.primary, fontSize: FontSize.Size20 }}
                                        containerStyle={{ borderWidth: 1, borderColor: colors.HedingBg, marginTop: -20 }}
                                        placeholderStyle={[styless.placeholderStyle, { color: "#acacac" }]}
                                        selectedTextStyle={styless.selectedTextStyle}
                                        inputSearchStyle={styless.inputSearchStyle}
                                        iconStyle={styless.iconStyle}
                                        data={deleteMoveOptions}
                                        search={false}
                                        maxHeight={300}
                                        labelField="label"
                                        valueField="value"
                                        placeholder={'Select An Option...'}
                                        searchPlaceholder="Search..."
                                        value={deleteMoveOption}
                                        onChange={item => {
                                            setDeleteMoveOption(item.value)

                                        }}
                                    />

                                </View>
                            }

                            {deleteMoveOption == 'X' &&
                                <>

                                    <View style={{ height: 40, width: "90%", marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                            <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Baggage"}</Text>
                                        </View>


                                        <View style={{ width: "62%", height: 45, }}>

                                            <RadioButton options={["Baggage", "Cargo", "Mail", "Others"]} selectedOption={delOption} onSelect={(option) => { setDelOption(option) }}></RadioButton>

                                        </View>

                                    </View>

                                    <View style={{ height: 40, width: "90%", marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                            <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Container No."}</Text>
                                        </View>


                                        <View style={{ width: "62%", height: 45 }}>

                                            <TextInput

                                                style={[{
                                                    borderWidth: 2, borderColor: colors.InputBorder,
                                                    color: colors.primary,
                                                    height: "90%", width: "100%",
                                                    fontSize: FontSize.Size17,
                                                    borderRadius: 6,
                                                    justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                }]}
                                                value={delno}
                                                placeholder='Enter No.'
                                                placeholderTextColor={"gray"}
                                                onChangeText={(text) => {
                                                    let value = text.replace(/[^0-9 A-Za-z]/g, '')
                                                    setDelNo(value.toUpperCase())

                                                }}
                                                maxLength={15}
                                                textAlignVertical="top"
                                                returnKeyType='done'

                                            />
                                        </View>

                                    </View>

                                    <View style={{ height: 40, width: "90%", marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                            <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Destination"}</Text>
                                        </View>


                                        <View style={{ width: "62%", height: 45 }}>

                                            <TextInput
                                                style={[{
                                                    borderWidth: 2, borderColor: colors.InputBorder,
                                                    color: colors.primary,
                                                    height: "90%", width: "100%",
                                                    fontSize: FontSize.Size17,
                                                    borderRadius: 6,
                                                    justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                }]}
                                                placeholder='Enter Destination'
                                                placeholderTextColor={"gray"}
                                                value={deldestination}
                                                onChangeText={(text) => {
                                                    let value = text.replace(/[^A-Za-z]/g, '')
                                                    setDelDestination(value.toUpperCase())
                                                }}
                                                maxLength={3}
                                                textAlignVertical="top"
                                                returnKeyType='done'

                                            />
                                        </View>

                                    </View>

                                    <View style={{ height: 40, width: "90%", marginTop: 13, flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                            <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Type"}</Text>
                                        </View>


                                        <View style={{ width: "62%", height: 45 }}>

                                            <TextInput

                                                style={[{
                                                    borderWidth: 2, borderColor: colors.InputBorder,
                                                    color: colors.primary,
                                                    height: "90%", width: "100%",
                                                    fontSize: FontSize.Size17,
                                                    borderRadius: 6,
                                                    justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                }]}
                                                placeholder='Enter Type'
                                                placeholderTextColor={"gray"}
                                                value={deltype}
                                                onChangeText={(text) => {
                                                    setDelType("X")
                                                }}
                                                maxLength={4}
                                                textAlignVertical="top"
                                                returnKeyType='done'

                                            />
                                        </View>

                                    </View>

                                    <View style={{ height: 40, width: "90%", marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                            <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Pieces"}</Text>
                                        </View>


                                        <View style={{ width: "62%", height: 45 }}>

                                            <TextInput

                                                style={[{
                                                    borderWidth: 2, borderColor: colors.InputBorder,
                                                    color: colors.primary,
                                                    height: "90%", width: "100%",
                                                    fontSize: FontSize.Size17,
                                                    borderRadius: 6,
                                                    justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                }]}
                                                placeholder='Enter Pieces'
                                                placeholderTextColor={"gray"}
                                                value={delpieces}
                                                onChangeText={(text) => {
                                                    let value = text.replace(/\D/g, '');
                                                    setDelPieces(value.toUpperCase())
                                                }}
                                                maxLength={3}
                                                textAlignVertical="top"
                                                returnKeyType='done'

                                            />
                                        </View>

                                    </View>

                                    <View style={{ height: 40, width: "90%", marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={{ width: "35%", height: "100%", alignItems: 'flex-start', justifyContent: 'center' }}>
                                            <Text style={{ fontSize: FontSize.Size17, color: colors.primary, fontWeight: "normal" }}>{"Weight"}</Text>
                                        </View>


                                        <View style={{ width: "62%", height: 45 }}>

                                            <TextInput

                                                style={[{
                                                    borderWidth: 2, borderColor: colors.InputBorder,
                                                    color: colors.primary,
                                                    height: "90%", width: "100%",
                                                    fontSize: FontSize.Size17,
                                                    borderRadius: 6,
                                                    justifyContent: "center", marginLeft: 5, paddingHorizontal: 8
                                                }]}
                                                placeholder='Enter Weight'
                                                placeholderTextColor={"gray"}
                                                value={delweight}
                                                onChangeText={(text) => {
                                                    let value = text.replace(/[^0-9.]/g, '')
                                                    setDelWeight(value.toUpperCase())
                                                }}
                                                maxLength={8}
                                                textAlignVertical="top"
                                                returnKeyType='done'

                                            />
                                        </View>

                                    </View>


                                </>
                            }


                        </View>


                    }


                    <TouchableOpacity activeOpacity={1} onPress={onClick} style={{ alignSelf: 'center', height: 48, width: IsTablet ? '40%' : '50%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 20 }}>

                        <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Confirm</Text>

                    </TouchableOpacity>

                </View>

            </View>
            {
                ShowAlertPopup &&
                <Alertpopup
                    Title={alerttitle}
                    Close={() => {
                        setShowAlertPopup(false);
                        setAlertTitle("")
                    }}
                    ShowOk={ShowOk}
                    onPress={() => {
                        setShowOk(false);
                        setShowAlertPopup(false);
                        setAlertTitle("")
                    }} />
            }

            {ShowLoader && <Loader visible={ShowLoader} />}

        </View >

    )
}

export default connect()(SettingsPopup);

const styless = StyleSheet.create(
    {
        dropdown: {
            height: "100%", width: "100%",
            borderColor: 'gray',
            marginLeft: 0,
            paddingHorizontal: 8,
            backgroundColor: "white",
            borderRadius: 6,
            color: colors.primary,
            marginTop: 0

        },
        icon: {
            marginRight: 5,
        },
        placeholderStyle: {
            fontSize: FontSize.Size20,
            color: colors.primary
        },
        selectedTextStyle: {
            fontSize: FontSize.Size20,
            paddingLeft: 4,
            color: colors.primary
        },
        iconStyle: {
            width: 20,
            height: 20,
        },
        inputSearchStyle: {
            height: 40,
            fontSize: FontSize.Size20,
            color: colors.primary
        },

    }
);

