import {
    StyleSheet, Text as RNText, TouchableOpacity,
    View, Platform, SafeAreaView, StatusBar, Dimensions, Image,
} from 'react-native'
import React, { useEffect, useState } from 'react'

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import { connect } from 'react-redux';

import Svg, { Rect, Text } from 'react-native-svg';

import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import { launchCamera } from 'react-native-image-picker';

import YoloBridge from '../../Utility/YoloBridge';

import { checkLockStatus } from '../../Utility/calculator';

const labels = [
    'container',
    'pallet',
    'position',
    'red_locked',
    'red_unlocked',
    't-shape_locked',
    't-shape_unlocked',
    'yellow_locked',
    'yellow_unlocked',
];

const Aidetection = (props) => {

    const [imageUri, setImageUri] = useState(null);
    const [boxes, setBoxes] = useState([]);
    const [imageSize, setImageSize] = useState({ width: 0, height: 0 });



    useEffect(() => {
        (async () => {
            try {
                await YoloBridge.init('model.tflite', labels);
                console.log('Model initialized');
            } catch (e) {
                console.warn('Model initialization error');
            }
        })();
    }, []);


    const runDetection = async (response) => {

        try {
            const asset = response.assets[0];

            const imageBase64 = asset.base64;
            const uri = asset.uri;
            const { width, height } = asset;

            const result = await YoloBridge.detect(imageBase64);

            setImageUri(uri);
            setBoxes(result.boxes || []);

            const screenWidth = Dimensions.get('window').width - 60;
            const aspectRatio = width / height;
            const displayHeight = screenWidth / aspectRatio;
            setImageSize({ width: screenWidth, height: displayHeight });

            // for lock status setStatusText(processedText)
            const processedText = checkLockStatus(result.boxes || []);
            console.log(processedText)


        } catch (err) {
            console.log("DETECTION FAILED");
        }
    };

    const getImage = () => {
        let options = {
            mediaType: 'photo',
            includeBase64: true,

        };
        launchCamera(options, response => {

            if (response.error || response.errorCode) {
                return;
            }

            if (!response.didCancel && !response.customButton) {

                runDetection(response);
            }
        });
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.white }} >

            <View style={{ height: Platform.OS == 'android' ? 0 : STATUSBAR_HEIGHT, }}>
                <SafeAreaView >
                    <StatusBar hidden={true} barStyle='dark-content' backgroundColor={colors.white} animated={true} />
                </SafeAreaView>
            </View>


            {imageUri && (
                <View style={styles.imageWrapper}>
                    <View style={styles.imageContainer}>
                        <Image
                            source={{ uri: imageUri }}
                            style={{ width: imageSize.width, height: imageSize.height }}
                            resizeMode="contain"
                        />
                        <Svg style={StyleSheet.absoluteFillObject} width={imageSize.width} height={imageSize.height}>
                            {boxes.map((box, index) => {
                                const x1 = box.x1 * imageSize.width;
                                const y1 = box.y1 * imageSize.height;
                                const x2 = box.x2 * imageSize.width;
                                const y2 = box.y2 * imageSize.height;
                                const boxWidth = x2 - x1;
                                const boxHeight = y2 - y1;

                                return (
                                    <React.Fragment key={index}>
                                        <Rect
                                            x={x1}
                                            y={y1}
                                            width={boxWidth}
                                            height={boxHeight}
                                            stroke="#ff1744"
                                            strokeWidth={3}
                                            fill="none"
                                        />
                                        <Text
                                            x={x1 + 4}
                                            y={y1 > 20 ? y1 - 8 : y1 + 16}
                                            fill="#ff1744"
                                            fontSize={14}
                                            fontWeight="bold"
                                        >
                                            {box.clsName}
                                        </Text>
                                    </React.Fragment>
                                );
                            })}
                        </Svg>
                    </View>
                </View>
            )}

            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', }} >

                <View style={{ width: "60%", position: 'absolute', bottom: 5, alignItems: 'center', justifyContent: 'center' }}>

                    <TouchableOpacity onPress={() => { getImage() }} activeOpacity={1} style={{ width: "100%", marginTop: 25, height: 47, alignItems: 'center', justifyContent: 'center', borderRadius: 6, backgroundColor: colors.ForgotPassword }}>

                        <RNText style={{ color: colors.white, fontWeight: 'bold', fontSize: FontSize.Size15, }}>Capture Image</RNText>

                    </TouchableOpacity>

                </View>

            </View>

        </View>
    )

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f7fa',
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#1a1a1a',
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    pickButton: {
        backgroundColor: '#1976d2',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 20,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    pickButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    statusContainer: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 12,
        marginBottom: 20,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    statusLabel: {
        fontSize: 14,
        color: '#555',
        marginBottom: 4,
    },
    statusText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    loadingContainer: {
        alignItems: 'center',
        marginVertical: 20,
    },
    loadingText: {
        marginTop: 10,
        color: '#555',
        fontSize: 16,
    },
    imageWrapper: {
        alignItems: 'center',
        marginTop: 10,
    },
    imageContainer: {
        position: 'relative',
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        backgroundColor: '#fff',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#fff',
        padding: 24,
        borderRadius: 16,
        width: '80%',
        alignItems: 'center',
        elevation: 10,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
    },
    modalButton: {
        backgroundColor: '#1976d2',
        width: '100%',
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 12,
    },
    modalButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    cancelButton: {
        backgroundColor: '#eee',
    },
    cancelButtonText: {
        color: '#333',
        fontWeight: '600',
    },
});

export default connect()(Aidetection);