import {
    Text,
    View, Image, PanResponder, Animated
} from 'react-native'
import { useRef, useEffect } from 'react'
import images from '../../../Utility/Images';
import FontSize from '../../../Utility/FontSize';
import * as colors from '../../../Utility/Colors'

import { connect } from 'react-redux';

const DropDown = (props) => {
    const { item, dropZoneValues, InsideOfSelectionLocation, Selected, Reset } = props;

    useEffect(() => {
        Animated.spring(pan_trolley, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).reset();

        panResponder_trolley.panHandlers = {};

        return () => {

        }
    }, [Reset])


    // trolley
    const pan_trolley = useRef(new Animated.ValueXY()).current;


    // trolley
    const panResponder_trolley = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onPanResponderMove: (event, gesture) => {

                Animated.event([null, { dx: pan_trolley.x, dy: pan_trolley.y }], { useNativeDriver: false })(event, gesture);
            },
            onPanResponderRelease: (event, gesture) => {
                if (isInsideDropZone(gesture)) {
                    // Object dropped in the drop zone
                    // Perform desired action here
                    InsideOfSelectionLocation(item)

                } else {
                    // Object dropped outside the drop zone
                    // Reset the position of the object
                    Animated.spring(pan_trolley, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
                }
            },
        })
    ).current;

    const isInsideDropZone = (gesture) => {
        return (
            dropZoneValues.current &&
            (gesture.moveX > dropZoneValues.current.pageX && gesture.moveX < (dropZoneValues.current.pageX + dropZoneValues.current.width)) &&
            gesture.moveY > dropZoneValues.current.pageY && gesture.moveY < (dropZoneValues.current.pageY + dropZoneValues.current.height)
        );
    };

    return (

        <Animated.View style={[pan_trolley.getLayout(), { height: '78%', width: '20%', marginLeft: 5, borderBottomWidth: item.Location != "" && item.Location == Selected ? 2 : 0, borderBottomColor: colors.red, }]} {...panResponder_trolley.panHandlers}>

            <Image source={images.trolley} style={[{ resizeMode: 'contain', marginLeft: 15, height: '100%', width: '100%', zIndex: 1, }]} />

            <View style={{ position: 'absolute', top: 0, bottom: '20%', right: '0%', justifyContent: 'center', alignItems: 'center', zIndex: 1, width: '60%' }}>

                <Text numberOfLines={6} style={{ fontSize: FontSize.Size10, textAlign: 'center', fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>

            </View>

        </Animated.View>

    )

}

export default connect()(DropDown);
