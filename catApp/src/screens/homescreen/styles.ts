import { StyleSheet } from "react-native";

import { colors } from "@/src/theme";
import { metrics } from "@/src/utils";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: metrics.height(40),
    paddingHorizontal: metrics.width(10),
    backgroundColor: colors.background,
    justifyContent: "center",
  },
  list: {
    // padding: 8,
  },
  card: {
    // marginBottom: 10,
  },
  image: {
    width: "100%",
    aspectRatio: 1, // 🔥 prevents stretching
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
    // fontFamily: 'Figtree-Medium',
    fontSize: metrics.scaleFont(13),
    marginTop: metrics.height(10),
  },
  mainContent: {
    justifyContent: "space-between",
    // alignItems: "center",
    // alignSelf: "center",
  },
});

export default styles;
