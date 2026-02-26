import { Text, TouchableOpacity, View, Dimensions, TextInput, FlatList, , useWindowDimensions} from 'react-native';
import { useEffect, useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

const {width: screenWidth} = useWindowDimensions();
const {height: screenHeight} = useWindowDimensions();

import { connect } from 'react-redux';

const BRSBagTagListPopup = (props) => {

    const { Title, Close, onPress, BaggageArray, setBRSBagTagList } = props;

    const [Refresh, setRefresh] = useState(0);
    const [Search, setSearch] = useState("");
    const [Weight, setWeight] = useState(0);
    const [SelectionArray, setSelectionArray] = useState([]);
    const [SearchArray, setSearchArray] = useState(BaggageArray);

    const [Selected, setSelected] = useState(false);

    useEffect(() => {

        let Selected_Bag = BaggageArray.filter((item) => item.Selected)
        setSelectionArray(Selected_Bag);

        let Weight = 0;
        Selected_Bag.map((item) => {
            Weight = Weight + item.Weight
        })

        setWeight(Weight)

    }, [Refresh]);

    const Submit = (type) => {

        if (SelectionArray.length == 0) {
            return;
        }
        else {

            let Pieces = 0;
            let Weight = 0;
            let BaggageArrays = [];


            BaggageArray.map((item) => {
                if (item.Selected) {
                    Pieces = Pieces + 1;
                    Weight = Weight + item.BagWeight;
                    BaggageArrays.push(item);
                }

            })

            onPress(type, BaggageArrays);

        }

    }

    const SearchValidations = (values) => {

        setSearch(values);


        const filteredData = BaggageArray.filter((item) =>
            Object.values(item).some((val) =>
                val.toString().toLowerCase().includes(values.toLowerCase())
            )
        );

        setSearchArray(filteredData);

    }

    const selectAllBaggage = (Selected) => {

        setSelected(!Selected);

        const updatedArray = BaggageArray.map(item => ({
            ...item,
            Selected: Selected ? false : true
        }));

        setSearchArray(updatedArray);

        setBRSBagTagList(updatedArray);
        setRefresh(new Date().getTime());
    };

    return (

        <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)' }}>

            <BlurView
                style={{ flex: 1, }}
                blurType="light"
                blurAmount={6}
                reducedTransparencyFallbackColor="white">

            </BlurView>

            <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>

                <View style={{ width: screenWidth <= 600 ? '95%' : '70%', height: screenHeight - 40, backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ paddingHorizontal: 13, paddingVertical: 10 }}>

                            <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                        </TouchableOpacity>

                    </View>

                    <Text style={{ width: '60%', alignSelf: 'center', marginTop: -28, fontSize: FontSize.Size15, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>{Title}</Text>

                    {
                        screenWidth <= 400 &&
                        <View style={{ width: '80%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', alignSelf: 'center', marginTop: 10 }}>

                            <View style={{ width: "100%", alignSelf: 'center', justifyContent: 'center' }}>

                                <View style={{ width: "100%", }}>

                                    <TextInput
                                        style={{ color: colors.primary, height: 45, width: "100%", fontSize: FontSize.Size14, borderRadius: 6, borderColor: colors.InputBorder, borderWidth: 1, paddingHorizontal: 8 }}
                                        maxLength={12}
                                        value={Search}
                                        underlineColorAndroid="transparent"
                                        placeholderTextColor={colors.gray}
                                        placeholder='Search here...'
                                        onChangeText={(text) => {
                                            SearchValidations(text);
                                        }}
                                    />

                                </View>

                            </View>
 
                        </View>
                    }

                    <View style={{ width: screenWidth <= 600 ? '90%' : '80%', flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'center', marginTop: 20 }}>

                        <View style={{ alignSelf: 'center', alignItems: 'center', justifyContent: 'center' }}>

                            <Text style={{ fontSize: FontSize.Size14, fontWeight: 'bold', color: colors.primary, textAlign: 'left' }}>Selected Bags</Text>

                            <Text style={{ fontSize: FontSize.Size14, fontWeight: '400', color: colors.primary, textAlign: 'left' }}>{SelectionArray.length}</Text>

                        </View>

                        <View style={{ alignSelf: 'center', alignItems: 'center', justifyContent: 'center' }}>

                            <Text style={{ fontSize: FontSize.Size14, fontWeight: 'bold', color: colors.primary, textAlign: 'left' }}>Bags Weight</Text>

                            <Text style={{ fontSize: FontSize.Size14, fontWeight: '400', color: colors.primary, textAlign: 'left' }}>{Weight} KG</Text>

                        </View>

                        {screenWidth > 400 &&
                            <View style={{ width: '50%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', alignSelf: 'center', marginTop: 0 }}>

                                <View style={{ width: "100%", alignSelf: 'center', justifyContent: 'center' }}>

                                    <View style={{ width: "100%", }}>

                                        <TextInput
                                            style={{ color: colors.primary, height: 45, width: "100%", fontSize: FontSize.Size14, borderRadius: 6, borderColor: colors.InputBorder, borderWidth: 1, paddingHorizontal: 8 }}
                                            maxLength={12}
                                            value={Search}
                                            placeholderTextColor={colors.gray}
                                            underlineColorAndroid="transparent"
                                            placeholder='Search here...'
                                            onChangeText={(text) => {
                                                SearchValidations(text);
                                            }}
                                        />

                                    </View>

                                </View>
 
                            </View>}

                    </View>

                    <View style={{ width: screenWidth <= 600 ? '90%' : "80%", paddingLeft: 10, alignSelf: 'center', marginTop: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => { selectAllBaggage(Selected) }} style={{ padding: 5 }}>
                            <MaterialIcons name={Selected ? 'check-box' : 'check-box-outline-blank'} size={FontSize.Size20} color={Selected ? colors.DotActive : colors.gray} />
                        </TouchableOpacity>

                        <View style={{ width: "44%", flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                            <Text style={{ fontSize: FontSize.Size14, fontWeight: 'bold', color: colors.primary, textAlign: 'left' }}>BagTag</Text>
                        </View>

                        <View style={{ width: "40%", flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingRight: 10, }}>
                            <Text style={{ fontSize: FontSize.Size14, fontWeight: 'bold', color: colors.primary, textAlign: 'left' }}>Weight(kg)</Text>

                        </View>

                    </View>

                    <View style={{ width: screenWidth <= 600 ? '90%' : "80%", alignSelf: 'center', marginTop: 5, height: screenWidth <= 400 ? screenHeight - (screenHeight / 2.5) : screenHeight - 265, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 8, overflow: 'hidden' }}>

                        <FlatList
                            style={{}}
                            data={SearchArray}
                            showsVerticalScrollIndicator={false}
                            keyboardShouldPersistTaps={"always"}
                            renderItem={({ item, index }) => (

                                <View>

                                    <MultiSelection item={item} setRefresh={setRefresh} />

                                    <View style={{ width: '70%', marginRight: '9%', alignSelf: 'flex-end', height: 0.8, backgroundColor: colors.DotActive }} />

                                </View>
                            )}
                            keyExtractor={item => item.BagTagNo}
                        />

                    </View>
 
                    <TouchableOpacity activeOpacity={1} onPress={() => { Submit("Offload") }} style={{ marginTop: 20, marginBottom: 5, alignSelf: 'center', height: 45, width: '40%', borderRadius: 10, backgroundColor: colors.DotActive, justifyContent: 'center', alignItems: 'center' }}>

                        <Text style={{ fontSize: FontSize.Size14, color: colors.white, fontWeight: '600', }}>Offload</Text>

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
                <MaterialIcons name={item.Selected ? 'check-box' : 'check-box-outline-blank'} size={FontSize.Size20} color={item.Selected ? colors.DotActive : colors.gray} />
            </TouchableOpacity>

            <View style={{ width: "44%", flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                 
                <Text style={{ fontSize: FontSize.Size14, fontWeight: '400', color: colors.primary, textAlign: 'left' }}>{item.BagTagNo}</Text>
            </View>

            <View style={{ width: "40%", flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingRight: 10, }}>
                 
                <Text style={{ fontSize: FontSize.Size14, fontWeight: '400', color: colors.primary, textAlign: 'left' }}>{item.Weight} KG</Text>
            </View>

        </View>
    )

}

export default connect()(BRSBagTagListPopup);