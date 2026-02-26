// App.js
import { useEffect, useState } from 'react';
import {
    View,
    Image,
    StyleSheet,
    Dimensions,
    Text,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import TextRecognition from '@react-native-ml-kit/text-recognition';
import Svg, { Rect } from 'react-native-svg';
import ImagePicker from 'react-native-image-crop-picker';

import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors';

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

const windowWidth = Dimensions.get('window').width;

const OcrDetection = (props) => {
    const [imageUri, setImageUri] = useState(null);
    const [textBlocks, setTextBlocks] = useState([]);
    const [imageSizeOriginal, setImageSizeOriginal] = useState({ width: 0, height: 0 });
    const [imageSizeDisplay, setImageSizeDisplay] = useState({ width: 0, height: 0 });
    const [selectedIndex, setSelectedIndex] = useState(null);

    const { Close, URI, result } = props;

    useEffect(() => {
        if (URI != "") {
            setImageUri(URI.path);

            const { width, height } = URI;
            setImageSizeOriginal({ width, height });

            const displayWidth = windowWidth;
            const displayHeight = (height / width) * displayWidth;
            setImageSizeDisplay({ width: displayWidth, height: displayHeight });

            setSelectedIndex(null); // reset
            recognizeText(URI.path); // OCR only cropped part
        }
    }, [URI]);

    /** OCR recognition */
    const recognizeText = async (uri) => {
        try {
            const result = await TextRecognition.recognize(uri);
            setTextBlocks(result.blocks || []);

        } catch (error) {
            console.error('Text recognition error');
            setTextBlocks([]);
        }
    };

    /** When user taps inside image → select a detected block */
    const onTouch = (event) => {
        const { locationX, locationY } = event.nativeEvent;

        const scaleX = imageSizeOriginal.width / imageSizeDisplay.width;
        const scaleY = imageSizeOriginal.height / imageSizeDisplay.height;
        const touchX = locationX * scaleX;
        const touchY = locationY * scaleY;

        const index = textBlocks.findIndex(({ frame }) => {
            if (!frame) return false;
            return (
                touchX >= frame.left &&
                touchX <= frame.left + frame.width &&
                touchY >= frame.top &&
                touchY <= frame.top + frame.height
            );
        });

        setSelectedIndex(index !== -1 ? index : null);

        result(textBlocks[index !== -1 ? index : null]?.text)
    };

    /** Crop only the selected bounding box → re-run OCR */
    const cropSelectedBlock = () => {
        if (selectedIndex === null) return;

        const block = textBlocks[selectedIndex];
        if (!block?.frame) return;

        const { frame } = block;

        // Pre-crop dimensions (in case you want to suggest the detected box)
        const cropRegion = {
            x: frame.left,
            y: frame.top,
            width: frame.width,
            height: frame.height,
        };

        ImagePicker.openCropper({
            path: imageUri,
            mediaType: 'photo',
            freeStyleCropEnabled: true, // let user adjust freely
            cropperToolbarTitle: 'Adjust Selection',
            width: cropRegion.width,
            height: cropRegion.height,
        }).then((image) => {
            setImageUri(image.path);

            const { width, height } = image;
            setImageSizeOriginal({ width, height });

            const displayWidth = windowWidth;
            const displayHeight = (height / width) * displayWidth;
            setImageSizeDisplay({ width: displayWidth, height: displayHeight });

            setSelectedIndex(null); // reset
            recognizeText(image.path); // OCR only cropped part
        });
    };

    return (
        <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: colors.white }}>

            <View style={{ height: Platform.OS == 'android' ? 0 : STATUSBAR_HEIGHT, }}>
                <SafeAreaView >
                    <StatusBar hidden={false} barStyle='dark-content' backgroundColor={colors.TopNavBar} animated={true} />
                </SafeAreaView>
            </View>

            <View style={{ flex: 1, width: '100%', }}>

                <View style={{ height: 50, width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>

                    <TouchableOpacity activeOpacity={1} style={{ height: 45, width: 45, justifyContent: 'center', alignItems: 'center' }} onPress={() => { Close() }}>

                        <Ionicons name='arrow-back' style={{ fontSize: FontSize.Size25, color: colors.primary, marginRight: 5 }} />

                    </TouchableOpacity>

                    <Text style={{ fontSize: FontSize.Size18, marginLeft: 0, marginBottom: 2, fontWeight: '700', color: colors.primary, }}>OCR Detection</Text>

                    {textBlocks.length != 0 ? <TouchableOpacity activeOpacity={1} style={{ height: 45, width: 45, justifyContent: 'center', alignItems: 'center' }} onPress={() => { cropSelectedBlock() }}>

                        <Entypo name='crop' style={{ fontSize: FontSize.Size25, color: colors.DotActive, marginRight: 5 }} />

                    </TouchableOpacity>
                        : <View />}

                </View>

                {/* Image + Bounding Boxes */}
                {imageUri && (
                    <View
                        style={{ width: imageSizeDisplay.width, height: imageSizeDisplay.height }}
                        onStartShouldSetResponder={() => true}
                        onResponderRelease={onTouch}
                    >
                        <Image
                            source={{ uri: imageUri }}
                            style={{ width: imageSizeDisplay.width, height: imageSizeDisplay.height }}
                            resizeMode="contain"
                        />
                        <Svg
                            style={StyleSheet.absoluteFill}
                            viewBox={`0 0 ${imageSizeDisplay.width} ${imageSizeDisplay.height}`}
                            preserveAspectRatio="xMidYMid meet"
                        >
                            {textBlocks.map(({ frame }, i) => {
                                if (!frame) return null;
                                const scaleX = imageSizeDisplay.width / imageSizeOriginal.width;
                                const scaleY = imageSizeDisplay.height / imageSizeOriginal.height;
                                const isSelected = i === selectedIndex;

                                return (
                                    <Rect
                                        key={i}
                                        x={frame.left * scaleX}
                                        y={frame.top * scaleY}
                                        width={frame.width * scaleX}
                                        height={frame.height * scaleY}
                                        fill={isSelected ? 'rgba(55, 132, 68, 0.4)' : 'rgba(249, 219, 219, 0.4)'}
                                    />
                                );
                            })}
                        </Svg>
                    </View>
                )}

            </View>

        </View>
    );
}

export default OcrDetection;
