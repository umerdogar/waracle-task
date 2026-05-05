import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addFavourite,
  fetchMyImages,
  getFavourites,
  getVotes,
  removeFavourite,
  uploadCatImage,
  voteCat,
} from "../../api/catApi";
import { SelectedImage } from "@/src/types/cat";

export const useUploadCat = (subId: string) => {
  const qc = useQueryClient();

  return useMutation<any, Error, SelectedImage>({
    mutationFn: (image: SelectedImage) => uploadCatImage(image, subId),

    onSuccess: async () => {
      await qc.invalidateQueries({
        queryKey: ["cat-images", subId],
      });
    },

    onError: (error) => {
      console.log("Upload Error:", error);
    },
  });
};

export function useMyCatImages(subId: string) {
  return useQuery({
    queryKey: ["cat-images", subId],
    queryFn: () => fetchMyImages({ subId }),
    enabled: Boolean(subId),
  });
}

export const useFavourites = () => {
  return useQuery({
    queryKey: ["favourites"],
    queryFn: getFavourites,
  });
};

export const useAddFavourite = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: addFavourite,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["favourites"] });
    },
  });
};

export const useRemoveFavourite = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: removeFavourite,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["favourites"] });
    },
  });
};

export const useVote = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: voteCat,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["votes"] });
    },
  });
};

export const useVotes = () => {
  return useQuery({
    queryKey: ["votes"],
    queryFn: getVotes,
  });
};
