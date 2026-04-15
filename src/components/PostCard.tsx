import React from "react";
import { StyleSheet, View, Text, Image } from "react-native";
import { Post } from "../api/posts";

type Props = {
    post: Post;
};

const PostCard = ({ post }: Props) => {
    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Image
                    source={require("../images/avatar.png")}
                    style={styles.avatar}
                />
                <Text style={styles.author}>Автор</Text>
            </View>

            <Image
                source={require("../images/image_1.png")}
                style={styles.cover}
                resizeMode="cover"
            />

            <View style={styles.content}>
                <Text style={styles.text}>текст поста</Text>
            </View>

            <View style={styles.footer}>
                <Text style={styles.meta}>❤️ 12</Text>
                <Text style={styles.meta}>💬 5</Text>
            </View>
        </View>
    );
};

export default PostCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        padding: 12,
        marginHorizontal: 12,
        marginBottom: 12,
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
    },

    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 8,
    },

    author: {
        fontSize: 16,
        fontWeight: "600",
    },

    cover: {
        width: "100%",
        height: 200,
        marginBottom: 8,
    },

    content: {
        marginBottom: 8,
    },

    text: {
        fontSize: 14,
        lineHeight: 20,
    },

    footer: {
        flexDirection: "row",
    },

    meta: {
        marginRight: 12,
        fontSize: 13,
        color: "#666",
    },
});
