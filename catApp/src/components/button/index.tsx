/// components/AppButton.tsx

import React from "react";
import {
  TouchableOpacity,
  Text,
  Image,
  ActivityIndicator,
  ImageSourcePropType,
} from "react-native";
import styles from "./styles";

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  image?: ImageSourcePropType;
  buttonWidth?: number | string;
};

export const Button = ({
  title,
  onPress,
  loading,
  disabled,
  image,
  buttonWidth,
}: Props) => {
  return (
    <TouchableOpacity
      //   style={[styles.button, (disabled || loading) && styles.disabled]}
      style={[
        styles.button,
        (disabled || loading) && styles.disabled,
        { width: buttonWidth ? buttonWidth : "100%" },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled || loading}
    >
      {image && (
        <Image
          source={image}
          style={{ width: 20, height: 20, tintColor: "#fff" }}
          resizeMode="contain"
        />
      )}
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};
