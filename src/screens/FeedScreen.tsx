import React from "react";
import { Button, FlatList, Text, View, Image, Pressable } from "react-native";
import PostCard from "../components/PostCard";
import { useQuery } from "@tanstack/react-query";
import { Post, getPosts } from "../api/posts";
import { StyleSheet } from "react-native";

const FeedScreen = () => {
    const { data, isLoading, error, refetch, isFetching } = useQuery<Post[]>({
        queryKey: ["posts"],
        queryFn: getPosts,
    });

    if (isLoading) {
        return <Text>Loading...</Text>;
    }

    if (error) {
        return (
            <View style={styles.container}>
                <View style={styles.content}>
                    <Image
                        source={require("../images/error.png")}
                        style={styles.image}
                    />

                    <Text style={styles.text}>
                        Не удалось загрузить публикации
                    </Text>

                    <Pressable style={styles.button} onPress={() => refetch()}>
                        <Text style={styles.buttonText}>Повторить</Text>
                    </Pressable>
                </View>
            </View>
        );
    }
    return (
        <>
            <FlatList
                data={data || []}
                renderItem={({ item }) => <PostCard post={item} />}
                keyExtractor={(item) => item.id}
                onRefresh={refetch}
                refreshing={isFetching}
            />
        </>
    );
};

export default FeedScreen;

const styles = StyleSheet.create({
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    errorText: {
        marginBottom: 12,
        fontSize: 16,
    },

    errorImage: {
        width: 120,
        height: 120,
        marginBottom: 16,
    },

    container: {
        flex: 1,
        backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
    },

    content: {
        alignItems: "center",
    },

    image: {
        width: 120,
        height: 120,
        marginBottom: 16,
    },

    text: {
        fontSize: 16,
        textAlign: "center",
        marginBottom: 16,
        color: "#333",
    },

    button: {
        backgroundColor: "#6C38FF",
        paddingVertical: 12,
        paddingHorizontal: 56,
        borderRadius: 8,
    },

    buttonText: {
        color: "#fff",
        fontSize: 14,
        fontWeight: "600",
    },
});
