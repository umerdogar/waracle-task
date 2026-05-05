import { CAT_API_KEY } from "@/config";
import { api } from "./axiosConfig";

export const uploadCatImage = async (image: any, subId: any) => {
  const asset = image.assets[0];

  const formData = new FormData();

  formData.append("file", {
    uri: asset.uri,
    type: asset.mimeType || "image/jpeg",
    name: asset.fileName || "cat.jpg",
  } as any);
  formData.append("sub_id", String(subId));
  console.log("formData", formData);

  const response = await api.post("/images/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  console.log("response of upload", response);

  return response.data;
};

export type CatApiImage = {
  id: string;
  url: string;
  width?: number;
  height?: number;
};

export async function fetchMyImages(params: {
  subId: string;
  limit?: number;
  page?: number;
}) {
  const { data } = await api.get<CatApiImage[]>("/images", {
    params: {
      sub_id: params.subId,
      limit: params.limit ?? 10,
      page: params.page ?? 0,
      order: "DESC",
    },
  });
  return data;
}

export const addFavourite = async (imageId: string) => {
  const { data } = await api.post("/favourites", {
    image_id: imageId,
  });
  return data;
};

export const removeFavourite = async (favouriteId: number) => {
  const { data } = await api.delete(`/favourites/${favouriteId}`);
  return data;
};

export const getFavourites = async () => {
  const { data } = await api.get("/favourites");
  return data;
};

export const voteCat = async ({
  imageId,
  value,
}: {
  imageId: string;
  value: 1 | 0;
}) => {
  const { data } = await api.post("/votes", {
    image_id: imageId,
    value,
  });
  console.log("data of vote", data);

  return data;
};

export const getVotes = async () => {
  const { data } = await api.get("/votes");
  return data;
};
