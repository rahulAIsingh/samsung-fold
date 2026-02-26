import * as colors from './Colors';

export const Camera_icon_color = (value) => {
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