/// CameraPicker.tsx

import React, { forwardRef, useMemo } from "react";
import { Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";

import { openCamera, openGallery } from "@/src/utils";
import { Icons } from "@/src/assets/icons";
import styles from "./styles";

const CameraPicker = forwardRef(({ setSelectedImage }: any, ref: any) => {
  const snapPoints = useMemo(() => ["38%"], []);

  const handleOpenCamera = () => {
    openCamera((result) => {
      setSelectedImage(result);
      ref.current?.dismiss();
    });
  };

  const handleOpenGallery = () => {
    openGallery((result) => {
      setSelectedImage(result);
      ref.current?.dismiss();
    });
  };

  return (
    <BottomSheetModal
      ref={ref}
      index={0}
      snapPoints={snapPoints}
      handleIndicatorStyle={{
        backgroundColor: "#000000",
        width: "20%",
      }}
      backgroundStyle={{
        backgroundColor: "#5C5E64",
      }}
      //   style={styles.contentContainer}
    >
      <BottomSheetView style={styles.contentContainer}>
        <TouchableOpacity onPress={handleOpenCamera} style={styles.rowWrapper}>
          <Image source={Icons.cameraIcon} style={styles.cameraIcon} />
          <Text style={styles.cameraText}>Open Camera</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleOpenGallery} style={styles.rowWrapper}>
          <Image source={Icons.galleryIcon} style={styles.galleryIcon} />

          <Text style={styles.cameraText}>Open Gallery</Text>
        </TouchableOpacity>
      </BottomSheetView>
    </BottomSheetModal>
  );
});

CameraPicker.displayName = "CameraPicker";

export default CameraPicker;
