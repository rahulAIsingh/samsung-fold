import { useRef } from "react";
import {
  StyleSheet,
  Dimensions,
  Animated,
} from "react-native";
import {
  PanGestureHandler,
  PinchGestureHandler,
  TapGestureHandler,
  State,
} from "react-native-gesture-handler";

const { width, height } = Dimensions.get("window");

const CustomImageZoom = ({ uri }) => {
  const scale = useRef(new Animated.Value(1)).current;
  const lastScale = useRef(1);

  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const lastOffset = useRef({ x: 0, y: 0 });

  const focalX = useRef(new Animated.Value(width / 2)).current;
  const focalY = useRef(new Animated.Value(height / 2)).current;

  const doubleTapRef = useRef();

  // 🔹 Pinch gesture with focal point
  const onPinchEvent = Animated.event(
    [
      {
        nativeEvent: {
          scale: scale,
          focalX: focalX,
          focalY: focalY,
        },
      },
    ],
    { useNativeDriver: true }
  );

  const onPinchStateChange = (event) => {
    if (event.nativeEvent.oldState === State.ACTIVE) {
      lastScale.current *= event.nativeEvent.scale;
      if (lastScale.current < 1) lastScale.current = 1;
      if (lastScale.current > 4) lastScale.current = 4;
      scale.setValue(lastScale.current);
    }
  };

  // 🔹 Pan gesture
  const onPanEvent = Animated.event(
    [
      {
        nativeEvent: {
          translationX: translateX,
          translationY: translateY,
        },
      },
    ],
    { useNativeDriver: true }
  );

  const onPanStateChange = (event) => {
    if (event.nativeEvent.oldState === State.ACTIVE) {
      lastOffset.current.x += event.nativeEvent.translationX;
      lastOffset.current.y += event.nativeEvent.translationY;
      translateX.setOffset(lastOffset.current.x);
      translateX.setValue(0);
      translateY.setOffset(lastOffset.current.y);
      translateY.setValue(0);
    }
  };

  // 🔹 Double tap gesture
  const onDoubleTap = (event) => {
    if (event.nativeEvent.state === State.ACTIVE) {
      Animated.spring(scale, {
        toValue: lastScale.current > 1 ? 1 : 2,
        useNativeDriver: true,
      }).start(() => {
        lastScale.current = lastScale.current > 1 ? 1 : 2;
      });
    }
  };

  return (
    <TapGestureHandler
      ref={doubleTapRef}
      numberOfTaps={2}
      onHandlerStateChange={onDoubleTap}
    >
      <Animated.View style={styles.container}>
        <PinchGestureHandler
          onGestureEvent={onPinchEvent}
          onHandlerStateChange={onPinchStateChange}
        >
          <Animated.View style={{ flex: 1 }}>
            <PanGestureHandler
              onGestureEvent={onPanEvent}
              onHandlerStateChange={onPanStateChange}
            >
              <Animated.Image
                source={{ uri }}
                style={[
                  styles.image,
                  {
                    transform: [
                      // shift to focal point, scale, then shift back
                      { translateX: Animated.subtract(focalX, width / 2) },
                      { translateY: Animated.subtract(focalY, height / 2) },
                      { scale },
                      { translateX: Animated.multiply(-1, Animated.subtract(focalX, width / 2)) },
                      { translateY: Animated.multiply(-1, Animated.subtract(focalY, height / 2)) },
                      { translateX },
                      { translateY },
                    ],
                  },
                ]}
              />
            </PanGestureHandler>
          </Animated.View>
        </PinchGestureHandler>
      </Animated.View>
    </TapGestureHandler>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  image: {
    width,
    height,
    resizeMode: "contain",
  },
});

export default CustomImageZoom;
