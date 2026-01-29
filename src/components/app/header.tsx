import { useUserStore } from "@/store/useUserStore";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native"

type HeaderProps = {
    title: string;
    subtitle: string;
}

export const Header = ({ title, subtitle }: HeaderProps) => {
    const { logout } = useUserStore()

    const handleLogout = async () => {
        logout()

        router.replace('/signin')
    }

    return (
        <View>
            <Pressable onPress={handleLogout}>
                <Text className="text-white text-right px-6 pt-12 text-2xl font-bold">Sair</Text>
            </Pressable>
            <Text className="text-white pt-24 px-6 text-2xl font-bold">{title}</Text>
            <Text className="text-gray-400 pt-4 px-6 text-base">
                {subtitle}
            </Text>
        </View>
    )
}
