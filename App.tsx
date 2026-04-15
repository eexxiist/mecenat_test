import { StyleSheet } from "react-native";
import FeedScreen from "./src/screens/FeedScreen";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function App() {
  const queryClient = new QueryClient()
    return (
        <QueryClientProvider client={queryClient}>
          <FeedScreen/>
        </QueryClientProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
    },
});
