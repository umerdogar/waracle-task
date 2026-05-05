import React, { useRef, useState } from "react";
import { Alert, Image, Text, TouchableOpacity, View } from "react-native";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import LottieView from "lottie-react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/src/navigation/types";

import CameraPicker from "@/src/components/camera-picker";
import { useUploadCat } from "@/src/tanstack/services/cat";
import { Container, Header, Button } from "@/src/components";
import styles from "./styles";
import { Icons } from "@/src/assets/icons";
import { SelectedImage } from "@/src/types/cat";
import { SUB_IDS } from "@/src/constants/subIds";
import { Toast } from "toastify-react-native";

type NavigationProps = NativeStackNavigationProp<
  RootStackParamList,
  "UploadCatImage"
>;

type Props = {
  navigation: NavigationProps;
};

const UploadCatImageScreen = ({ navigation }: Props) => {
  const bottomSheetRef = useRef<BottomSheetModal>(null);

  const [selectedImage, setSelectedImage] = useState<SelectedImage | null>(
    null,
  );
  const { mutate, isPending } = useUploadCat(SUB_IDS.WARACLE_CAT);

  const openBottomSheet = () => {
    bottomSheetRef.current?.present();
  };

  const handleUpload = () => {
    if (!selectedImage) {
      Alert.alert("Error", "Please select an image first");
      return;
    }

    mutate(selectedImage, {
      onSuccess: () => {
        navigation.goBack();
      },
      onError: (error) => {
        console.log(error);
        Toast.show({
          type: "error",
          text1: "Unable to upload",
          text2: "Make sure it is a proper cat photo.",
          position: "top",
          visibilityTime: 3000,
          autoHide: true,
          theme: "dark",
        });
      },
    });
  };

  return (
    <Container style={styles.container}>
      <Header
        title={"Cat Image Upload"}
        onBackPress={() => navigation.goBack()}
      />
      <TouchableOpacity style={styles.imageContainer} onPress={openBottomSheet}>
        {selectedImage ? (
          <Image
            source={{ uri: selectedImage.assets[0].uri }}
            style={styles.uploadImageSelected}
          />
        ) : (
          <>
            <Image source={Icons.uploadImage} style={styles.uploadImageIcon} />
            <Text style={styles.clickText}>Tap here to choose a cat image</Text>
          </>
        )}
        {selectedImage && (
          <TouchableOpacity
            style={styles.crossButton}
            onPress={() => setSelectedImage(null)}
          >
            <Image source={Icons.crossIcon} style={styles.crossImageIcon} />
          </TouchableOpacity>
        )}
      </TouchableOpacity>

      <View style={styles.buttonWrapper}>
        <Button
          title={isPending ? "Uploading..." : "Upload Cat"}
          onPress={handleUpload}
          buttonWidth={"80%"}
          disabled={!selectedImage}
        />
      </View>

      <CameraPicker ref={bottomSheetRef} setSelectedImage={setSelectedImage} />
      {isPending && (
        <View style={styles.loaderContainer}>
          <LottieView
            source={require("../../assets/lottie/lottieLoader.json")}
            autoPlay
            loop={true}
            style={styles.loader}
          />
        </View>
      )}
    </Container>
  );
};

export default UploadCatImageScreen;
