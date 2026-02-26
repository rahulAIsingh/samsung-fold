import { useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import * as colors from '../../Utility/Colors';

import FastImage from "react-native-fast-image";

const ImageWithLoader = ({ uri, style }) => {
    const [loading, setLoading] = useState(true);

    return (
        <View style={[style, styles.container]}>
            {loading && (
                <View style={styles.loader}>
                    <ActivityIndicator size="small" color={colors.DotActive} />
                </View>
            )}

            <FastImage
                style={[StyleSheet.absoluteFill, style]}
                source={{
                    uri,
                    priority: FastImage.priority.high,
                    cache: FastImage.cacheControl.immutable,
                }}
                onLoadStart={() => {
                    setLoading(true)
                }}
                onLoadEnd={() => {
                    setLoading(false)
                }}
                resizeMode={FastImage.resizeMode.stretch}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    loader: {
        position: 'absolute',
        zIndex: 1,
    },
});

export default ImageWithLoader;