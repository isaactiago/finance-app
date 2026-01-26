import { Text, View } from "react-native"
import { Button } from "./button"
import { Link } from "expo-router"
import { Href } from "expo-router/build/types"

type FooterProps = {
    label: string
    buttonLabel: string
    href: Href
}

export const Footer = ({ label, buttonLabel, href }: FooterProps) => {
    return (
        <View className="w-full">
            <Text className="text-white text-center mt-10">{label}</Text>

            <View className="w-full mt-10">
                <Link href={href} asChild>
                    <Button
                        label={buttonLabel}
                        bgColor="bg-grayScale-600"
                        textColor="text-white"
                    />
                </Link>
            </View>
        </View>
    )
}
