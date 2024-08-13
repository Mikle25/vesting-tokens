import { extendTheme } from "@chakra-ui/react";
import { global } from "./styles/global";
import { Modal } from "./styles/modal";

const config = {
  initialColorMode: "dark",
  useSystemColorMode: false
};

const theme = extendTheme({
  config,
  styles: { global: { ...global } },
  components: { Modal }
});

export default theme;
