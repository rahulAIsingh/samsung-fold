import { useEffect, useState } from 'react';
import { 
    View,
    Modal,
    LogBox,
    Text, 
    TouchableOpacity
} from 'react-native'; 
  
import * as Color from '../../Utility/Colors';
import FontSize from '../../Utility/FontSize';

import DeviceInfo from 'react-native-device-info';

const ImageSelection = ({ selectedindex }) => {

    const [IsTablet, setIsTablet] = useState(false);
 
    useEffect(() => {
        setIsTablet(DeviceInfo.isTablet())
        return () => {

        }
    }, [])

    const selectedIndex = (val) => { 
        selectedindex(val);

    }

    LogBox.ignoreAllLogs(true);
    LogBox.ignoreLogs(['Remote debugger']);
    return (
        <>

            <Modal
                animationType="slide"
                onRequestClose={() => { }}
                supportedOrientations={['landscape', 'portrait']}
                transparent
                visible={true}>
                <View style={{ position: 'absolute', justifyContent: 'flex-end', alignItems: 'center', top: 0, left: 0, right: 0, bottom: 40, zIndex: 9, elevation: 0 }}>

                    <View style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2, }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5, backgroundColor: Color.white, borderRadius: 10 }}>

                        <TouchableOpacity activeOpacity={1} onPress={() => { selectedIndex(0) }} style={{ paddingLeft: IsTablet ? 150 : 100, paddingRight: IsTablet ? 150 : 100, paddingTop: 20, paddingBottom: 20, }}>

                            <Text style={{ fontSize: IsTablet ? FontSize.Size17 : FontSize.Size15, color: Color.DotActive, }}>Gallery</Text>

                        </TouchableOpacity>

                        <View style={{ height: 0.5, backgroundColor: Color.border }} />

                        <TouchableOpacity activeOpacity={1} onPress={() => { selectedIndex(1) }} style={{ paddingLeft: IsTablet ? 150 : 100, paddingRight: IsTablet ? 150 : 100, paddingTop: 20, paddingBottom: 20, }}>

                            <Text style={{ fontSize: IsTablet ? FontSize.Size17 : FontSize.Size15, color: Color.DotActive, }}>Camera</Text>

                        </TouchableOpacity>
 
                    </View>

                    <TouchableOpacity activeOpacity={1} onPress={() => { selectedIndex(2) }} style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2, }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5, paddingLeft: IsTablet ? 153 : 103, paddingRight: IsTablet ? 153 : 103, paddingTop: 20, paddingBottom: 20, justifyContent: 'center', alignItems: 'center', backgroundColor: Color.white, borderRadius: 10, marginTop: 8 }}>

                        <Text style={{ fontSize: IsTablet ? FontSize.Size20 : FontSize.Size17, color: Color.BackArrow, }}>Cancel</Text>

                    </TouchableOpacity>

                </View>
            </Modal>
        </>
    );
};

export default ImageSelection;