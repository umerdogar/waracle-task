import { StyleSheet } from "react-native";
import { colors } from "@/src/theme";
import { metrics } from "@/src/utils";

const styles = StyleSheet.create({
  container: {
    height: metrics.height(56),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: metrics.width(16),
    backgroundColor: colors.background,
  },
  title: {
    fontSize: metrics.scaleFont(18),
    fontWeight: "600",
    color: "#ffffff",
  },
  side: {
    width: metrics.width(40),
    alignItems: "center",
  },
  backText: {
    fontSize: metrics.scaleFont(18),
  },
  backArrow: {
    height: metrics.height(14),
    width: metrics.width(12),
    resizeMode: "cover",
    tintColor: "#ffffff",
  },
});

export default styles;
