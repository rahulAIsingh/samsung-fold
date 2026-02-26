import { useEffect, useRef } from "react";
import { Animated, TouchableOpacity } from "react-native";
import { useSelector } from "react-redux";
import { Rolls } from '../../Utility/Rollids';

const BlinkBox = ({ children, blinking, onPress, onLongPress, Navigate_To_Single_Compartment, item, style, screen }) => {
    const opacity = useRef(new Animated.Value(1)).current;

    const state = useSelector(state => state);

    useEffect(() => {
        let blinkAnim;

        if (Rolls[state.RoleName] == "Master" && blinking && Number(item.PendingImages) != 0) {
            blinkAnim = Animated.loop(
                Animated.sequence([
                    Animated.timing(opacity, { toValue: 0.2, duration: 500, useNativeDriver: true }),
                    Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
                ])
            );
            blinkAnim.start();
        } else {
            opacity.setValue(1); // reset
        }

        return () => {
            if (blinkAnim) blinkAnim.stop();
        };
    }, [blinking]);

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    const disable_check = () => {

        if (Rolls[state.RoleName] != "Master") {
            return true;
        }
        else if (item.CompartmentNo == 5 || state.FlightDetail.AircraftModel == "Narrow Body") {
            return true;
        }
        else if (screen != undefined && screen == "single") {
            return true;
        }
        else if ((item.Remarks.length > 1 && !check_true(item.IsLoaded) || item.Remarks.length == 1 && !check_true(item.NoFitConfirm))) {
            return true;
        }
        else if ((check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && state.FlightDetail.LoadCompletion == "Loading") {
            return true;
        }
        else if ((check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && state.FlightDetail.LoadCompletion == "ImageApprove" && Number(item.PendingImages) == 0 && Number(item.RejectedImages) == 0 && Number(item.ApprovedImages) > 0) {
            return true;
        }
        else if ((check_true(item.IsLoaded) || check_true(item.NoFitConfirm)) && state.FlightDetail.LoadCompletion == "ImageApprove" && Number(item.LocationImage) == 0) {
            return true;
        }
        else {
            return false;
        }

    }

    return (
        <TouchableOpacity
            activeOpacity={1}
            onPress={() => {
                if (!disable_check()) {
                    onPress();
                }
                else {
                    Navigate_To_Single_Compartment()
                }
            }}
            onLongPress={() => {
                if (Rolls[state.RoleName] == "Master" && (item.Remarks.length > 1 && !check_true(item.IsLoaded) || item.Remarks.length == 1 && !check_true(item.NoFitConfirm))) {
                    onLongPress();
                }
            }}
            style={[style]}

        >
            <Animated.View style={[{ opacity }]}>
                {children}
            </Animated.View>
        </TouchableOpacity >
    );
};

export default BlinkBox;