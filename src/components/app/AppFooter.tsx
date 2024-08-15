import { Flex, Image, Link, Text } from "@chakra-ui/react";
import EmailIcon from "../../assets/media/email-icon.svg";
import InstagramIcon from "../../assets/media/instagram-icon.svg";
import TwitterIcon from "../../assets/media/twitter-icon.svg";
import TelegramIcon from "../../assets/media/telegram-icon.svg";

const mediaLinks = [
  { name: "mail", icon: EmailIcon, link: "lecksis.customers@gmail.com" },
  { name: "instagram", icon: InstagramIcon, link: "https://bit.ly/3r8bcAR" },
  { name: "twitter", icon: TwitterIcon, link: "https://bit.ly/3CTmko1" },
  { name: "telegram", icon: TelegramIcon, link: "https://t.me/lecksis" }
];

const AppFooter = () => {
  return (
    <Flex
      w="100%"
      py="29px"
      borderTop="1px solid"
      borderColor="main.darkBlue"
      flexDir={{ base: "column", md: "row" }}
      gap="20px"
      alignItems="center"
      justifyContent={{ base: "center", lg: "space-between" }}
    >
      <Text
        fontSize="14px"
        fontWeight="500"
        color="main.blue"
        order={{ base: 1, lg: 0 }}
      >
        © 2024 Lecksis, Inc. All rights reserved.
      </Text>

      <Flex alignItems="center" gap="20px" order={{ base: 0, lg: 1 }}>
        {mediaLinks.map((media) => (
          <Link key={media.name} href={media.link} target="_blank">
            <Image src={media.icon} />
          </Link>
        ))}
      </Flex>
    </Flex>
  );
};

export default AppFooter;
