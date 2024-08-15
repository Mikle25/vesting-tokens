import { menuAnatomy } from "@chakra-ui/anatomy";
import { createMultiStyleConfigHelpers } from "@chakra-ui/react";

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(menuAnatomy.keys);

export const baseStyle = definePartsStyle({
  list: {
    bg: "main.darkBlue",
    border: "none"
  },
  item: {
    bg: "main.darkBlue"
  }
});

export const menuTheme = defineMultiStyleConfig({ baseStyle });
