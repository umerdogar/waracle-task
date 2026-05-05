import * as ImagePicker from "expo-image-picker";
import { ImagePickerSuccessResult } from "expo-image-picker";
import { Alert, Linking } from "react-native";

export const openCamera = async (
  onImageSelected: (uri: ImagePicker.ImagePickerSuccessResult) => void,
) => {
  const { status, canAskAgain } =
    await ImagePicker.requestCameraPermissionsAsync();

  if (status !== "granted") {
    if (!canAskAgain) {
      // Permanently denied → guide to settings
      Alert.alert(
        "Permission Required",
        "Camera access has been permanently denied. Please enable it in settings to take a photo.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Open Settings", onPress: () => Linking.openSettings() },
        ],
      );
    } else {
      // Just denied or still deniable — no alert for better UX
      console.log("Camera permission denied temporarily");
    }
    return;
  }

  const result = await ImagePicker.launchCameraAsync({
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 1,
  });

  if (!result.canceled && result.assets?.length > 0) {
    onImageSelected(result);
  }
};

// Function to open gallery

export const openGallery = async (
  onImageSelected: (uri: ImagePicker.ImagePickerSuccessResult) => void,
  setFlag?: (flag: boolean) => void,
) => {
  const { status, canAskAgain } =
    await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (status !== "granted") {
    if (!canAskAgain) {
      Alert.alert(
        "Permission Required",
        "You need to enable gallery access from settings to select a photo.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Open Settings", onPress: () => Linking.openSettings() },
        ],
      );
    } else {
      // Silently fail or log — don't call permission request again
      console.log("Gallery permission denied temporarily");
    }
    return;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 1,
  });

  if (!result.canceled && result.assets.length > 0) {
    setFlag?.(true);
    onImageSelected(result);
  }
};
