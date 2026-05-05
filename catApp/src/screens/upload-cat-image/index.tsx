/// UploadCatImageScreen.tsx

import React, { useRef, useState } from "react";
import { Alert, Image, Text, TouchableOpacity, View } from "react-native";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import LottieView from "lottie-react-native";

import CameraPicker from "@/src/components/camera-picker";
import { useUploadCat } from "@/src/tanstack/services/cat";
import { Container, Header, Button } from "@/src/components";
import styles from "./styles";
import { Icons } from "@/src/assets/icons";
import { Toast } from "toastify-react-native";

const UploadCatImageScreen = ({ navigation }: any) => {
  const bottomSheetRef = useRef<BottomSheetModal>(null);

  const [selectedImage, setSelectedImage] = useState<any>(null);

  const { mutate, isPending } = useUploadCat("waracle_cat_id");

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
        Alert.alert("Success", "Cat uploaded successfully");
        navigation.goBack();
      },
      onError: (error) => {
        console.log(error);
        Toast.show({
          type: "error",
          text1: "Unable to upload",
          text2: "Make sure it is a proper cat photo.",
          position: "top",
          visibilityTime: 2000,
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
            <Text style={styles.clickText}>+ Click here to select image</Text>
          </>
        )}
        {selectedImage && (
          <TouchableOpacity
            style={styles.crossButton}
            onPress={() => setSelectedImage("")}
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
