import { VStack, Button } from "@chakra-ui/react";

function Sidebar({ onSort }) {
  return (
    <VStack spacing={4} p={4} bg="gray.50" borderRadius="md">
      <Button onClick={() => onSort("title")} colorScheme="teal">Sort by Name</Button>
      <Button onClick={() => onSort("price")} colorScheme="teal">Sort by Price</Button>
    </VStack>
  );
}

export default Sidebar;
