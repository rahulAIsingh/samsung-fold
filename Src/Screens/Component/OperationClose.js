import { TouchableOpacity } from 'react-native';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors'

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { connect } from 'react-redux';

const OperationClose = (props) => {

    const { item, onPress } = props;

    const check_false = (Value) => {
        return String(Value).toLowerCase() === "false";
    }

    const check_true = (Value) => {
        return String(Value).toLowerCase() === "true";
    }

    return (

        <>
            {
                check_false(item.IsOperationClose) && item.Remarks.length > 1 && check_true(item.IsLoaded) &&
                <TouchableOpacity activeOpacity={1} onPress={onPress} style={{ paddingHorizontal: 10, paddingVertical: 5, }}>

                    <MaterialCommunityIcons name='check-bold' size={FontSize.Size22} color={colors.black} />

                </TouchableOpacity>
            }
        </>

    )
}

export default connect()(OperationClose);
