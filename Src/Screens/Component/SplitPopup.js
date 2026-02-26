import { Text, TouchableOpacity, View, Dimensions, FlatList , useWindowDimensions} from 'react-native'
import { useEffect, useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

const {height: screenHeight} = useWindowDimensions();

import { connect } from 'react-redux';

const SplitPopup = (props) => {

    const { Title, Close, onPress, item } = props;

    const [MaxWeight, setMaxWeight] = useState("");
    const [NumberOfPieces, setNumberOfPieces] = useState("");

    const [Refresh, setRefresh] = useState(0);
    const [Weight, setWeight] = useState(0);
    const [SelectionArray, setSelectionArray] = useState([]);


    useEffect(() => {

        setMaxWeight(item.MaxWeight);
        setNumberOfPieces(item.NumberOfPieces);
        return () => {

        }
    }, [])

    const Submit = () => {

        if (MaxWeight != "" && NumberOfPieces != "") {

            let Pieces = 0;
            let Weight = 0;
            let BaggageArray = [];

            let LesPieces = 0;
            let LesWeight = 0;
            let LesBaggageArray = [];

            item.BaggageArray.forEach((item) => {
                if (item.Selected) {
                    Pieces = Pieces + 1;
                    Weight = Weight + item.BagWeight;
                    BaggageArray.push(item);
                }
                else {
                    LesPieces = LesPieces + 1;
                    LesWeight = LesWeight + item.BagWeight;
                    LesBaggageArray.push(item);
                }
            })

            let obj = {
                "Name": item.Name,
                "MaxWeight": Weight,
                "Weight": Weight + " KG",
                "Bags": Pieces + " Bags",
                "TrolleyNo": item.TrolleyNo,
                "Class": item.Class,
                "Destination": item.Destination,
                "NumberOfPieces": Pieces,
                "Bag_Type": item.Bag_Type,
                "BaggageArray": BaggageArray
            }

            let objCalculated = {
                "Name": item.Name,
                "MaxWeight": LesWeight,
                "Weight": LesWeight + " KG",
                "Bags": LesPieces + " Bags",
                "TrolleyNo": item.TrolleyNo,
                "Class": item.Class,
                "Destination": item.Destination,
                "NumberOfPieces": LesPieces,
                "Bag_Type": item.Bag_Type,
                "BaggageArray": LesBaggageArray
            }

            onPress(obj, objCalculated);

        }

    }

    useEffect(() => {

        let Selected_Bag = item.BaggageArray.filter((item) => item.Selected)
        setSelectionArray(Selected_Bag);

        let Weight = 0;
        Selected_Bag.map((item) => {
            Weight = Weight + item.BagWeight
        })

        setWeight(Weight)

    }, [Refresh])

    return (

        <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)' }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ width: '70%', height: screenHeight - 40, backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ paddingHorizontal: 13, paddingVertical: 10 }}>

                            <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.AlertCloseCircleo }} />

                        </TouchableOpacity>

                    </View>

                    <Text style={{ width: '60%', alignSelf: 'center', marginTop: -28, fontSize: FontSize.Size15, color: colors.black, fontWeight: '700', textAlign: 'center' }}>{Title}</Text>

                    <View style={{ width: '80%', flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'center', marginTop: 20 }}>

                        <View style={{ alignSelf: 'center', alignItems: 'center', justifyContent: 'center' }}>

                            <Text style={{ fontSize: FontSize.Size14, fontWeight: 'bold', color: colors.black, textAlign: 'left' }}>BT/CT No.</Text>

                            <Text style={{ fontSize: FontSize.Size14, fontWeight: '400', color: colors.black, textAlign: 'left' }}>{item.TrolleyNo}</Text>

                        </View>

                        <View style={{ alignSelf: 'center', alignItems: 'center', justifyContent: 'center' }}>

                            <Text style={{ fontSize: FontSize.Size14, fontWeight: 'bold', color: colors.black, textAlign: 'left' }}>Bag Type.</Text>

                            <Text style={{ fontSize: FontSize.Size14, fontWeight: '400', color: colors.black, textAlign: 'left' }}>{item.Bag_Type}</Text>

                        </View>

                        <View style={{ alignSelf: 'center', alignItems: 'center', justifyContent: 'center' }}>

                            <Text style={{ fontSize: FontSize.Size14, fontWeight: 'bold', color: colors.black, textAlign: 'left' }}>Selected Bags</Text>

                            <Text style={{ fontSize: FontSize.Size14, fontWeight: '400', color: colors.black, textAlign: 'left' }}>{SelectionArray.length}</Text>

                        </View>

                        <View style={{ alignSelf: 'center', alignItems: 'center', justifyContent: 'center' }}>

                            <Text style={{ fontSize: FontSize.Size14, fontWeight: 'bold', color: colors.black, textAlign: 'left' }}>Bags Weight</Text>

                            <Text style={{ fontSize: FontSize.Size14, fontWeight: '400', color: colors.black, textAlign: 'left' }}>{Weight} KG</Text>

                        </View>

                        <View style={{ alignSelf: 'center', alignItems: 'center', justifyContent: 'center' }}>

                            <Text style={{ fontSize: FontSize.Size14, fontWeight: 'bold', color: colors.black, textAlign: 'left' }}>Destination</Text>

                            <Text style={{ fontSize: FontSize.Size14, fontWeight: '400', color: colors.black, textAlign: 'left' }}>{item.Destination}</Text>

                        </View>

                    </View>

                    <View style={{ width: "80%", paddingLeft: 10, alignSelf: 'center', marginTop: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{ padding: 5 }}>
                            <MaterialIcons name='check-box' size={FontSize.Size20} color={"rgba(0,0,0,0)"} />
                        </TouchableOpacity>

                        <View style={{ width: "44%", flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                            <Text style={{ fontSize: FontSize.Size14, fontWeight: 'bold', color: colors.black, textAlign: 'left' }}>BagTag</Text>
                        </View>

                        <View style={{ width: "40%", flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingRight: 10, }}>
                            <Text style={{ fontSize: FontSize.Size14, fontWeight: 'bold', color: colors.black, textAlign: 'left' }}>Weight(kg)</Text>

                        </View>

                    </View>

                    <View style={{ width: "80%", alignSelf: 'center', marginTop: 5, height: screenHeight - 265, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 8, overflow: 'hidden' }}>

                        <FlatList
                            style={{}}
                            data={item.BaggageArray}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item, index }) => (

                                <View key={index}>

                                    <MultiSelection item={item} setRefresh={setRefresh} />

                                    <View style={{ width: '70%', marginRight: '9%', alignSelf: 'flex-end', height: 0.8, backgroundColor: colors.DotActive }} />

                                </View>
                            )}
                            keyExtractor={item => item.Id}
                        />

                    </View>

                    <TouchableOpacity activeOpacity={1} onPress={() => { Submit() }} style={{ marginTop: 20, marginBottom: 5, alignSelf: 'center', height: 48, width: '40%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                        <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Submit</Text>

                    </TouchableOpacity>

                </View>

            </View>

        </View>

    )
}

const MultiSelection = (props) => {

    const [Refresh, setrefresh] = useState(0);

    const { item, setRefresh } = props;

    const Selections = () => {

        if (item.Selected) {
            item.Selected = false
        }
        else {
            item.Selected = true
        }

        setrefresh(new Date().getTime());
        setRefresh(new Date().getTime());
    }

    return (
        <View key={Refresh} style={{ width: "100%", height: 40, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: 10, }}>

            <TouchableOpacity activeOpacity={1} onPress={() => { Selections() }} style={{ padding: 5 }}>
                <MaterialIcons name='check-box' size={FontSize.Size20} color={item.Selected ? colors.DotActive : colors.gray} />
            </TouchableOpacity>

            <View style={{ width: "44%", flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>

                <Text style={{ fontSize: FontSize.Size14, fontWeight: '400', color: colors.black, textAlign: 'left' }}>{item.BagNumber}</Text>
            </View>

            <View style={{ width: "40%", flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingRight: 10, }}>

                <Text style={{ fontSize: FontSize.Size14, fontWeight: '400', color: colors.black, textAlign: 'left' }}>{item.BagWeight} KG</Text>
            </View>

        </View>
    )

}

export default connect()(SplitPopup);
