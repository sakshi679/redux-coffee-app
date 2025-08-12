import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Container, Flex } from "@chakra-ui/react";
import { fetchCoffee } from "./redux/coffeeActions";
import Sidebar from "./components/Sidebar";
import CoffeeList from "./components/CoffeeList";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCoffee());
  }, [dispatch]);

  const handleSort = (sort) => {
    dispatch(fetchCoffee(sort));
  };

  return (
    <Container maxW="container.xl" py={6}>
      <Flex gap={6} direction={["column", "row"]}>
        <Sidebar onSort={handleSort} />
        <CoffeeList />
      </Flex>
    </Container>
  );
}

export default App;
