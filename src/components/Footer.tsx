import React from "react";
import { StyleSheet, View, Image, Text } from "react-native";
import { Post } from "../api/posts";

type Props = {
    post: Post;
};

const Footer = ({ post }: Props) => {
    return (
        <View style={styles.footer}>
            <View style={styles.metaItem}>
                <Image
                    source={require("../images/heart.png")}
                    style={styles.icon}
                />
                <Text style={styles.metaText}>{post.likesCount}</Text>
            </View>

            <View style={styles.metaItem}>
                <Image
                    source={require("../images/comment.png")}
                    style={styles.icon}
                />
                <Text style={styles.metaText}>{post.commentsCount}</Text>
            </View>
        </View>
    );
};

export default Footer;

const styles = StyleSheet.create({
    footer: {
        flexDirection: "row",
        marginTop: 8,
    },

    metaItem: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F3F3F3",
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 16,
        marginRight: 8,
      },

    icon: {
        width: 18,
        height: 16,
        marginRight: 6,
    },

    metaText: {
        fontSize: 13,
        color: "#666",
    },
});
