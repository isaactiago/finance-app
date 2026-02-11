import { Link } from "expo-router"
import { Image, Pressable, Text, View } from "react-native"

export const Footer = () => {
    return (
        <View className={
            `
                bg-grayScale-700 p-6
                flex-row
                justify-around
                w-full
                items-center
            `
        }
        >
            <Link href='/atividades/atividade' asChild>
                <Pressable>
                    <View className="items-center">
                        <Image source={require("@/assets/icons/Icon.png")}/>
                        <Text className="text-grayScale-500 pt-2">Atividades</Text>
                    </View>
                </Pressable>
            </Link>

            <Link href={'/resumo'} asChild>
                <Pressable>
                    <View className="items-center">
                        <Image source={require("@/assets/icons/Vector.png")}/>
                        <Text className="text-grayScale-500 pt-2">Resumo</Text>
                    </View>
                </Pressable>
            </Link>

            <Link href={'/conta'} asChild>
                <Pressable>
                    <View className="items-center">
                        <Image source={require("@/assets/icons/user.png")}/>
                        <Text className="text-grayScale-500 pt-2">Usuario</Text>
                    </View>
                </Pressable>
            </Link>
        </View>
    )
}
