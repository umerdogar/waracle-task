import "react-native-gesture-handler";
import { registerRootComponent } from "expo";
// import {
//   configureReanimatedLogger,
//   ReanimatedLogLevel,
// } from "react-native-reanimated";

// configureReanimatedLogger({
//   level: ReanimatedLogLevel.error, // Minimum logging level (none | warn | info | debug | error)
//   strict: false, // Disable strict mode for fewer warnings
// });

import App from "./app/index";
registerRootComponent(App);
