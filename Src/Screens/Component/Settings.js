import { useEffect, useState } from 'react';
import {
    View,
    LogBox,
    Text,
    TouchableOpacity
} from 'react-native';
import * as Action from '../../Utility/Redux/actions';

import { connect, useSelector } from 'react-redux';

import * as Color from '../../Utility/Colors';
import * as colors from '../../Utility/Colors'

import FontSize from '../../Utility/FontSize';

import SQLite from 'react-native-sqlite-2';
let db = SQLite.openDatabase({ name: 'EreadbackDatabase.db' });

import DeviceInfo from 'react-native-device-info';
import { Rolls } from '../../Utility/Rollids';

const Settings = (props) => {

    const state = useSelector(state => state);

    const { selectedpallet, close, Selected_OBJ } = props;

    const [currentdata, setCurrentData] = useState("")
    const [show, setShow] = useState(false)

    const selectedIndex = (val) => {
        props.selectedindex(val);

    }

    const fetchDetailsFromDatabase = async () => {
        let val = ""
        if (selectedpallet.endsWith("P"))
            val = "SELECT * FROM Pallets where LocationNo ='" + selectedpallet + "' and (CompartmentNo=1 or CompartmentNo=2 or CompartmentNo=3 or CompartmentNo=4) AND FlightId='" + state.FlightId + "'"

        else
            val = "SELECT * FROM Locations where LocationNo =" + "'" + selectedpallet + "'" + "and (CompartmentNo=1 or CompartmentNo=2 or CompartmentNo=3 or CompartmentNo=4 or CompartmentNo=5) AND FlightId='" + state.FlightId + "'"

        db.transaction((tx) => {
            tx.executeSql(
                val,
                [],
                (tx, results) => {
                    let data = [];
                    for (let i = 0; i < results.rows.length; i++) {
                        data.push(results.rows.item(i))
                    }

                    let res = data[0]
                    setCurrentData(res.Remarks)
                    setShow(true)

                },
                (tx, error) => console.log("error")
            );
        });
    };

    useEffect(() => {

        if (DeviceInfo.isTablet()) {
            fetchDetailsFromDatabase()
        }
        else {
            setCurrentData(Selected_OBJ.Remarks)
            setShow(true)
        }

        return () => {

        }

    }, [])

    const getValuesForSwap = async (type) => {
        let val = ""
        if (selectedpallet.endsWith("P"))
            val = `SELECT LocationNo,CompartmentNo FROM Pallets where (CompartmentNo=1 or CompartmentNo=2 or CompartmentNo=3 or CompartmentNo=4) And Remarks !="" AND FlightId='${state.FlightId}' ORDER BY LocationNo ASC`

        else
            val = `SELECT LocationNo,CompartmentNo From Locations where (CompartmentNo=1 or CompartmentNo=2 or CompartmentNo=3 or CompartmentNo=4) And Remarks !="" And FlightId='${state.FlightId}' ORDER BY LocationNo ASC`

        db.transaction((tx) => {
            tx.executeSql(
                val,
                [],
                async (tx, results) => {
                    let data = [];

                    for (let i = 0; i < results.rows.length; i++) {


                        data.push(
                            {
                                label: results.rows.item(i).LocationNo,
                                value: results.rows.item(i).LocationNo,
                                compartmentno: results.rows.item(i).CompartmentNo

                            }
                        )

                    }

                    props.dispatch(Action.SetSwapList(data))

                    setTimeout(() => {
                        if (type == "swap")
                            selectedIndex(3)
                        else if (type == "move")
                            selectedIndex(4)

                    }, 1000)
                },
                (tx, error) => {
                    console.log("error")
                }
            );
        });
    };

    LogBox.ignoreAllLogs(true);
    LogBox.ignoreLogs(['Remote debugger']);
    return (
        <>

            {show &&

                < View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)', justifyContent: 'center', alignItems: 'center' }}>

                    <View style={{ position: 'absolute', justifyContent: 'center', alignItems: 'center', top: 0, left: 0, right: 0, bottom: 40, zIndex: 9, elevation: 0, backgroundColor: 'rgba(0,0,0,0.0)' }}>

                        <View style={{

                            elevation: 5, backgroundColor: colors.white, borderRadius: 10, borderColor: colors.InputBorder, borderWidth: 2
                        }}>

                            <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{ alignItems: 'center', paddingTop: 20, paddingBottom: 20, }}>

                                <Text style={{ fontSize: FontSize.Size18, color: colors.primary, fontWeight: '700' }}>{selectedpallet}</Text>

                            </TouchableOpacity>

                            <View style={{ height: 1, backgroundColor: Color.InputBorder }} />

                            {DeviceInfo.isTablet() ?
                                state.FlightDetail.AircraftModel == "Narrow Body" ?
                                    <View>
                                        <>
                                            <TouchableOpacity activeOpacity={1} onPress={() => { selectedIndex(1) }} style={{ paddingLeft: 150, paddingRight: 150, paddingTop: 20, paddingBottom: 20 }}>

                                                <Text style={{ fontSize: FontSize.Size17, color: Color.primary, }}>Edit</Text>

                                            </TouchableOpacity>

                                            <View style={{ height: 1, backgroundColor: Color.InputBorder }} />

                                        </>

                                    </View>
                                    :
                                    <View>

                                        {((currentdata == "N" && state.SelectedCompartmentIndex !== 4) || (currentdata == "X" && state.SelectedCompartmentIndex == 4)) &&
                                            <>{
                                                Rolls[state.RoleName] == "Master" ?
                                                    <>
                                                        <TouchableOpacity activeOpacity={1} onPress={() => { selectedIndex(1) }} style={{ paddingLeft: 150, paddingRight: 150, paddingTop: 20, paddingBottom: 20 }}>

                                                            <Text style={{ fontSize: FontSize.Size17, color: Color.primary, }}>Edit</Text>

                                                        </TouchableOpacity>

                                                        <View style={{ height: 1, backgroundColor: Color.InputBorder }} />
                                                    </>
                                                    :
                                                    <>
                                                        <TouchableOpacity activeOpacity={1} onPress={() => { selectedIndex(0) }} style={{ paddingLeft: 150, paddingRight: 150, paddingTop: 20, paddingBottom: 20 }}>

                                                            <Text style={{ fontSize: FontSize.Size17, color: Color.primary, }}>Add</Text>

                                                        </TouchableOpacity>
                                                        <View style={{ height: 0.6, backgroundColor: Color.InputBorder }} />
                                                    </>
                                            }
                                            </>
                                        }

                                        {((((currentdata !== "N") && (currentdata !== "X") && state.SelectedCompartmentIndex !== 4))) &&
                                            <>
                                                <TouchableOpacity activeOpacity={1} onPress={() => { selectedIndex(1) }} style={{ paddingLeft: 150, paddingRight: 150, paddingTop: 20, paddingBottom: 20 }}>

                                                    <Text style={{ fontSize: FontSize.Size17, color: Color.primary, }}>Edit</Text>

                                                </TouchableOpacity>

                                                <View style={{ height: 1, backgroundColor: Color.InputBorder }} />


                                                <TouchableOpacity activeOpacity={1} onPress={() => {
                                                    selectedIndex(2)
                                                }} style={{ alignItems: 'center', paddingTop: 20, paddingBottom: 20 }}>

                                                    <Text style={{ fontSize: FontSize.Size17, color: Color.primary, }}>Delete</Text>

                                                </TouchableOpacity>
                                                <View style={{ height: 1, backgroundColor: Color.InputBorder }} />

                                            </>
                                        }


                                        {(state.SelectedCompartmentIndex == 4) &&
                                            <>
                                                {(currentdata !== "X" && state.SelectedCompartmentIndex == 4) &&
                                                    <>
                                                        <TouchableOpacity activeOpacity={1} onPress={() => { selectedIndex(1) }} style={{ paddingLeft: 150, paddingRight: 150, paddingTop: 20, paddingBottom: 20 }}>

                                                            <Text style={{ fontSize: FontSize.Size17, color: Color.primary, }}>Edit</Text>

                                                        </TouchableOpacity>

                                                        <View style={{ height: 1, backgroundColor: Color.InputBorder }} />

                                                        {Rolls[state.RoleName] != "Master" && <View>
                                                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                                                selectedIndex(2)
                                                            }} style={{ alignItems: 'center', paddingTop: 20, paddingBottom: 20 }}>

                                                                <Text style={{ fontSize: FontSize.Size17, color: Color.primary, }}>Delete</Text>

                                                            </TouchableOpacity>
                                                            <View style={{ height: 1, backgroundColor: Color.InputBorder }} />
                                                        </View>}
                                                    </>
                                                }
                                            </>
                                        }

                                        {(state.SelectedCompartmentIndex !== 4) &&
                                            <>
                                                <TouchableOpacity activeOpacity={1} onPress={() => {
                                                    getValuesForSwap("swap")

                                                }} style={{
                                                    paddingLeft: 150, paddingRight: 150, paddingTop: 20, paddingBottom: 20
                                                }}>

                                                    <Text style={{ fontSize: FontSize.Size17, color: Color.primary, }}>Swap</Text>

                                                </TouchableOpacity>


                                                {!selectedpallet.endsWith("P") &&
                                                    <>
                                                        <View style={{ height: 1, backgroundColor: Color.InputBorder }} />

                                                        <TouchableOpacity activeOpacity={1} onPress={() => { getValuesForSwap("move") }} style={{
                                                            paddingLeft: 150, paddingRight: 150, paddingTop: 20, paddingBottom: 20
                                                        }}>

                                                            <Text style={{ fontSize: FontSize.Size17, color: Color.primary, }}>Move</Text>

                                                        </TouchableOpacity>

                                                    </>
                                                }
                                            </>
                                        }

                                    </View>
                                :
                                <View>
                                    <>
                                        <TouchableOpacity activeOpacity={1} onPress={() => { selectedIndex(1) }} style={{ paddingLeft: 150, paddingRight: 150, paddingTop: 20, paddingBottom: 20 }}>

                                            <Text style={{ fontSize: FontSize.Size17, color: Color.primary, }}>Edit</Text>

                                        </TouchableOpacity>

                                        <View style={{ height: 1, backgroundColor: Color.InputBorder }} />

                                    </>

                                </View>
                            }

                            <TouchableOpacity activeOpacity={1} onPress={() => {
                                selectedIndex(5);
                                close()
                            }} style={{ alignItems: 'center', paddingTop: 20, paddingBottom: 20, backgroundColor: colors.AS_Cancel_bg, borderRadius: 6 }}>

                                <Text style={{ fontSize: FontSize.Size17, color: Color.white }}>Cancel</Text>

                            </TouchableOpacity>


                        </View>


                    </View>
                </View >

            }

        </>
    );
};

export default connect()(Settings);
