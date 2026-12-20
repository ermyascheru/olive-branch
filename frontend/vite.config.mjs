import {setup} from "../backend/inquiries.mjs";
export default {
  plugins: [
    {
      name: "inquiries",
      configureServer: setup,
      configurePreviewServer: setup,
    },
  ],
};
