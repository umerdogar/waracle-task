import React from "react";
import { StatusBar, View } from "react-native";

import { ContainerProps } from "@/src/types";
import styles from "./styles";

export const Container: React.FC<ContainerProps> = ({
  children,
  style,
  ...rest
}) => {
  return (
    <View {...rest} style={[styles.flex, style]}>
      <StatusBar
        translucent
        backgroundColor="#000000"
        barStyle="light-content"
      />
      <View style={styles.innerContainer}>{children}</View>
    </View>
  );
};
