import React from "react";
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
} from "react-native";
import AnimatedNumbers from "react-native-animated-numbers";

import {
  useAddFavourite,
  useRemoveFavourite,
  useFavourites,
  useVote,
  useVotes,
} from "@/src/tanstack/services/cat";
import styles from "./styles";
import { Icons } from "@/src/assets/icons";
import { numColumns } from "@/src/utils";

const screenWidth = Dimensions.get("window").width;

const cardWidth = screenWidth / numColumns - 20; // spacing fix

const CatCard = ({ item }: any) => {
  const { data: favourites } = useFavourites();
  const { mutate: addFav } = useAddFavourite();
  const { mutate: removeFav } = useRemoveFavourite();

  // check if current image is favourite
  const favourite = favourites?.find((f: any) => f.image_id === item.id);

  const isFavourite = Boolean(favourite);

  const handleToggleFavourite = () => {
    if (isFavourite) {
      removeFav(favourite.id);
    } else {
      addFav(item.id);
    }
  };

  const { mutate: vote } = useVote();
  const { data: votes } = useVotes();

  const catVotes = votes?.filter((v: any) => v.image_id === item.id);

  const upVotes = catVotes?.filter((v: any) => v.value === 1).length || 0;
  const downVotes = catVotes?.filter((v: any) => v.value === 0).length || 0;

  const score = upVotes - downVotes;
  console.log("score", score);

  const handleVoteUp = () => {
    vote({ imageId: item.id, value: 1 });
  };

  const handleVoteDown = () => {
    vote({ imageId: item.id, value: 0 });
  };

  return (
    // <View style={styles.card}>
    <View style={[styles.card, { width: cardWidth }]}>
      <ImageBackground
        source={{ uri: item.url }}
        style={styles.image}
        resizeMode="cover"
        borderRadius={12}
      >
        <TouchableOpacity
          onPress={handleToggleFavourite}
          hitSlop={{ top: 20, bottom: 20, left: 20, right: 0 }}
        >
          {isFavourite ? (
            <Image source={Icons.heartFilled} style={styles.heartFilled} />
          ) : (
            <Image source={Icons.heartUnFilled} style={styles.heartUnFilled} />
          )}
        </TouchableOpacity>
      </ImageBackground>

      <View style={styles.actions}>
        <TouchableOpacity onPress={handleVoteUp} style={styles.voteRow}>
          <Image source={Icons.backArrow} style={styles.upArrow} />
          <Text style={styles.button}>Upvote</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleVoteDown} style={styles.voteRow}>
          <Image source={Icons.backArrow} style={styles.downArrow} />
          <Text style={styles.button}>Downvote</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.scoreContainer}>
        <Text style={styles.scoreText}>Score:</Text>
        <Text style={styles.scoreText}>{score >= 0 ? score : 0}</Text>
      </View>
    </View>
  );
};

export default CatCard;
