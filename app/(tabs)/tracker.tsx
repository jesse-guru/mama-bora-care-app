import {
    View,
    Text,
    ScrollView,
    TextInput,
    TouchableOpacity,
} from "react-native";
import { useEffect, useState } from "react";
import Slider from "@react-native-community/slider";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Tracker() {
    const [week, setWeek] = useState(12);
    const [weight, setWeight] = useState("");
    const [weights, setWeights] = useState<number[]>([]);
    const [dueDate, setDueDate] = useState("");
    const [reminder, setReminder] = useState("");
    const [reminders, setReminders] = useState<string[]>([]);
    const [symptoms, setSymptoms] = useState<any>({
        nausea: false,
        fatigue: false,
        backPain: false,
        headache: false,
    });

    useEffect(() => {
        load();
    }, []);

    async function load() {
        const w = await AsyncStorage.getItem("week");
        const ws = await AsyncStorage.getItem("weights");
        const rs = await AsyncStorage.getItem("reminders");

        if (w) setWeek(Number(w));
        if (ws) setWeights(JSON.parse(ws));
        if (rs) setReminders(JSON.parse(rs));
    }

    async function saveWeek(v: number) {
        setWeek(v);
        await AsyncStorage.setItem("week", String(v));
    }

    function addWeight() {
        if (!weight) return;
        const list = [...weights, Number(weight)];
        setWeights(list);
        AsyncStorage.setItem("weights", JSON.stringify(list));
        setWeight("");
    }

    function addReminder() {
        if (!reminder) return;
        const list = [...reminders, reminder];
        setReminders(list);
        AsyncStorage.setItem("reminders", JSON.stringify(list));
        setReminder("");
    }

    const trimester =
        week <= 13 ? "First" : week <= 27 ? "Second" : "Third";

    return (
        <ScrollView style={{ flex: 1, backgroundColor: "#fde7ef" }}>
            <View style={{ padding: 20 }}>
                <Text style={title}>📅 Pregnancy Tracker</Text>

                {/* WEEK */}
                <Card>
                    <Text style={label}>Week {week} ({trimester} trimester)</Text>
                    <Slider minimumValue={1} maximumValue={40} step={1} value={week} onValueChange={saveWeek} />
                </Card>

                {/* DUE DATE */}
                <Card>
                    <Text style={label}>Expected Due Date</Text>
                    <TextInput placeholder="YYYY-MM-DD" value={dueDate} onChangeText={setDueDate} style={input} />
                </Card>

                {/* WEIGHT */}
                <Card>
                    <Text style={label}>Weight Tracking</Text>
                    <TextInput placeholder="Enter weight" value={weight} onChangeText={setWeight} keyboardType="numeric" style={input} />
                    <TouchableOpacity style={button} onPress={addWeight}>
                        <Text style={{ color: "white" }}>Add Weight</Text>
                    </TouchableOpacity>

                    <View style={{ flexDirection: "row", marginTop: 10 }}>
                        {weights.map((w, i) => (
                            <View key={i} style={{ height: w, width: 15, backgroundColor: "#f48fb1", marginRight: 6 }} />
                        ))}
                    </View>
                </Card>

                {/* SYMPTOMS */}
                <Card>
                    <Text style={label}>Symptoms</Text>
                    {Object.keys(symptoms).map((s) => (
                        <TouchableOpacity
                            key={s}
                            onPress={() => setSymptoms({ ...symptoms, [s]: !symptoms[s] })}
                        >
                            <Text>
                                {symptoms[s] ? "✅" : "⬜"} {s}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </Card>

                {/* REMINDERS */}
                <Card>
                    <Text style={label}>Doctor Reminders</Text>
                    <TextInput placeholder="Add reminder" value={reminder} onChangeText={setReminder} style={input} />
                    <TouchableOpacity style={button} onPress={addReminder}>
                        <Text style={{ color: "white" }}>Add</Text>
                    </TouchableOpacity>

                    {reminders.map((r, i) => (
                        <Text key={i}>• {r}</Text>
                    ))}
                </Card>
            </View>
        </ScrollView>
    );
}

function Card({ children }: any) {
    return (
        <View style={{ backgroundColor: "white", padding: 15, borderRadius: 15, marginBottom: 15 }}>
            {children}
        </View>
    );
}

const title = { fontSize: 26, fontWeight: "bold" as const, marginBottom: 15 };
const label = { fontSize: 18, fontWeight: "bold" as const };
const input = { backgroundColor: "#eee", padding: 10, borderRadius: 8, marginVertical: 8 };
const button = { backgroundColor: "#f48fb1", padding: 10, borderRadius: 8, alignItems: "center" as const };
