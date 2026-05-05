import axios from "axios";
import { CAT_API_BASE, CAT_API_KEY } from "../../config";

export const api = axios.create({
  baseURL: CAT_API_BASE,
  headers: {
    "Content-Type": "application/json",
    "x-api-key": CAT_API_KEY,
  },
});
