import React from "react";
import { StyleSheet, View, Text, Image, Pressable } from "react-native";
import { Post } from "../api/posts";
import AuthorHeader from "./AuthorHeader";
import Footer from "./Footer";
import Paid from "./Paid";
import { useState } from "react";

type Props = {
    post: Post;
};

const PostCard = ({ post }: Props) => {
    const [expanded, setExpanded] = useState(false);
    const isPaid = post.tier === "paid";

    return (
        <View style={styles.card}>
            <AuthorHeader author={post.author} />

            <View style={styles.imageWrapper}>
                <Image
                    source={{ uri: post.coverUrl }}
                    style={styles.cover}
                    blurRadius={isPaid ? 10 : 0}
                    resizeMode="cover"
                />

                {isPaid && <Paid />}
            </View>

            {isPaid ? (
                <View style={styles.placeholder}>
                    <View style={styles.lineShort} />
                    <View style={styles.line} />
                </View>
            ) : (
                <View style={styles.content}>
                    <Text
                        style={styles.text}
                        numberOfLines={expanded ? undefined : 2}
                    >
                        {post.preview}
                    </Text>
                    {!expanded && (
                        <Pressable onPress={() => setExpanded(true)}>
                            <Text style={styles.more}>Показать больше</Text>
                        </Pressable>
                    )}
                    <Footer post={post} />
                </View>
            )}
        </View>
    );
};

export default PostCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        marginHorizontal: 12,
        marginTop: 12,
        marginBottom: 12,
        borderRadius: 12,
    },
    headerWrapper: {
        paddingHorizontal: 16,
        paddingTop: 16,
    },

    cover: {
        width: "100%",
        height: 200,
    },

    content: {
        backgroundColor: "#fff",
    },

    text: {
        fontSize: 14,
        lineHeight: 20,
        paddingTop: 20,
    },
    paidContainer: {
        padding: 12,
        backgroundColor: "#F3F3F3",
        borderRadius: 8,
    },

    meta: {
        marginRight: 12,
        fontSize: 13,
        color: "#666",
        backgroundColor: "rgba(239, 242, 247, 1)",
        padding: 12,
        borderRadius: 14,
    },
    imageWrapper: {
        position: "relative",
        overflow: "hidden",
    },

    button: {
        backgroundColor: "#6C38FF",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },

    placeholder: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        backgroundColor: "#fff",
    },

    line: {
        height: 28,
        backgroundColor: "#E0E0E0",
        borderRadius: 12,
        marginBottom: 8,
    },

    lineShort: {
        height: 20,
        backgroundColor: "#E0E0E0",
        borderRadius: 10,
        width: "60%",
        marginBottom: 8,
    },
    more: {
        color: "#6C38FF",
        marginTop: 4,
        fontSize: 14,
    },
});
