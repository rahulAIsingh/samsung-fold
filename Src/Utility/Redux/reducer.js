import {
  CLEAR_STORAGE, NEtConnection, SELECTED_FLIGHT, NarrowFlight, UserName, SELECTED_COMPARTMENT,
  FlightDetailS, REFRESH_LOCAL_DATA_ARRAY, REFRESH_ALL_SCREEN, SHOW_NOTIFICATION, NOTIFICATION_DATA,
  FlightId, REFRESH_LIR_API, EDIT_LIR, SwapList, SUBMIT_FLAG, TOPDECKINFO, DECK, ROLENAME, LOCATION_DETAILS,
  BRS_TotalCheckedIn, BRS_TotalScanned, FlightSelected, ShowNotificationIMAGE, IMAGENotificationMessage,
  ShowNotificationDot, RefreshInterval,
  TRIGGER_BLINK,
  STOP_BLINK, REJECTIONLIST,
} from './types'

const initialState = {

  netconection: false,
  SelectedFlight: [],
  IsNarrowFlight: false,
  UserName: "",
  SelectedCompartmentIndex: 0,

  FlightSelected: {},
  FlightDetail: {},
  FlightId: 0,

  Refresh_local_data_array: 0,
  Refresh_all_screen: 0,
  SwapList: [],
  SubmitFlag: true,

  Show_Notification: false,
  Notification_data: "",
  Refresh_LIR_Api: 0,

  Edit_LIR: false,
  TopDeck_Info: {},

  Deck: "",

  RoleName: "",
  Location_details: {},

  BRS_TotalCheckedIn: "",
  BRS_TotalScanned: "",

  ShowNotificationImage: false,
  ImageNotificationMessage: "",
  ShownotificationDot: false,

  refreshInterval: 1,

  blinkingCompartments: [],
  RejectionsList: [],
};

const Reducer = (state = initialState, action = {}) => {
  switch (action.type) {

    case CLEAR_STORAGE:
      return { ...state, ...initialState };

    case NEtConnection:
      return { ...state, netconection: action.payload }

    case REJECTIONLIST:
      return { ...state, RejectionsList: action.payload }

    case TRIGGER_BLINK:
      if (!state.blinkingCompartments.includes(action.payload)) {
        return {
          ...state,
          blinkingCompartments: [...state.blinkingCompartments, action.payload],
        };
      }
      return state;

    case STOP_BLINK:
      return {
        ...state,
        blinkingCompartments: state.blinkingCompartments.filter(
          (id) => id !== action.payload
        ),
      };

    case RefreshInterval:
      return { ...state, refreshInterval: action.payload }

    case BRS_TotalCheckedIn:
      return { ...state, BRS_TotalCheckedIn: action.payload }

    case ShowNotificationDot:
      return { ...state, ShownotificationDot: action.payload }

    case ShowNotificationIMAGE:
      return { ...state, ShowNotificationImage: action.payload }

    case IMAGENotificationMessage:
      return { ...state, ImageNotificationMessage: action.payload }

    case BRS_TotalScanned:
      return { ...state, BRS_TotalScanned: action.payload }

    case EDIT_LIR:
      return { ...state, Edit_LIR: action.payload }

    case LOCATION_DETAILS:
      return { ...state, Location_details: action.payload }

    case DECK:
      return { ...state, Deck: action.payload }

    case TOPDECKINFO:
      return { ...state, TopDeck_Info: action.payload }

    case UserName:
      return { ...state, UserName: action.payload }

    case ROLENAME:
      return { ...state, RoleName: action.payload }

    case REFRESH_LIR_API:
      return { ...state, Refresh_LIR_Api: action.payload }

    case SHOW_NOTIFICATION:
      return { ...state, Show_Notification: action.payload }

    case NOTIFICATION_DATA:
      return { ...state, Notification_data: action.payload }

    case REFRESH_LOCAL_DATA_ARRAY:
      return { ...state, Refresh_local_data_array: action.payload }

    case REFRESH_ALL_SCREEN:
      return { ...state, Refresh_all_screen: action.payload }

    case SELECTED_COMPARTMENT:
      return { ...state, SelectedCompartmentIndex: action.payload }

    case FlightId:
      return { ...state, FlightId: action.payload }

    case SELECTED_FLIGHT:
      return { ...state, SelectedFlight: action.payload }

    case NarrowFlight:
      return { ...state, IsNarrowFlight: action.payload }

    case FlightDetailS:
      return { ...state, FlightDetail: action.payload }

    case FlightSelected:
      return { ...state, FlightSelected: action.payload }

    case SwapList:
      return { ...state, SwapList: action.payload }

    case SUBMIT_FLAG:
      return { ...state, SubmitFlag: action.payload }

    default:
      return { ...state };
  }
};

export default Reducer;