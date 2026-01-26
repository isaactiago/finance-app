import { Pressable, Text, TouchableOpacity, TouchableOpacityProps } from "react-native"

type ButtonProps = TouchableOpacityProps & {
    label: string,
    bgColor: string,
    textColor: string,
}

export const Button = ({ label, bgColor, textColor, ...props }: ButtonProps) => {
    return (
        <TouchableOpacity
            className={`${bgColor} rounded-3xl p-4`}
            {...props}
            activeOpacity={0.7}
        >
            <Text className={`${textColor} text-center font-bold`}>{label}</Text>
        </TouchableOpacity>
    )
}
