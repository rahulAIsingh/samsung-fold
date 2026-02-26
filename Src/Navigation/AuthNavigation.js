import { connect } from 'react-redux';

import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

// ---------------- Auths ---------------------- //

import Splash from '../Screens/SplashScreen/Splash';
import Login from '../Screens/Login/Login';
import ForgotPassword from '../Screens/ForgotPassword/ForgotPassword';
import Dashboard from '../Screens/Dashboard';
import FlightView from '../Screens/FlightView';
import AllCompartment from '../Screens/AllCompartment';
import SingleCompartment from '../Screens/SingleCompartment';
import ControllerSingleCompartment from '../Screens/ControllerSingleCompartment'; 


// Narrow body

import NarrowBody_FlightView from '../Screens/NarrowBody_FlightView';
import NarrowBody_AllCompartment from '../Screens/NarrowBody_AllCompartment';
import NarrowBody_SingleCompartment from '../Screens/NarrowBody_SingleCompartment'; 
import Scanner_screen from '../Screens/Scanner_screen'; 

// Cargo screen

import Cargo_FlightView from '../Screens/Cargo_FlightView';
import Cargo_AllCompartment from '../Screens/Cargo_AllCompartment';
import Cargo_SingleCompartment from '../Screens/Cargo_SingleCompartment';

// Mobile screen

import Mobile_Login from '../Screens/Mobile/Login/Mobile_Login';
import Mobile_Dashboard from '../Screens/Mobile/Dashboard';
import Mobile_ForgotPassword from '../Screens/Mobile/ForgotPassword/ForgotPassword';
import Mobile_SpecialInstructions from '../Screens/Mobile/SpecialInstructions';
import Mobile_FlightView from '../Screens/Mobile/FlightView';
import Mobile_LockingInstructions from '../Screens/Mobile/LockingInstructions';
import Mobile_SingleCompartment from '../Screens/Mobile/SingleCompartment';

import Mobile_AllCompartment from '../Screens/Mobile/AllCompartment';

import Mobile_BulkLoding from '../Screens/Mobile/BulkLoding';

import Aidetection from '../Screens/Aidetection';

const AuthNavigation = () => {

    return (
        <NavigationContainer>

            <Stack.Navigator
                initialRouteName='Splash'
                screenOptions={{ headerShown: false, gestureEnabled: false, presentation: 'transparentModal' }}>

                <Stack.Screen name="Splash" component={Splash} />
                
                <Stack.Screen name="Aidetection" component={Aidetection} />

                <Stack.Screen name="Login" component={Login} />
                <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
                <Stack.Screen name="Dashboard" component={Dashboard} />
                <Stack.Screen name="Scanner_screen" component={Scanner_screen} />
 

                {/* { Wide body screens } */}
                <Stack.Screen name="FlightView" component={FlightView} />
                <Stack.Screen name="AllCompartment" component={AllCompartment} />
                <Stack.Screen name="SingleCompartment" component={SingleCompartment} />
                <Stack.Screen name="ControllerSingleCompartment" component={ControllerSingleCompartment} />
 

                {/* { Narrow body screens } */}
                <Stack.Screen name="NarrowBody_FlightView" component={NarrowBody_FlightView} />
                <Stack.Screen name="NarrowBody_AllCompartment" component={NarrowBody_AllCompartment} />
                <Stack.Screen name="NarrowBody_SingleCompartment" component={NarrowBody_SingleCompartment} />


                {/* { Cargo screens } */}
                <Stack.Screen name="Cargo_FlightView" component={Cargo_FlightView} />
                <Stack.Screen name="Cargo_AllCompartment" component={Cargo_AllCompartment} />
                <Stack.Screen name="Cargo_SingleCompartment" component={Cargo_SingleCompartment} />


                {/* { Mobile screens } */}
                <Stack.Screen name="Mobile_Login" component={Mobile_Login} />
                <Stack.Screen name="Mobile_ForgotPassword" component={Mobile_ForgotPassword} />
                <Stack.Screen name="Mobile_Dashboard" component={Mobile_Dashboard} />
                <Stack.Screen name="Mobile_SpecialInstructions" component={Mobile_SpecialInstructions} />
                <Stack.Screen name="Mobile_FlightView" component={Mobile_FlightView} />
                <Stack.Screen name="Mobile_LockingInstructions" component={Mobile_LockingInstructions} />
                <Stack.Screen name="Mobile_AllCompartment" component={Mobile_AllCompartment} />
                <Stack.Screen name="Mobile_SingleCompartment" component={Mobile_SingleCompartment} />
                <Stack.Screen name="Mobile_BulkLoding" component={Mobile_BulkLoding} />


            </Stack.Navigator>
        </NavigationContainer>
    );

}

export default connect()(AuthNavigation);