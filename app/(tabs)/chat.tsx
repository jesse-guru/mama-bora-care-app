import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    ActivityIndicator,
} from "react-native";
import { useState } from "react";
import axios from "axios";

type Message = {
    id: string;
    text: string;
    sender: "user" | "ai";
};

export default function Chat() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            text: "Hello 🌸 I’m your pregnancy assistant. How can I help you today?",
            sender: "ai",
        },
    ]);
    const [loading, setLoading] = useState(false);

    const sendMessage = async () => {
        if (!message.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            text: message,
            sender: "user",
        };

        setMessages((prev) => [...prev, userMessage]);
        setMessage("");
        setLoading(true);

        try {
            // Call OpenAI API
            const response = await axios.post(
                "https://api.openai.com/v1/chat/completions",
                {
                    model: "gpt-3.5-turbo",
                    messages: [
                        { role: "system", content: "You are a helpful pregnancy assistant." },
                        ...messages.map((m) => ({
                            role: m.sender === "user" ? "user" : "assistant",
                            content: m.text,
                        })),
                        { role: "user", content: message },
                    ],
                    temperature: 0.7,
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer YOUR_OPENAI_API_KEY`, // Replace with your key
                    },
                }
            );

            const aiText = response.data.choices[0].message.content;

            const aiMessage: Message = {
                id: Date.now().toString() + "_ai",
                text: aiText,
                sender: "ai",
            };

            setMessages((prev) => [...prev, aiMessage]);
        } catch (error) {
            const aiMessage: Message = {
                id: Date.now().toString() + "_ai_error",
                text: "⚠️ Sorry, I could not get a response. Please try again.",
                sender: "ai",
            };
            setMessages((prev) => [...prev, aiMessage]);
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }: { item: Message }) => {
        const isUser = item.sender === "user";
        return (
            <View
                style={[
                    styles.bubble,
                    isUser ? styles.userBubble : styles.aiBubble,
                ]}
            >
                <Text style={styles.bubbleText}>{item.text}</Text>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={messages}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={{ paddingVertical: 10 }}
            />

            {loading && (
                <Text style={{ textAlign: "center", marginBottom: 5 }}>
                    AI is typing...
                </Text>
            )}

            <View style={styles.inputRow}>
                <TextInput
                    placeholder="Type a message…"
                    value={message}
                    onChangeText={setMessage}
                    style={styles.input}
                />
                <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
                    <Text style={{ color: "#fff", fontWeight: "bold" }}>Send</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

// Same WhatsApp-style styles as before
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#ECE5DD" },
    bubble: { maxWidth: "75%", padding: 12, borderRadius: 12, marginVertical: 4, marginHorizontal: 10 },
    userBubble: { backgroundColor: "#DCF8C6", alignSelf: "flex-end" },
    aiBubble: { backgroundColor: "#FFFFFF", alignSelf: "flex-start" },
    bubbleText: { fontSize: 15, color: "#000" },
    inputRow: { flexDirection: "row", padding: 10, backgroundColor: "#FFF", alignItems: "center" },
    input: { flex: 1, borderWidth: 1, borderColor: "#CCC", borderRadius: 25, paddingHorizontal: 15, paddingVertical: 8, marginRight: 8 },
    sendButton: { backgroundColor: "#25D366", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 25 },
});
