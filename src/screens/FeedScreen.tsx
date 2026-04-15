import React from "react";
import { FlatList, Text, View, Image, Pressable } from "react-native";
import PostCard from "../components/PostCard";
import { getPosts } from "../api/posts";
import { StyleSheet } from "react-native";
import AuthorHeader from "../components/AuthorHeader";
import { useInfiniteQuery } from "@tanstack/react-query";

const FeedScreen = () => {
    const {
        data,
        isLoading,
        error,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        refetch,
        isFetching,
    } = useInfiniteQuery({
        queryKey: ["posts"],
        queryFn: ({ pageParam }) => getPosts(pageParam as string | undefined),
        initialPageParam: undefined,
        getNextPageParam: (lastPage: any) => lastPage.nextCursor,
    });

    const posts = data?.pages.flatMap((page) => page.data) ?? [];

    if (!posts.length && !isLoading) {
        return <Text>Нет публикаций</Text>;
    }

    if (isLoading) {
        return <Text>Loading...</Text>;
    }

    if (error instanceof Error) {
        return (
            <View style={styles.container}>
                <View style={styles.headerWrapper}></View>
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
                data={posts}
                renderItem={({ item }) => <PostCard post={item} />}
                keyExtractor={(item) => item.id}
                onRefresh={refetch}
                refreshing={isFetching}
                onEndReached={() => {
                    if (hasNextPage && !isFetchingNextPage) {
                        fetchNextPage();
                    }
                }}
                ListFooterComponent={
                    isFetchingNextPage ? (
                        <Text style={{ textAlign: "center", padding: 16 }}>
                            Загрузка...
                        </Text>
                    ) : null
                }
                ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
        </>
    );
};

export default FeedScreen;

const styles = StyleSheet.create({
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
        backgroundColor: "red",
    },

    list: {
        paddingTop: 8,
        paddingBottom: 8,
    },
    headerWrapper: {
        paddingHorizontal: 16,
        paddingTop: 16,
    },

    content: {
        flex: 1,
        alignItems: "center",
        paddingHorizontal: 24,
    },

    image: {
        width: 120,
        height: 120,
        marginBottom: 24,
    },

    text: {
        fontSize: 16,
        textAlign: "center",
        marginBottom: 24,
        color: "#333",
    },

    button: {
        backgroundColor: "#6C38FF",
        paddingVertical: 14,
        borderRadius: 10,
        width: "100%",
        alignItems: "center",
    },

    buttonText: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "600",
    },
    separator: {
        height: 12,
        backgroundColor: "#F3F3F3",
      },
});
