import { StyleSheet } from "react-native";

import { colors } from "@/src/theme";
import { metrics } from "@/src/utils";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: metrics.height(40),
    paddingHorizontal: metrics.width(10),
    backgroundColor: colors.background,
  },
  containerInner: {
    // flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: metrics.width(12),
  },
  buttonWrapper: {
    alignSelf: "flex-end",
    marginBottom: metrics.height(16),
  },
  emptyListing: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "30%",
  },
  emptyText: {
    color: colors.text,
    fontSize: metrics.scaleFont(13),
    marginTop: metrics.height(10),
  },
  mainContent: {
    justifyContent: "space-between",
  },
  rowColumn: {
    gap: 12,
    alignItems: "center",
  },
});

export default styles;
