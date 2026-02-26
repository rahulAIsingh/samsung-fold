/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */ 
import { connect } from 'react-redux';

import 'react-native-gesture-handler';

import AuthNavigation from './Src/Navigation/AuthNavigation';

const App = () => {
   
  return (
    <AuthNavigation />
  )
};

export default connect()(App);
