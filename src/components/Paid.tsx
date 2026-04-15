import React from "react";
import { View, Text, Pressable, StyleSheet, Image } from "react-native";

const Paid = () => {
    return (
        <View style={styles.overlay}>
            <Image source={require("../images/paidIcon.png")}></Image>
            <Text style={styles.overlayText}>
                Контент скрыт пользователем. Доступ откроется после доната
            </Text>

            <Pressable style={styles.button}>
                <Text style={styles.buttonText}>Отправить донат</Text>
            </Pressable>
        </View>
    );
};

export default Paid;

const styles = StyleSheet.create({
    overlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.2)",
        paddingVertical: 10,
        paddingHorizontal: 20,
    },
    overlayText: {
        color: "#fff",
        marginBottom: 12,
        textAlign: "center",
    },
    button: {
        backgroundColor: "rgba(97, 21, 205, 1)",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    buttonText: {
        color: "#fff",
        
    },
});
