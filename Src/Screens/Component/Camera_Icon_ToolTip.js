import { Text, TouchableOpacity, StatusBar } from 'react-native';
import { useState } from 'react';
import { connect } from 'react-redux';
import FontSize from '../../Utility/FontSize';
import * as colors from '../../Utility/Colors';

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

import Entypo from 'react-native-vector-icons/Entypo';

import Tooltip from 'react-native-walkthrough-tooltip';

const Camera_Icon_ToolTip = ({ item, onPress }) => {

    const [ToolTipVisible, setToolTipVisible] = useState(false);

    const ContentText = (value) => {

        let text = "";

        if (Number(value.PendingImages) > 0) {
            text = `${value.PendingImages} Pending Images`;
        }
        else if (Number(value.PendingImages) == 0 && Number(value.ApprovedImages) > 0 && Number(value.RejectedImages) > 0) {
            text = `${value.ApprovedImages} Approved And ${value.RejectedImages} Rejected`;
        }
        else if (Number(value.PendingImages) == 0 && Number(value.ApprovedImages) == 0 && Number(value.RejectedImages) > 0) {
            text = `${value.RejectedImages} Rejected Images`;
        }
        else if (Number(value.PendingImages) == 0 && Number(value.ApprovedImages) > 0 && Number(value.RejectedImages) == 0) {
            text = `${value.ApprovedImages} Approved Images`;
        }


        return text;
    }

    const Camera_Color = (value) => {

        let color = colors.BackArrow;

        if (value.PendingImages > 0) {
            color = colors.PartialReadback;
        }
        else if (Number(value.PendingImages) == 0 && Number(value.ApprovedImages) > 0 && Number(value.RejectedImages) > 0) {
            color = colors.PartialReadback;
        }
        else if (Number(value.PendingImages) == 0 && Number(value.ApprovedImages) == 0 && Number(value.RejectedImages) > 0) {
            color = colors.red;
        }
        else if (Number(value.PendingImages) == 0 && Number(value.ApprovedImages) > 0 && Number(value.RejectedImages) == 0) {
            color = colors.DotActive;
        }

        return color;

    }

    return (
        <Tooltip
            isVisible={ToolTipVisible}
            topAdjustment={-STATUSBAR_HEIGHT}
            content={<Text style={{ color: colors.BackArrow, fontSize: FontSize.Size14, fontWeight: '600', }}>{ContentText(item)}</Text>}
            placement="top"
            onClose={() => setToolTipVisible(false)}
        >
            <TouchableOpacity activeOpacity={1} onPress={onPress} onLongPress={() => { setToolTipVisible(true) }} style={{ paddingVertical: 5 }}>

                <Entypo name='camera' style={{ fontSize: FontSize.Size18, color: Camera_Color(item), marginLeft: 10 }} />

            </TouchableOpacity>

        </Tooltip>
    )

}

export default connect()(Camera_Icon_ToolTip);