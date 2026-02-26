import axios from 'axios';

import { NativeModules } from 'react-native';
const { NetworkUtils } = NativeModules;

import base64 from 'react-native-base64';

import NetInfo from '@react-native-community/netinfo';

const n = 'admin';
const p = 'password';

const MAX_RETRIES = 3;
const RETRY_DELAY = 2000; // 2 seconds

const resetConnections = async () => {
    try {
        await NetworkUtils.resetNetwork();
         
    } catch (error) {
        console.error('Network reset failed');
    }
};

// Helper to parse JSON safely
const isJsonParsable = string => {
    try {
        JSON.parse(string);
    } catch (e) {
        return false;
    }
    return true;
}

const getErrorMessageFromStatus = (status) => {
    switch (status) {
        case 400: return 'Bad request. Please check your input.';
         
        case 403: return 'Forbidden. You do not have access.';
        case 404: return 'Service not found.';
        case 408: return 'Request timed out. Try again.';
        case 429: return 'Too many requests. Please wait.';
        case 500: return 'Server error. Try again later.';
        case 502: return 'Bad gateway.';
        case 503: return 'Service unavailable.';
        case 504: return 'Gateway timeout.';
        default: return 'Unexpected error occurred.';
    }
};

const postServiceData_formdata = async (ServiceName, Request, retryCount = 0) => {

    let timeout;

    try {

        await resetConnections();

        const authHeader = 'Basic ' + base64.encode(`${n}:${p}`);

        const netState = await NetInfo.fetch();
        if (!netState.isConnected) {
            throw new Error("No internet connection.\nPlease check your internet");
        }

        const controller = new AbortController();
        timeout = setTimeout(() => controller.abort(), 1000 * 60); // 30 seconds timeout

        const response = await fetch(ServiceName, {
            method: 'POST',
            headers: {
                'Authorization': authHeader,
                'Content-Type': 'multipart/form-data',
                'Cache-Control': 'no-cache',
                 
            },
            body: Request,
            signal: controller.signal,
        });

        clearTimeout(timeout);

        const responseText = await response.text();

        let data;
        try {
            data = isJsonParsable(responseText)
                ? JSON.parse(responseText)
                : JSON.parse(responseText + '}'); // fallback for some broken responses
        } catch (e) {
            throw new Error("Invalid response format.");
        }

        return data;

    } catch (error) {
        clearTimeout(timeout);
        const status = error?.response?.status;

        if (status) {
            const message = getErrorMessageFromStatus(status);
            throw new Error(message);
        }

        if (error.name === 'AbortError' || error.message === 'canceled') {
            throw new Error('The request took too long and was canceled. Please check your connection and try again.');
        }

        const isRetriable =
            (error.name === 'AbortError' ||
                error.message === 'Network request failed' ||
                error.message === 'Network Error') && retryCount < MAX_RETRIES;

        if (isRetriable) {
            await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
            return postServiceData_formdata(ServiceName, Request, retryCount + 1);
        }

        throw new Error(error?.message || "Something went wrong in form upload");
    }
};


const postServiceData = async (ServiceName, Request, retryCount = 0) => {

    let timeoutId;

    try {

        await resetConnections();

        const authHeader = 'Basic ' + base64.encode(`${n}:${p}`);

        const netState = await NetInfo.fetch();
        if (!netState.isConnected) {
            throw new Error("No internet connection.\nPlease check your internet");
        }

        const source = axios.CancelToken.source();

        const timeoutseconds = 20000;

        timeoutId = setTimeout(() => {
            source.cancel("The request took too long and was canceled. Please check your connection and try again");
        }, timeoutseconds); // 30 seconds

        const response = await axios.post(ServiceName, Request, {
             
            cancelToken: source.token,
            headers: {
                'Authorization': authHeader,
                'Cache-Control': 'no-cache',
                'Connection': 'close',
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
        });

        clearTimeout(timeoutId);

        let data = response.data;
        if (typeof data === 'string') {
            try {
                data = JSON.parse(data);
            } catch (e) {
                throw new Error("Invalid response format.");
            }
        }

        return data;

    } catch (error) {

        clearTimeout(timeoutId);

        const status = error?.response?.status;

        if (error.message === 'Network Error') {
            throw new Error('The request took too long and was canceled. Please check your connection and try again.');
        }

        // If status code exists, throw descriptive error
        if (status) {
            const message = getErrorMessageFromStatus(status);
            throw new Error(message);
        }

        // Retry logic for network errors or timeouts
        const isRetriable =
            !error.response &&
            (error.message === 'Network Error' || error.code === 'ECONNABORTED');

        if (isRetriable && retryCount < MAX_RETRIES) {
            await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
            return postServiceData(ServiceName, Request, retryCount + 1);
        }

         
        // Final fallback
        throw new Error(error?.message);
    }
}


export { postServiceData, postServiceData_formdata };