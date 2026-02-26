import { Text, TouchableOpacity, View, Dimensions, FlatList, , useWindowDimensions} from 'react-native'
import { useEffect, useState } from 'react';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';

import { BlurView } from "@react-native-community/blur";

import DeviceInfo from 'react-native-device-info';

import { connect, useSelector, } from 'react-redux';
import { Rolls } from '../../Utility/Rollids';

const OffloadBaggagePopup = (props) => {
    const state = useSelector(state => state);

    const {height: screenHeight} = useWindowDimensions();

    const { Title, Close, onPress, BaggageList, SelectedBaggageType } = props;
 
    const [FilteredBaggageLis, setFilteredBaggageLis] = useState([]);


    useEffect(() => {

        let baggagearray = BaggageList.filter(item => item.BaggageType == SelectedBaggageType)
        setFilteredBaggageLis(baggagearray)

        return () => {
        }
    }, [])

    const Submit = () => {

        onPress(BaggageList);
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

                <View style={{ width: DeviceInfo.isTablet() ? Rolls[state.RoleName] == "Assistant" ? '85%' : '50%' : '96%', height: DeviceInfo.isTablet() ? Rolls[state.RoleName] == "Assistant" ? screenHeight / 1.5 : screenHeight - 40 : screenHeight / 1.5, backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 30 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-end' }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => { Close() }} style={{ paddingHorizontal: 13, paddingVertical: 10 }}>

                            <AntDesign name='closecircleo' style={{ fontSize: FontSize.Size22, color: colors.RED }} />

                        </TouchableOpacity>

                    </View>

                    <Text style={{ width: '60%', alignSelf: 'center', marginTop: -28, fontSize: FontSize.Size15, color: colors.primary, fontWeight: '700', textAlign: 'center' }}>{Title}</Text>

                    <View style={{ width: "80%", alignSelf: 'center', marginTop: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', }}>

                        <Text style={{ fontSize: FontSize.Size14, fontWeight: 'bold', color: colors.primary, textAlign: 'left' }}>BagTag</Text>

                    </View>

                    <View style={{ width: "80%", alignSelf: 'center', marginTop: 5, height: DeviceInfo.isTablet() ? Rolls[state.RoleName] == "Assistant" ? screenHeight / 2.1 : screenHeight / 1.6 : screenHeight / 2.24, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 8, overflow: 'hidden' }}>

                        <FlatList
                            data={FilteredBaggageLis}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item, index }) => (

                                <View key={index}>

                                    <MultiSelection item={item} />

                                    <View style={{ width: '70%', marginLeft: '20%', height: 0.8, backgroundColor: colors.DotActive }} />

                                </View>
                            )}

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

    const { item } = props;

    const Selections = () => {

        if (item.Selected) {
            item.Selected = false
        }
        else {
            item.Selected = true
        }

        setrefresh(new Date().getTime());
    }

    return (
        <View key={Refresh} style={{ width: "100%", height: 40, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingRight: 10, paddingLeft: 15, }}>

            <TouchableOpacity activeOpacity={1} onPress={() => { Selections() }} style={{ padding: 10 }}>

                <MaterialIcons name={!item.Selected ? "check-box-outline-blank" : 'check-box'} size={FontSize.Size20} color={item.Selected ? colors.DotActive : colors.gray} />

            </TouchableOpacity>

            <View style={{ width: 110, }}>

                <Text style={{ fontSize: FontSize.Size14, fontWeight: '400', color: colors.primary, }}>{item.BaggageType != "Cargo" ? item.BagtagNo : item.Weight}

                </Text>

            </View>

            <View style={{}}>

            </View>

        </View>
    )

}

export default connect()(OffloadBaggagePopup);
