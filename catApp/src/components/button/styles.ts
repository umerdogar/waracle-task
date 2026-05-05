import { StyleSheet } from "react-native";

import { colors } from "@/src/theme";
import { metrics } from "@/src/utils/metrics";

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    paddingVertical: metrics.width(14),
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginHorizontal: 16,
  },
  disabled: {
    opacity: 0.8,
    backgroundColor: colors.disabled,
  },
});

export default styles;
