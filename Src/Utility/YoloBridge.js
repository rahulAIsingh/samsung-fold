import { NativeModules, Platform } from 'react-native';
const Module = Platform.OS == 'android' ? NativeModules.YoloModule : NativeModules.YoloDetector

export default {
  init: async (modelPath, labels) => {
    return Module.initModel(modelPath, labels);
  },

  detect: async (base64Image) => {
    return Module.detect(base64Image);
  },

  clear: async () => {
    return Module.clear();
  }
};