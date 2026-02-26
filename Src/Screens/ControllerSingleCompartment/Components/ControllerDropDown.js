import { Text, View, Image, PanResponder, Animated } from 'react-native';
import { useRef, useEffect } from 'react'
import images from '../../../Utility/Images';
import FontSize from '../../../Utility/FontSize';
import * as colors from '../../../Utility/Colors'

import { connect } from 'react-redux';

const DropDown = (props) => {

    const { item, dropZoneValues, InsideOfSelectionLocation, Selected, Reset } = props;

    useEffect(() => {
        Animated.spring(pan_trolley, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).reset();
        Animated.spring(pan_container, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).reset();
        Animated.spring(pan_pellet, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).reset();

        panResponder_trolley.panHandlers = {};
        panResponder_container.panHandlers = {};
        panResponder_pellet.panHandlers = {};

        return () => {

        }
    }, [Reset])


    // trolley
    const pan_trolley = useRef(new Animated.ValueXY()).current;

    // container
    const pan_container = useRef(new Animated.ValueXY()).current;

    // pellet
    const pan_pellet = useRef(new Animated.ValueXY()).current;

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

                    if (item.Location == Selected) {
                        InsideOfSelectionLocation(item)
                    }
                    else {
                        Animated.spring(pan_trolley, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
                    }


                } else {
                    // Object dropped outside the drop zone
                    // Reset the position of the object
                    Animated.spring(pan_trolley, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
                }
            },
        })
    ).current;

    // container
    const panResponder_container = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onPanResponderMove: (event, gesture) => {

                Animated.event([null, { dx: pan_container.x, dy: pan_container.y }], { useNativeDriver: false })(event, gesture);

            },
            onPanResponderRelease: (event, gesture) => {
                if (isInsideDropZone(gesture)) {


                    if (item.Location == Selected) {
                        InsideOfSelectionLocation(item)
                    }
                    else {
                        Animated.spring(pan_container, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
                    }

                }
                else {
                    // Object dropped outside the drop zone
                    // Reset the position of the object
                    Animated.spring(pan_container, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
                }
            },
        })
    ).current;

    // pellet
    const panResponder_pellet = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onPanResponderMove: (event, gesture) => {

                Animated.event([null, { dx: pan_pellet.x, dy: pan_pellet.y }], { useNativeDriver: false })(event, gesture);

            },
            onPanResponderRelease: (event, gesture) => {

                if (isInsideDropZone(gesture)) {
                    // Object dropped in the drop zone
                    // Perform desired action here

                    if (item.Location == Selected) {
                        InsideOfSelectionLocation(item)
                    }
                    else {
                        Animated.spring(pan_pellet, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
                    }

                } else {
                    // Object dropped outside the drop zone
                    // Reset the position of the object
                    Animated.spring(pan_pellet, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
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

    const Check_Trolley_Pellet_Containor = (item) => {

        let flag = "";

        if (item.CompartmentNo == "5") {
            flag = "trolley";
        }
        else if (item.Location.slice(-1) == "P") {
            flag = "Pellet";
        }
        else if (item.Location.slice(-1) != "P" && item.CompartmentNo != "5") {
            flag = "Containor";
        }

        return flag;

    }

    return (
        Check_Trolley_Pellet_Containor(item) == "trolley" ?
            <Animated.View style={[pan_trolley.getLayout(), { height: '78%', width: '20%', marginLeft: 5, borderBottomWidth: item.Location == Selected ? 2 : 0, borderBottomColor: colors.red, }]} {...panResponder_trolley.panHandlers}>

                <Image source={images.trolley} style={[{ resizeMode: 'contain', marginLeft: 15, height: '100%', width: '100%', zIndex: 1, }]} />

                <View style={{ position: 'absolute', top: 0, bottom: '20%', right: '12%', justifyContent: 'center', alignItems: 'center', zIndex: 1, }}>

                    <Text style={{ fontSize: FontSize.Size10, textAlign: 'center', fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>

                </View>

            </Animated.View>
            :
            Check_Trolley_Pellet_Containor(item) == "Containor" ?

                <Animated.View style={[pan_container.getLayout(), { marginLeft: 10, height: '74%', width: '20%', borderBottomWidth: item.Location == Selected ? 2 : 0, borderBottomColor: colors.red, }]} {...panResponder_container.panHandlers}>

                    <Image source={images.container} blurRadius={4} style={[{ resizeMode: 'contain', height: '100%', width: '100%', zIndex: 1 }]} />

                    <View style={{ position: 'absolute', top: 0, bottom: '14%', left: 0, right: 0, justifyContent: 'center', alignItems: 'center', zIndex: 1, }}>

                        <Text style={{ fontSize: FontSize.Size12, textAlign: 'center', fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>

                    </View>

                </Animated.View>
                :

                Check_Trolley_Pellet_Containor(item) == "Pellet" ?
                    <Animated.View style={[pan_pellet.getLayout(), { marginLeft: 8, height: '73%', width: '25%', borderBottomWidth: item.Location == Selected ? 2 : 0, borderBottomColor: colors.red, }]} {...panResponder_pellet.panHandlers} >

                        <Image source={images.pellet} style={[{ resizeMode: 'contain', height: '100%', width: '100%', zIndex: 1 }]} />

                        <View style={{ position: 'absolute', top: 0, bottom: '14%', left: 0, right: 0, justifyContent: 'center', alignItems: 'center', zIndex: 1, }}>

                            <Text style={{ fontSize: FontSize.Size12, textAlign: 'center', fontWeight: '700', color: colors.black, }}>{item.Remarks}</Text>

                        </View>

                    </Animated.View>
                    :
                    null
    )

}

export default connect()(DropDown);
