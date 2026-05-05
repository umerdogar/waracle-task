import React from "react";
import { View, Text, FlatList } from "react-native";
import CatCard from "@/src/components/cat-card";
import { useMyCatImages } from "@/src/tanstack/services/cat";
import styles from "./styles";
import { Button, Container, Header } from "@/src/components";
import { Icons } from "@/src/assets/icons";
import { numColumns } from "@/src/utils";

const SUB_ID = "waracle_cat_id";

const HomeScreen = ({ navigation }: any) => {
  const { data, isLoading } = useMyCatImages(SUB_ID);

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

      <FlatList
        data={data}
        renderItem={({ item }) => (
          <CatCard item={item} numColumns={numColumns} />
        )}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        contentContainerStyle={styles.mainContent}
        columnWrapperStyle={{
          justifyContent: "center",
          gap: 12,
          //   marginBottom: 12,
          alignItems: "center",
        }}
        ListEmptyComponent={
          <View style={styles.emptyListing}>
            <Text style={styles.emptyText}>Cat Listing Not found.</Text>
            <Text style={styles.emptyText}>
              Upload new cat image to see listing.
            </Text>
          </View>
        }
      />
    </Container>
  );
};

export default HomeScreen;
