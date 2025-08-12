import { useSelector } from "react-redux";
import { SimpleGrid, Box, Image, Text, Spinner } from "@chakra-ui/react";

function CoffeeList() {
  const { loading, data } = useSelector((state) => state.coffee);

  if (loading) return <Spinner size="xl" />;

  return (
    <SimpleGrid columns={[1, 2, 3]} spacing={6} mt={4}>
      {data.map((coffee) => (
        <Box key={coffee.id} p={4} borderWidth="1px" borderRadius="lg" bg="white" boxShadow="md">
          <Image src={coffee.image} alt={coffee.title} mx="auto" borderRadius="md" />
          <Text fontWeight="bold" mt={2}>{coffee.title}</Text>
          <Text>Price: ₹{coffee.price}</Text>
        </Box>
      ))}
    </SimpleGrid>
  );
}

export default CoffeeList;
