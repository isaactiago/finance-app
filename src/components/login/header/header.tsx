import { Image, Text, View } from "react-native"

export const Header = () => {
    return (
        <View>
            <Image source={require("@/assets/Logo.png")} />
        </View>
    )
}
