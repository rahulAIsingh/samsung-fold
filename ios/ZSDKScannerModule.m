//
//  ZSDKScannerModule.m
//  Ereadback
//
//  Created by Rahul Singh on 05/01/24.
//

#import "ZSDKScannerModule.h"
#import <React/RCTLog.h>
#import <UIKit/UIKit.h>

@implementation ZSDKScannerModule

RCT_EXPORT_MODULE();

//RCT_EXPORT_METHOD(zsdkScannerEnabled:(NSString *)message callback:(RCTResponseSenderBlock)callback) {
RCT_EXPORT_METHOD(zsdkScannerEnabled:(NSString *)message) {
  // Implement your native functionality here
  // Get the user-defined device name
//      NSString *userDeviceName = [[UIDevice currentDevice] name];
      
      // Display the device name in the console
      NSLog(@"User-defined device name: %@", message);
//     callback(@[[NSNull null], userDeviceName]);
}

RCT_EXPORT_METHOD(zsdkScannerStop:(NSString *)message) {
  // Implement your native functionality here
  // Get the user-defined device name
//      NSString *userDeviceName = [[UIDevice currentDevice] name];
      
      // Display the device name in the console
      NSLog(@"User-defined device name: %@", message);
//     callback(@[[NSNull null], userDeviceName]);
}

RCT_EXPORT_METHOD(zsdkScannerDisable:(NSString *)message) {
  // Implement your native functionality here
  // Get the user-defined device name
//      NSString *userDeviceName = [[UIDevice currentDevice] name];
      
      // Display the device name in the console
      NSLog(@"User-defined device name: %@", message);
//     callback(@[[NSNull null], userDeviceName]);
}

RCT_EXPORT_METHOD(zsdkScannerCheckZebra:(RCTResponseSenderBlock)callback) {
  // Implement your native functionality here
  // Get the user-defined device name
//      NSString *userDeviceName = [[UIDevice currentDevice] name];
      
      // Display the device name in the console
//      NSLog(@"User-defined device name: %@", message);
  callback(@[[NSNull null], @false]);
}

@end
