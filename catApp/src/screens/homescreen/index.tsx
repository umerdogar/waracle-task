import React from "react";
import { View, Text, FlatList } from "react-native";
import CatCard from "@/src/components/cat-card";
import { useMyCatImages } from "@/src/tanstack/services/cat";
import styles from "./styles";
import { Button, Container, Header } from "@/src/components";
import { Icons } from "@/src/assets/icons";
import { numColumns, metrics } from "@/src/utils";
import { SUB_IDS } from "@/src/constants/subIds";

import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/src/navigation/types";
import { CatImage } from "@/src/types";

type HomeNav = NativeStackNavigationProp<RootStackParamList, "Home">;

type Props = {
  navigation: HomeNav;
};

const SUB_ID = SUB_IDS.WARACLE_CAT;

const HomeScreen = ({ navigation }: Props) => {
  const { data, refetch, isLoading } = useMyCatImages(SUB_ID);

  const renderItem = React.useCallback(
    ({ item }: { item: CatImage }) => (
      <CatCard item={item} numColumns={numColumns} />
    ),
    [],
  );

  if (isLoading) {
    return (
      <Container style={styles.container}>
        <View style={styles.containerInner}>
          <Text style={styles.emptyText}>Loading cats... 🐱</Text>
        </View>
      </Container>
    );
  }

  return (
    <Container style={styles.container}>
      <Header title={"Cat Listing"} />
      <View style={styles.buttonWrapper}>
        <Button
          title="Upload Cat Image"
          onPress={() => navigation.navigate("UploadCatImage")}
          image={Icons.uploadIcon}
          buttonWidth={"60%"}
        />
      </View>
      <FlatList<CatImage>
        data={data ?? []}
        renderItem={renderItem}
        style={{ flex: 1 }}
        keyExtractor={(item) => String(item.id)}
        numColumns={numColumns}
        contentContainerStyle={styles.mainContent}
        columnWrapperStyle={styles.rowColumn}
        ListFooterComponent={<View style={{ height: metrics.height(20) }} />}
        ListEmptyComponent={
          <View style={styles.emptyListing}>
            <Text style={styles.emptyText}>No cat images available</Text>
            <Text style={styles.emptyText}>
              Add a new image to display it here.
            </Text>
          </View>
        }
        removeClippedSubviews
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={5}
        showsVerticalScrollIndicator={false}
        refreshing={isLoading}
        onRefresh={refetch}
      />
    </Container>
  );
};

export default HomeScreen;
