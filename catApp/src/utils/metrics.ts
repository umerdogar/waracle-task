import { Dimensions, PixelRatio } from "react-native";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const screenWidth = Dimensions.get("window").width;

const REFERENCE_WIDTH = 390;
const REFERENCE_HEIGHT = 844;
export const BOTTOM_SHEET_HANDLER_HEIGHT = 27;

export const metrics = {
  screenWidth: SCREEN_WIDTH,
  screenHeight: SCREEN_HEIGHT,
  isSmallScreen: SCREEN_WIDTH < 375,

  height(value: number | string): number {
    const givenValue = typeof value === "number" ? value : parseFloat(value);
    return PixelRatio.roundToNearestPixel(
      (SCREEN_HEIGHT * givenValue) / REFERENCE_HEIGHT,
    );
  },
  width(value: number | string): number {
    const givenValue = typeof value === "number" ? value : parseFloat(value);
    return PixelRatio.roundToNearestPixel(
      (SCREEN_WIDTH * givenValue) / REFERENCE_WIDTH,
    );
  },
  scale(value: number | string): number {
    const givenValue = typeof value === "number" ? value : parseFloat(value);
    const scaleFactor = SCREEN_WIDTH / REFERENCE_WIDTH;
    return PixelRatio.roundToNearestPixel(givenValue * scaleFactor);
  },
  aspectRatio(value: number | string): number {
    const givenValue = typeof value === "number" ? value : parseFloat(value);
    return givenValue * (SCREEN_HEIGHT / SCREEN_WIDTH);
  },
  scaleFont(size: number) {
    const scale = SCREEN_WIDTH / REFERENCE_WIDTH;
    return Math.round(size * scale);
  },
  scaleLineHeight(size: number) {
    const scale = SCREEN_WIDTH / REFERENCE_WIDTH;
    return Math.round(size * scale * 1.2);
  },
  widthOfText(number: number) {
    let fullWidth = Dimensions.get("window").width;
    if (number >= 100) return fullWidth;
    else if (number <= 0) return 0;
    else return fullWidth * (number / 100);
  },
};

const getNumColumns = () => {
  if (screenWidth < 360) return 1;
  if (screenWidth < 600) return 2;
  if (screenWidth < 900) return 3;
  return 4; // max 4
};

export const numColumns = getNumColumns();
