/// components/AppHeader.tsx

import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import styles from "./styles";
import { Icons } from "@/src/assets/icons";

type Props = {
  title: string;
  onBackPress?: () => void;
  rightComponent?: React.ReactNode;
};

export const Header = ({ title, onBackPress, rightComponent }: Props) => {
  return (
    <View style={styles.container}>
      {onBackPress ? (
        <TouchableOpacity onPress={onBackPress} style={styles.side}>
          <Image source={Icons.backArrow} style={styles.backArrow} />
        </TouchableOpacity>
      ) : (
        <View style={styles.side} />
      )}

      {/* Title */}
      <Text style={styles.title}>{title}</Text>

      {/* Right */}
      <View style={styles.side}>{rightComponent}</View>
    </View>
  );
};
