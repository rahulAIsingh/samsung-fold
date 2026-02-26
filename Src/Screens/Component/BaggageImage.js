import { TouchableOpacity, Dimensions, Image , useWindowDimensions} from 'react-native';

import images from '../../Utility/Images';
import * as colors from '../../Utility/Colors'

import { connect, useSelector } from 'react-redux';

const BaggageImage = (props) => {
    const state = useSelector(state => state);

    const {width: screenWidth} = useWindowDimensions();

    const { onPress } = props;

    const mobileView = () => {
        return screenWidth <= 400;
    }


    return (
        <>
            {state.FlightDetail.Signature.length < 5 &&
                <TouchableOpacity activeOpacity={1} onPress={onPress} style={{ paddingHorizontal: mobileView() ? 8 : 13, paddingVertical: 8, justifyContent: 'center', alignItems: 'center' }}>
                    <Image source={images.Bagtag} style={{ height: 20, width: 20, tintColor: colors.BackArrow, }} />
                </TouchableOpacity>
            }
        </>
    )
}

export default connect()(BaggageImage);