import { useState, useRef } from 'react';
import { View, ScrollView, TouchableOpacity, StyleSheet, Dimensions, Text, ImageBackground , useWindowDimensions} from 'react-native';

const {width: screenWidth} = useWindowDimensions();

import * as colors from '../../Utility/Colors';
import FontSize from '../../Utility/FontSize';
import { Platform } from 'react-native';

const DotIndicator = (props) => {

    const { data } = props;

    const scrollViewRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const handleScroll = (event) => {
        const offsetX = event.nativeEvent.contentOffset.x;
        const index = Math.round(offsetX / event.nativeEvent.layoutMeasurement.width);
        setActiveIndex(index);
    };

    const scrollToIndex = (index) => {
        scrollViewRef.current.scrollTo({ x: index * (Platform.OS == 'android' ? screenWidth / 2.8 : (screenWidth / 2.5) - 40), animated: true });
    };

    return (
        <ImageBackground blurRadius={20} style={styles.container}>
            <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={handleScroll}
                scrollEventThrottle={1}
                ref={scrollViewRef}
            >
                {data.map((item, index) => (
                    <View key={index} style={styles.page}>
                        <Text style={{ color: colors.white, fontSize: FontSize.Size16, fontWeight: 'bold' }}>{item.Title}</Text>
                        <Text style={{ color: colors.white, fontSize: FontSize.Size12, marginTop: 10 }}>{item.Description}</Text>
                    </View>
                ))}
            </ScrollView>
            <View style={styles.dotContainer}>
                {data.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        activeOpacity={0.5}
                        onPress={() => scrollToIndex(index)}
                        style={[
                            styles.dot,
                            index === activeIndex ? styles.activeDot : null,
                        ]}
                    />
                ))}
            </View>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.BackgroundBG,
        borderRadius: 8,
        padding: 20,
        color: colors.black
    },
    page: {
        padding: 5,
        width: Platform.OS == 'android' ? screenWidth / 2.8 : (screenWidth / 2.5) - 40,
         
    },
    dotContainer: {
        flexDirection: 'row',
        
        marginTop: 0,
        zIndex: 9999
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.DotInactive,
        marginHorizontal: 5,
    },
    activeDot: {
        backgroundColor: colors.DotActive,
    },
});

export default DotIndicator;