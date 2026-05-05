export type CatImage = {
  id: string;
  url: string;
};
export type SelectedImage = {
  assets: {
    uri: string;
    fileName?: string;
    mimeType?: string;
  }[];
};
