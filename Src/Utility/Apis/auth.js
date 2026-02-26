import DeviceInfo from 'react-native-device-info';
 
import { postServiceData, postServiceData_formdata } from './GetApiResponse';
import TableCreation from '../DB/TableCreation';


// export const URL = 'https://www.ereadback.com/webapi'; // prod
export const URL = 'https://prod.kavitechworld.com/WfsEreadbackv2PortalAPI'; // UAT new
// export const URL = 'https://prod.kavitechworld.com/KyteEreadbackv2PortalAPI'; // UAT old
// export const URL = 'https://kavitechworld.com/kyteereadbackv2deviceapidev'; // dev

export const CDN_URL = 'https://ereadbackcdn-fmgqg3djazerb6d6.a03.azurefd.net/webapi'; // prod

const AUTH_URL = URL + '/api/';

export const AI_Api = "https://kavitechworld.com/spg/image_check";

const ocruri = 'https://kavitechworld.com/UldReader?=null'; // dev
// const ocruri = 'https://www.ereadback.com/UldReader'; // prod


export const logout = (props) => {

    TableCreation.DeleteLandingFlights();
    TableCreation.DeleteFlights();

    TableCreation.DeleteLandingFlightLIR();
    TableCreation.DeleteFlightLIR();

    TableCreation.DeleteLandingCompartments();
    TableCreation.DeleteCompartments();

    TableCreation.DeleteLandingLocations();
    TableCreation.DeleteLocations();

    TableCreation.DeleteLandingSpecialTags();
    TableCreation.DeleteSpecialTags();

    TableCreation.DeleteLandingPallets();
    TableCreation.DeletePallets();

    TableCreation.DeleteLandingBaggages();
    TableCreation.DeleteBaggages();

    if (DeviceInfo.isTablet()) {
        props.navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
        });
    }
    else {
        props.navigation.reset({
            index: 0,
            routes: [{ name: 'Mobile_Login' }],
        });
    }

}

/*============================== Logout APi ==============================*/

export const Logout_Api = (request, props, setShowLoader, setShowAlertTitle, setShowAlert) => {
    return async function () {


        try {
            const responseJson = await postServiceData(AUTH_URL + 'Logout', request);

            if (responseJson?.IsAutoLogout || responseJson?.IsSuccess) {
                logout(props);
            }
            else {
                setShowAlertTitle(responseJson.ResponseMessage)
                setShowAlert(true)
            }

        } catch (error) {
            setShowAlertTitle(error?.message);
            setShowAlert(true);
        }
        finally {
            setShowLoader(false);
        }

    }
}

/*============================== Force Logout APi ==============================*/

export const Force_Logout_Api = (request, setShowLoader) => {
    return async function () {

        try {
            return await postServiceData(AUTH_URL + 'ForceLogoutUser', request);

        } catch (error) {
            return {
                IsSuccess: false,
                ResponseMessage: error?.message
            };
        }
        finally {
            setShowLoader(false);
        }
    }
}

/*============================== Login ==============================*/

export const Login = (request, setShowLoader) => {
    return async function () {

        try {
            return await postServiceData(`${AUTH_URL}login`, request);
        } catch (error) {
            setShowLoader(false);

            return { IsSuccess: false, IsAutoLogout: false, ResponseMessage: error?.message };
        }
    }
}

/*============================== SwitchRole ==============================*/

export const SwitchRole = (request, setShowLoader) => {
    return async function () {
        try {
            return await postServiceData(`${AUTH_URL}SwitchRole`, request);
        } catch (error) {
            setShowLoader(false);

            return { IsSuccess: false, IsAutoLogout: false, ResponseMessage: error?.message };
        }
    }
}

/*============================== Sent OTP ==============================*/

export const SentOTP = (param, setShowLoader) => {
    return async function () {

        try {
            return await postServiceData(AUTH_URL + 'ForgetPassword', param);

        } catch (error) {
            return {
                IsSuccess: false,
                ResponseMessage: error?.message
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}

/*============================== Validate OTP ==============================*/

export const ValidateOTP = (request, setShowLoader) => {
    return async function () {

        try {
            return await postServiceData(AUTH_URL + 'ValidateOTP', request);

        } catch (error) {

            return {
                IsSuccess: false,
                ResponseMessage: error?.message
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}

/*============================== Set New Password ==============================*/

export const Set_New_Password = (request, setShowLoader) => {
    return async function () {

        try {
            return await postServiceData(AUTH_URL + 'ResetPassword', request);
        } catch (error) {
            return {
                IsSuccess: false,
                ResponseMessage: error?.message
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}

/*============================== Get Flight List ==============================*/

export const Get_Flight_List = (request, props, setShowLoader, setAirlineList, setSearchArrayData, setLoadCompleted, setFinalReadback, setPartialReadback, setShowAlertTitle, setShowAlert) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'GetMisFlights', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
                return;
            }

            if (responseJson?.IsSuccess && Array.isArray(responseJson.Flights)) {
                const LIRTrue = responseJson.Flights.filter(item => item.IsLir);
                const LIRFalse = responseJson.Flights.filter(item => !item.IsLir);

                const Flights = [...LIRTrue, ...LIRFalse];

                setSearchArrayData(Flights);
                setAirlineList(Flights);

                setLoadCompleted(responseJson.LoadCompleted || 0);
                setFinalReadback(responseJson.FinalReadback || 0);
                setPartialReadback(responseJson.PartialReadback || 0);
            } else {
                // API call was not successful
                setSearchArrayData([]);
                setAirlineList([]);
                setLoadCompleted(0);
                setFinalReadback(0);
                setPartialReadback(0);
            }

        } catch (error) {
            setShowAlertTitle(error?.message);
            setShowAlert(true);

            // On error, clear out previous data
            setSearchArrayData([]);
            setAirlineList([]);
            setLoadCompleted(0);
            setFinalReadback(0);
            setPartialReadback(0);
        } finally {
            setShowLoader(false);
        }
    }
}

/*============================== Get FlightSats LIR ==============================*/

export const Get_FlightSats_LIR = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'FlightSatsLIR', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {
            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };

        } finally {
            setShowLoader(false);
        }

    }
}



/*============================== Change LIR ==============================*/

export const Change_LIR = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'ChangeLIR', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {
            return {
                IsSuccess: false,
                ResponseMessage: error?.message
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}

/*============================== Flight LIR Version ==============================*/

export const Flight_LIR_Version = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'FlightLIRVersion', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {
            setShowLoader(false);

            return {
                IsSuccess: false,
                ResponseMessage: error?.message
            };
        }

    }
}


/*============================== Updatelocation ==============================*/

export const Updatelocation = async (request, navigation, setShowLoader, UpdateDB, setApiAlertTitle, setShowApiAlert, SetSubmitFlag) => {

    try {
        const responseJson = await postServiceData(AUTH_URL + 'ControllerOperation', request);

        if (responseJson?.IsAutoLogout) {
            navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }],
            });
        }
        else if (responseJson?.IsSuccess) {
            setApiAlertTitle(responseJson.ResponseMessage);
            SetSubmitFlag();
            UpdateDB(request);
        }
        else {
            setApiAlertTitle(responseJson.ResponseMessage);
            setShowApiAlert(true);
        }
    } catch (error) {
        setApiAlertTitle(error?.message);
        setShowApiAlert(true);
    } finally {
        setShowLoader(false);
    }

}


/*============================== LoadUnload BagTag ==============================*/

export const BagTag_Load_Unload = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'BagTagLoad', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {

            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}

/*============================== BRSBagTagList ==============================*/

export const BRSBagTagList = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'BRSBagTagList', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {

            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}


/*============================== ControllerOperationSubmit ==============================*/

export const ControllerOperationSubmit = async (request, props, setShowLoader, onSuccess, setShowAlert, setShowAlertTitle) => {

    try {
        const responseJson = await postServiceData(AUTH_URL + 'ControllerOperationSubmit', request);
        setShowLoader(false);

        if (responseJson?.IsAutoLogout) {
            logout(props);
        }
        else if (responseJson?.IsSuccess) {
            setShowAlertTitle(responseJson.ResponseMessage);
            setShowAlert(true);
            onSuccess();
        }
        else {
            setShowAlertTitle(responseJson.ResponseMessage);
            setShowAlert(true);
        }
    } catch (error) {
        setShowAlertTitle(error?.message);
        setShowAlert(true);
    }
    finally {
        setShowLoader(false);
    }

}



/*============================== LoadUnload baggage ==============================*/

export const Load_Unload = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'LoadUnload', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {

            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };

        } finally {
            setShowLoader(false);
        }
    }
}

/*============================== BRS LoadConfirm baggage ==============================*/

export const BRS_LoadConfirm = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'LoadConfirm', request);

            if (responseJson.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {

            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };

        } finally {
            setShowLoader(false);
        }
    }
}


/*============================== Lock Unlock Locations & Pallet ==============================*/

export const LockImage_UnlockImage = (formData, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData_formdata(AUTH_URL + 'SaveImages', formData);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {

            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };

        } finally {
            setShowLoader(false);
        }
    }
}

/*============================== Lock Unlock Locations & Pallet ==============================*/

export const SaveParallelNoFit = (formData, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData_formdata(AUTH_URL + 'SaveParallelNoFit', formData);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {

            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };

        } finally {
            setShowLoader(false);
        }
    }
}

/*============================== Get LocationImages ==============================*/

export const Get_LocationImages = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'GetLIRImage', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {

            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };

        } finally {
            setShowLoader(false);
        }

    }
}

/*==============================  ChecklistAcceptance ==============================*/

export const ChecklistAcceptance = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'ChecklistAcceptance', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {

            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };

        }


    }
}
/*============================== OverrideAcceptance ==============================*/

export const OverrideAcceptance = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'OverrideAcceptance', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {

            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };

        }

    }
}

/*============================== SpecialLoadingInstruction ==============================*/

export const Get_SpecialLoadingInstruction = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'SpecialLoadingInstruction', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {

            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };

        } finally {
            setShowLoader(false);
        }

    }
}

/*============================== FlightBRSData ==============================*/

export const Get_FlightBRSData = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'FlightBRSData', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {
            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}

/*============================== BagSearch ==============================*/

export const Get_BagSearch = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'BagSearch', request);
            setShowLoader(false);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {
            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}

/*============================== BRSContainerInfo ==============================*/

export const Get_BRSContainerInfo = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'BRSContainerInfo', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {
            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}

/*============================== EReadbackFinal ==============================*/

export const EReadbackFinal = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'EReadbackFinal', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {
            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}


/*============================== ReopenLIRStatus ==============================*/

export const ReopenLIRStatus = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'ReopenLIRStatus', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }
        } catch (error) {
            setShowLoader(false);
            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}


/*============================== NoFitComfirm & Image Locations & Pallet ==============================*/

export const NoFitComfirm_Image = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'NoFitConfirm', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }
        } catch (error) {
            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}

/*============================== LocationImageStatus ==============================*/

export const LocationImageStatus = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'LocationImageStatus', request);
            setShowLoader(false);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }

        } catch (error) {
            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}

/*============================== EreadbackBagtagList ==============================*/

export const EreadbackBagtagList = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'EreadbackBagtagList', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }
        } catch (error) {
            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}

/*============================== UpdateFlightUserNotifications ==============================*/

export const UpdateFlightUserNotifications = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'UpdateFlightUserNotifications', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }
        } catch (error) {
            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}


/*============================== GetFlightUserNotifications ==============================*/

export const GetFlightUserNotifications = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'GetFlightUserNotifications', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }
        } catch (error) {
            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}


/*============================== AI_ApiCall_Lock ==============================*/

export const AI_ApiCall_Lock = (request, setShowLoader) => {
    return function () {

        return postServiceData(AI_Api, request, "").
            then(async (responseJson) => {

                return responseJson;

            })
            .catch(function (error) {
                setShowLoader(false);
            });

    }
}

/*============================== Upload Log ==============================*/

export const Upload_Log = (formData, props, setShowLoader) => {
    return function () {

        return postServiceData_formdata(AUTH_URL + 'UploadFile', formData, "").

            then(async (responseJson) => {

                if (responseJson.IsAutoLogout) {
                    logout(props);
                }
                else {
                    return responseJson;
                }

            })
            .catch(function (error) {
                setShowLoader(false);

            });

    }
}

/*============================== OperationClose baggage ==============================*/

export const OperationClose = (request, props, setShowLoader) => {
    return async function () {

        try {
            const responseJson = await postServiceData(AUTH_URL + 'OperationClose', request);

            if (responseJson?.IsAutoLogout) {
                logout(props);
            }
            else {
                return responseJson;
            }
        } catch (error) {
            return {
                IsSuccess: false,
                ResponseMessage: error?.message,
            };
        }
        finally {
            setShowLoader(false);
        }

    }
}

/*============================== Upload Log ==============================*/

export const OCR_Detection_api = (formData, props, setShowLoader) => {
    return function () {

        return postServiceData_formdata(ocruri, formData, "").

            then((responseJson) => {
                return responseJson;
            })
            .catch(function (error) {
                setShowLoader(false);

            });

    }
}