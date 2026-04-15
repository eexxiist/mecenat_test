import React from "react";
import { StyleSheet, View, Image, Text } from "react-native";

const AuthorHeader = ({author}) => {
    return (
        <View style={styles.header}>
            <Image
                source={{uri: author.avatarUrl}}
                style={styles.avatar}
            />
            <Text style={styles.author}>{author.displayName}</Text>
        </View>
    );
};

export default AuthorHeader;

const styles = StyleSheet.create({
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
});
