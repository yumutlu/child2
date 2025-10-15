import { Container, Title, Text, Button, Group } from "@mantine/core";
import { MantineProvider } from "@mantine/core";
import { useState } from "react";
import "@mantine/core/styles.css";
export default function App() {
  const [count, setCount] = useState(0);

  return (
    <MantineProvider withGlobalStyles withNormalizeCSS>
      <Container>
        <Title order={2}>Child 2 Uygulaması</Title>
        <Text>Bu Child 2 tarafından sağlanan remote sayfasıdır.</Text>
        <Group mt="md">
          <Button onClick={() => setCount(count + 1)}>Count is {count}</Button>
        </Group>
      </Container>
    </MantineProvider>
  );
}
