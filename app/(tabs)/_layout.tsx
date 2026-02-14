import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons"

export default function Layout() {
    return (
        <Tabs>
            <Tabs.Screen
                name="index"
                options={{
                    title: "หน้าแรก",
                    tabBarIcon: () => (
                        <Ionicons name="home" size={20} color="black" />
                    )
                }}
            />

            <Tabs.Screen
                name="add"
                options={{
                    title: "เพิ่มข้อมูล",
                    tabBarIcon: () => (
                        <Ionicons name="add-circle" size={20} color="black" />
                    )
                }}
            />

            <Tabs.Screen
                name="del"
                options={{
                    title: "ลบข้อมูล",
                    tabBarIcon: () => (
                        <Ionicons name="trash" size={20} color="black" />
                    )
                }}
            />
        </Tabs>
    )
}