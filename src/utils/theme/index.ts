import { extendTheme } from "@chakra-ui/react";
import { global } from "./styles/global";
import { Modal } from "./styles/modal";
import { colors } from "./styles/colors";
import { menuTheme } from "./styles/menu";

const config = {
  initialColorMode: "dark",
  useSystemColorMode: false
};

const theme = extendTheme({
  config,
  styles: { global: { ...global } },
  components: { Modal, Menu: menuTheme },
  colors: {
    ...colors
  }
});

export default theme;
