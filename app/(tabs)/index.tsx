import {
    View,
    Text,
    Image,
    StyleSheet,
    ScrollView,
} from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
    const [name, setName] = useState("Ann Jane");
    const [weeksLeft, setWeeksLeft] = useState(12);
    const [nextAppointment, setNextAppointment] =
        useState("15 Feb 2026");

    useEffect(() => {
        const loadUser = async () => {
            const user = await AsyncStorage.getItem("user");
            const pregnancy = await AsyncStorage.getItem("pregnancyData");

            if (user) {
                const parsedUser = JSON.parse(user);
                setName(parsedUser.name);
            }

            if (pregnancy) {
                const parsedPregnancy = JSON.parse(pregnancy);
                setWeeksLeft(parsedPregnancy.weeksRemaining);
                setNextAppointment(parsedPregnancy.nextAppointment);
            }
        };

        loadUser();
    }, []);

    return (
        <ScrollView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Image
                    source={require("../../assets/images/icon.png")}
                    style={styles.avatar}
                />
                <View>
                    <Text style={styles.greeting}>Hello,</Text>
                    <Text style={styles.name}>{name}</Text>
                </View>
            </View>

            {/* Cards */}
            <View style={styles.cardRow}>
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Delivery Countdown</Text>
                    <Text style={styles.cardValue}>{weeksLeft} weeks</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Next Appointment</Text>
                    <Text style={styles.cardValue}>{nextAppointment}</Text>
                </View>
            </View>

            {/* Healthy Eating */}
            <View style={styles.tipsSection}>
                <Text style={styles.sectionTitle}>Healthy Eating 🍎</Text>
                <Text style={styles.tipText}>
                    • Eat fruits, vegetables, and whole grains
                </Text>
                <Text style={styles.tipText}>
                    • Drink plenty of clean water
                </Text>
            </View>

            {/* Exercises */}
            <View style={styles.tipsSection}>
                <Text style={styles.sectionTitle}>Safe Exercises 🤸🏽‍♀️</Text>
                <Text style={styles.tipText}>
                    • Light walking for 20–30 minutes
                </Text>
                <Text style={styles.tipText}>
                    • Gentle stretching and breathing
                </Text>
            </View>
        </ScrollView>
    );

}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFF5F8",
        paddingHorizontal: 20,
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 50,
        marginBottom: 30,
    },

    avatar: {
        width: 45,
        height: 45,
        borderRadius: 22,
        marginRight: 12,
    },

    greeting: {
        fontSize: 14,
        color: "#777",
    },

    name: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#E91E63",
    },

    cardRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },

    card: {
        backgroundColor: "#FFFFFF",
        width: "48%",
        padding: 15,
        borderRadius: 12,
        elevation: 3,
    },

    cardTitle: {
        fontSize: 13,
        color: "#777",
        marginBottom: 8,
    },

    cardValue: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#333",
    },

    tipsSection: {
        marginTop: 30,
        backgroundColor: "#FFFFFF",
        padding: 18,
        borderRadius: 12,
        elevation: 2,
        marginBottom: 40,
    },

    sectionTitle: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#E91E63",
        marginBottom: 6,
    },

    tipText: {
        fontSize: 14,
        color: "#555",
        marginTop: 6,
    },
});
