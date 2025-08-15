import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "ProPath", // Unique app ID
  name: "ProPath",
  credentials: {
    gemini: {
      apiKey: process.env.GEMINI_API_KEY,
    },
  },
});
