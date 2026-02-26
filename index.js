/**
 * @format
 */
import crashlytics from '@react-native-firebase/crashlytics';

import { AppRegistry, Text, TextInput } from 'react-native';
import App from './App';
import { Provider } from 'react-redux';

import { name as appName } from './app.json';

import { PersistGate } from 'redux-persist/integration/react';

import { store, persistor } from './Src/Utility/Redux/Store';

import { PaperProvider } from 'react-native-paper';

Text.defaultProps = { ...(Text.defaultProps || {}), allowFontScaling: false };
Text.defaultProps.allowFontScaling = false;

TextInput.defaultProps = { ...(TextInput.defaultProps || {}), allowFontScaling: false };
TextInput.defaultProps.allowFontScaling = false;

// Save default handler
const defaultHandler = ErrorUtils.getGlobalHandler();

// Catch all uncaught JS errors and send to Crashlytics
ErrorUtils.setGlobalHandler((error, isFatal) => {
    crashlytics().recordError(error); // sends to Firebase

    // Optional: log to console as usual
    // console.log('Global JS error:', error);

    // Call default handler to keep red screen in debug
    defaultHandler(error, isFatal);
});

const Root = () => {
    return (
        <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
                <PaperProvider>
                    <App />
                </PaperProvider>
            </PersistGate>
        </Provider>
    );
};
function HeadlessCheck({ isHeadless }) {
    if (isHeadless) {
        // App has been launched in the background by iOS, ignore
        return null;
    }

    return <Root />;
}

AppRegistry.registerComponent(appName, () => HeadlessCheck);
