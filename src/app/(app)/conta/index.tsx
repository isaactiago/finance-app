import { Footer } from "@/components/app/footer"
import { Header } from "@/components/app/header"
import { useUserStore } from "@/store/useUserStore"
import { useEffect } from "react"
import { Text, View } from "react-native"

export default function Conta() {
    const {user, loadUser} = useUserStore()

    useEffect(() => {
        loadUser()
    }, [])

    return (
        <View className="flex-1 bg-black">
            <View className="pb-10">
                <Header
                    title="Minha conta"
                    subtitle="Acompanhe as informações principais sobre sua conta"
                />
            </View>

            <View className="flex-1 px-6">
                <View className="items-center justify-between gap-4">
                    <View className="gap-2 w-full border border-grayScale-600 p-4 rounded-lg">
                        <Text className="text-white text-2xl font-bold">{user?.name}</Text>
                        <Text className="text-grayScale-500 text-sm font-bold">{user?.email}</Text>
                    </View>
                </View>
            </View>

            <Footer />
        </View>
    )
}
