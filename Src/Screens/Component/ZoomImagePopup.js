import { View } from 'react-native';
import * as colors from '../../Utility/Colors'

import { BlurView } from "@react-native-community/blur";

import { connect } from 'react-redux';

import ImageView from "react-native-image-viewing";

const ZoomImagePopup = (props) => {
  const { Close, ImageURI } = props;

  const images = [
    {
      uri: ImageURI
    }
  ];

  return (

    <View style={{ flex: 1, position: 'absolute', top: 0, zIndex: 999, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.0)' }}>

      <BlurView
        style={{ flex: 1, }}
        blurType="light"
        blurAmount={6}
        reducedTransparencyFallbackColor="white">

      </BlurView>

      <View style={{ flex: 1, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', }}>

        <View style={{ width: '100%', height: '100%', backgroundColor: colors.WhiteOpacity5, borderWidth: 1, borderColor: colors.InputBorder, borderRadius: 0, overflow: 'hidden', }}>

          <ImageView
            images={images}
            imageIndex={0}
            visible={true}
            doubleTapToZoomEnabled={true}
            onRequestClose={Close}
          />

        </View>

      </View>

    </View>

  )
}

export default connect()(ZoomImagePopup);
