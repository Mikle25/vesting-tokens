import { defineStyleConfig } from "@chakra-ui/react";

export const Modal = defineStyleConfig({
  baseStyle: {},
  sizes: {},
  variants: {
    wieb: {
      dialog: {
        bg: "blue.900"
      },
      overlay: {
        bg: "blackAlpha.800"
      }
    }
  },
  defaultProps: {}
});
