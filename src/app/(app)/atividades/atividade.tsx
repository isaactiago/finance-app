import { useUserStore } from "@/store/useUserStore";
import { useEffect } from "react";
import { Text, View } from "react-native";

export default function Atividade() {
    const { user, loadUser } = useUserStore()

    useEffect(() => {
        if (!user) {
            loadUser()
        }
    }, [user])

    console.log(user)

    return (
        <View>
            <Text>Olá {user?.name}</Text>
        </View>
    )
}
