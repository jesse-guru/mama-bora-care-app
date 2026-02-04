import { Drawer } from "expo-router/drawer";

export default function Layout() {
    return (
        <Drawer screenOptions={{ headerShown: false }}>
            <Drawer.Screen name="login" />
            <Drawer.Screen name="index" options={{ title: "Pregnancy Care" }} />
            <Drawer.Screen name="chat" options={{ title: "AI Chat" }} />
            <Drawer.Screen name="tracker" options={{ title: "Pregnancy Tracker" }} />
            <Drawer.Screen name="tips" options={{ title: "Health Tips" }} />
            <Drawer.Screen name="profile" options={{ title: "Profile" }} />
        </Drawer>
    );
}
