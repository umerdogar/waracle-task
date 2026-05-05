import { StyleSheet } from "react-native";

import { metrics } from "@/src/utils";
import { colors } from "@/src/theme";

const styles = StyleSheet.create({
  card: {
    marginBottom: metrics.height(30),
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    elevation: 3,
    height: "75%",
    // width: "48%",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  button: {
    textAlign: "center",
    fontWeight: "600",
    color: colors.text,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: metrics.height(8),
  },
  heartFilled: {
    height: metrics.height(18),
    width: metrics.width(18),
    resizeMode: "cover",
    tintColor: "red",
    position: "absolute",
    top: 10,
    right: 10,
  },
  heartUnFilled: {
    height: metrics.height(18),
    width: metrics.width(18),
    resizeMode: "cover",
    position: "absolute",
    top: 10,
    right: 10,
  },
  upArrow: {
    height: metrics.height(12),
    width: metrics.width(12),
    resizeMode: "cover",
    tintColor: "green",
    transform: [{ rotate: "90deg" }],
    marginRight: metrics.width(6),
  },
  downArrow: {
    height: metrics.height(12),
    width: metrics.width(12),
    resizeMode: "cover",
    tintColor: "red",
    transform: [{ rotate: "270deg" }],
    marginRight: metrics.width(6),
  },
  voteRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  scoreText: {
    fontWeight: "600",
    color: colors.text,
    marginTop: metrics.height(4),
    fontSize: metrics.scaleFont(12),
  },
  imageWrapper: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 12,
    overflow: "hidden",
  },
  scoreContainer: {
    flexDirection: "row",
  },

  scoreLabel: {
    color: "#fff",
    // marginRight: 4,
    fontWeight: "600",
  },
});

export default styles;
