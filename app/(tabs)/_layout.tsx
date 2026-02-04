import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Layout() {
    return (
        <Tabs
            screenOptions={({ route }) => ({
                headerStyle: { backgroundColor: "#f48fb1" },
                headerTintColor: "white",
                tabBarActiveTintColor: "#f48fb1",

                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: any;

                    if (route.name === "index") iconName = focused ? "home" : "home-outline";
                    else if (route.name === "chat") iconName = focused ? "chatbubble" : "chatbubble-outline";
                    else if (route.name === "tracker") iconName = focused ? "calendar" : "calendar-outline";
                    else if (route.name === "tips") iconName = focused ? "heart" : "heart-outline";
                    else if (route.name === "profile") iconName = focused ? "person" : "person-outline";

                    return <Ionicons name={iconName} size={size} color={color} />;
                },
            })}
        >
            <Tabs.Screen name="index" options={{ title: "Home" }} />
            <Tabs.Screen name="chat" options={{ title: "AI Chat" }} />
            <Tabs.Screen name="tracker" options={{ title: "Tracker" }} />
            <Tabs.Screen name="tips" options={{ title: "Tips" }} />
            <Tabs.Screen name="profile" options={{ title: "Profile" }} />
        </Tabs>
    );
}
