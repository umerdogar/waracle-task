import { StyleSheet } from "react-native";

import { metrics } from "@/src/utils/metrics";

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    // alignItems: "center",
    padding: metrics.width(20),
    // gap: 30,
    backgroundColor: "#5C5E64",
  },
  cameraIcon: {
    height: metrics.height(14),
    width: metrics.width(14),
    resizeMode: "cover",
    marginHorizontal: metrics.width(10),
    tintColor: "#ffffff",
  },
  galleryIcon: {
    height: metrics.height(14),
    width: metrics.width(14),
    resizeMode: "cover",
    marginHorizontal: metrics.width(10),
    tintColor: "#fff",
  },
  rowWrapper: {
    flexDirection: "row",
    marginBottom: metrics.height(24),
  },
  cameraText: {
    color: "#ffffff",
  },
});

export default styles;
