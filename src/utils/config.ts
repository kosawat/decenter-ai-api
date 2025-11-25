import dotenv from "dotenv";

dotenv.config();

export const GITHUB_MODEL_API_CONFIG = {
  GITHUB_MODEL_API_KEY: process.env.GITHUB_MODEL_API_KEY!,
  GITHUB_MODELS_API_URL: process.env.GITHUB_MODELS_API_URL!,
};
