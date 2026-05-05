import { Dimensions, StyleSheet } from "react-native";

import { colors } from "@/src/theme";
import { metrics } from "@/src/utils";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: metrics.height(40),
    backgroundColor: colors.background,
  },
  image: {
    width: metrics.width(200),
    height: metrics.height(200),
    marginVertical: 20,
    alignSelf: "center",
    borderRadius: 12,
  },
  imageContainer: {
    width: "80%",
    height: metrics.height(200),
    borderWidth: metrics.width(2),
    borderColor: colors.border,
    borderRadius: 20,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "10%",
    // overflow: "hidden",
  },
  uploadImageIcon: {
    width: metrics.width(120),
    height: metrics.height(120),
    tintColor: "#242831",
  },
  uploadImageSelected: {
    width: "100%",
    height: "100%",
    borderRadius: 19,
  },
  clickText: {
    color: colors.text,
    marginTop: metrics.height(10),
  },
  buttonWrapper: {
    alignItems: "center",
    marginTop: metrics.height(30),
  },
  loaderContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  loader: {
    height: metrics.width(100),
    marginHorizontal: "auto",
    width: metrics.width(80),
  },
  crossButton: {
    height: metrics.height(22),
    width: metrics.width(22),
    backgroundColor: "#9E9E9E",
    borderRadius: 100,
    position: "absolute",
    zIndex: 1,
    top: -10,
    right: -10,
    justifyContent: "center",
    alignItems: "center",
  },
  crossImageIcon: {
    height: metrics.height(8),
    width: metrics.width(8),
    tintColor: "#000000",
  },
});

export default styles;
