import { colors } from "@/styles/color"
import { TextInput, TextInputProps } from "react-native"

export const Input = ({ ...props }: TextInputProps) => {
    return (
        <TextInput
            {...props}
            placeholderTextColor={colors.grayScale[500]}
            className="
                bg-grayScale-800 border border-grayScale-600
                rounded-lg px-5 text-white
            "
        />
    )
}
