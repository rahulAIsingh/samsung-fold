import {
  CLEAR_STORAGE, NEtConnection, SELECTED_FLIGHT, NarrowFlight, UserName, SELECTED_COMPARTMENT,
  FlightDetailS, REFRESH_LOCAL_DATA_ARRAY, REFRESH_ALL_SCREEN, NOTIFICATION_DATA, SHOW_NOTIFICATION,
  FlightId, REFRESH_LIR_API, SwapList, SUBMIT_FLAG, EDIT_LIR, TOPDECKINFO, DECK, ROLENAME, LOCATION_DETAILS,
  BRS_TotalCheckedIn, BRS_TotalScanned, FlightSelected, ShowNotificationIMAGE, IMAGENotificationMessage,
  ShowNotificationDot, RefreshInterval, TRIGGER_BLINK, STOP_BLINK,
  REJECTIONLIST
} from './types';

export const Clear_Storage = () => ({
  type: CLEAR_STORAGE
});

export const NetworkConnection = value => ({
  type: NEtConnection,
  payload: value
});

export const SetRefreshInterval = value => ({
  type: RefreshInterval,
  payload: value
});

export const triggerBlink = (compartmentId) => ({
  type: TRIGGER_BLINK,
  payload: compartmentId,
});

export const stopBlink = (compartmentId) => ({
  type: STOP_BLINK,
  payload: compartmentId,
});

export const StoreRejectionsList = (value) => ({
  type: REJECTIONLIST,
  payload: value,
});

export const Set_ShowNotificationDot = value => ({
  type: ShowNotificationDot,
  payload: value
});

export const Set_ShowNotificationImage = value => ({
  type: ShowNotificationIMAGE,
  payload: value
});

export const Set_ImageNotificationMessage = value => ({
  type: IMAGENotificationMessage,
  payload: value
});

export const Set_BRS_TotalCheckedIn = value => ({
  type: BRS_TotalCheckedIn,
  payload: value
});

export const Set_BRS_TotalScanned = value => ({
  type: BRS_TotalScanned,
  payload: value
});

export const SetUserName = value => ({
  type: UserName,
  payload: value
});

export const SetLocation_details = value => ({
  type: LOCATION_DETAILS,
  payload: value
});

export const SetRoleName = value => ({
  type: ROLENAME,
  payload: value
});

export const SetEdit_LIR = value => ({
  type: EDIT_LIR,
  payload: value
});

export const Set_Deck = value => ({
  type: DECK,
  payload: value
});

export const Set_TopDeck_Info = value => ({
  type: TOPDECKINFO,
  payload: value
});

export const SetRefresh_LIR_Api = value => ({
  type: REFRESH_LIR_API,
  payload: value
});

export const SetShow_Notification = value => ({
  type: SHOW_NOTIFICATION,
  payload: value
});

export const SetNotification_Date = value => ({
  type: NOTIFICATION_DATA,
  payload: value
});

export const SetRefresh_local_data_array = value => ({
  type: REFRESH_LOCAL_DATA_ARRAY,
  payload: value
});

export const SetRefresh_all_screen = value => ({
  type: REFRESH_ALL_SCREEN,
  payload: value
});

export const SetFlightId = value => ({
  type: FlightId,
  payload: value
});

export const SetFlightSelected = value => ({
  type: FlightSelected,
  payload: value
});

export const SetFlightDetail = value => ({
  type: FlightDetailS,
  payload: value
});

export const SetSelectedCompartment = value => ({
  type: SELECTED_COMPARTMENT,
  payload: value
});

export const SetSelectedFlight = value => ({
  type: SELECTED_FLIGHT,
  payload: value
});

export const SetNarrowFlight = value => ({
  type: NarrowFlight,
  payload: value
});


export const SetSwapList = value => ({
  type: SwapList,
  payload: value
});

export const SetSubmitFlag = value => ({
  type: SUBMIT_FLAG,
  payload: value
});

