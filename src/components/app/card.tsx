import { Text, View } from "react-native"

type CardType = {
    label: string
    value: number
}

export const Card = ({ label, value }: CardType) => {
    return (
        <View className="rounded-lg p-4">
            <View className="flex-row justify-between items-center bg-grayScale-700 p-4 rounded-lg border border-grayScale-600">
                <Text className="text-white">{label}</Text>
                <Text className="text-white">{value}</Text>
            </View>
        </View>
    )
}
