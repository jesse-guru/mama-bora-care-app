import { View, Text, TextInput, Pressable, Alert } from "react-native";
import { useState } from "react";

export default function Profile() {
    const [name, setName] = useState("");
    const [weeks, setWeeks] = useState("");
    const [dueDate, setDueDate] = useState("");

    const saveProfile = () => {
        Alert.alert("Saved", "Your profile has been saved successfully ❤️");
    };

    return (
        <View style={{ flex: 1, padding: 20 }}>
            <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20 }}>
                👩 My Profile
            </Text>

            <Text>Name</Text>
            <TextInput
                placeholder="Enter your name"
                value={name}
                onChangeText={setName}
                style={input}
            />

            <Text>Weeks Pregnant</Text>
            <TextInput
                placeholder="e.g. 20"
                keyboardType="numeric"
                value={weeks}
                onChangeText={setWeeks}
                style={input}
            />

            <Text>Expected Due Date</Text>
            <TextInput
                placeholder="DD / MM / YYYY"
                value={dueDate}
                onChangeText={setDueDate}
                style={input}
            />

            <Pressable style={button} onPress={saveProfile}>
                <Text style={{ color: "white", fontSize: 16 }}>Save Profile</Text>
            </Pressable>
        </View>
    );
}

const input = {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
};

const button = {
    backgroundColor: "#f06292",
    padding: 15,
    borderRadius: 10,
    alignItems: "center" as const,
};
