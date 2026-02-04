import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { router } from "expo-router";

export default function Login() {
    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                padding: 25,
                backgroundColor: "#fce4ec",
            }}
        >
            <Text style={{ fontSize: 32, fontWeight: "bold", marginBottom: 10 }}>
                Mama Bora care system
            </Text>

            <Text style={{ marginBottom: 30 }}>Login to continue</Text>

            <TextInput
                placeholder="Email"
                style={input}
                keyboardType="email-address"
            />

            <TextInput
                placeholder="Password"
                style={input}
                secureTextEntry
            />

            <TouchableOpacity
                style={button}
                onPress={() => router.replace("/")}
            >
                <Text style={{ color: "white", fontSize: 18 }}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/register")}>
                <Text style={{ marginTop: 20, textAlign: "center" }}>
                    No account yet? Register
                </Text>
            </TouchableOpacity>

        </View>
    );
}

const input = {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
};

const button = {
    backgroundColor: "#f48fb1",
    padding: 15,
    borderRadius: 10,
    alignItems: "center" as const,
};
