import { Footer } from "@/components/app/footer";
import { Header } from "@/components/app/header";
import { Text, View } from "react-native";

export default function Resumo() {
    return (
        <View className="flex-1 bg-black">
            <View className="pb-10">
                <Header
                    title="Resumo"
                    subtitle="Acompanhe as informações principais sobre suas atividades"
                />
            </View>

            <View className="flex-1 px-6">
                <Text className="text-white text-sm font-bold mb-4">Minhas contas</Text>
                <View className="items-center justify-between gap-4">
                    <View className="gap-2 w-full border border-grayScale-600 p-4 rounded-lg">
                        <Text className="text-white text-2xl font-bold">R$ 360,00</Text>
                        <Text className="text-grayScale-500 text-sm font-bold">Receita</Text>
                    </View>

                    <View className="gap-2 w-full border border-grayScale-600 p-4 rounded-lg">
                        <Text className="text-white text-2xl font-bold">R$ 360,00</Text>
                        <Text className="text-grayScale-500 text-sm font-bold">Despesas</Text>
                    </View>
                </View>
            </View>

            <View className="flex-1 px-6">
                <Text className="text-white text-sm font-bold mb-4">Informações gerais</Text>
                <View className="flex-row items-center justify-around w-full">
                    <View className="border border-grayScale-600 p-4 rounded-lg">
                        <Text className="text-white text-2xl font-bold">05</Text>
                        <Text className="text-grayScale-500 text-sm font-bold">Atividades</Text>
                    </View>

                    <View className="border border-grayScale-600 p-4 rounded-lg">
                        <Text className="text-white text-2xl font-bold">05</Text>
                        <Text className="text-grayScale-500 text-sm font-bold">Despesas</Text>
                    </View>

                    <View className="border border-grayScale-600 p-4 rounded-lg">
                        <Text className="text-white text-2xl font-bold">05</Text>
                        <Text className="text-grayScale-500 text-sm font-bold">Usuários</Text>
                    </View>
                </View>
            </View>

            <Footer />
        </View>
    )
}
