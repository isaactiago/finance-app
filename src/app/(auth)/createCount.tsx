import { Button } from "@/components/login/button";
import { Footer } from "@/components/login/footer";
import { Header } from "@/components/login/header/header";
import { Input } from "@/components/login/inpu";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, Text, View } from "react-native";

export default function CreateCount() {
    const [name, setName] = useState<string>('')
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')

    const handleCreateCount = () => {
        if (!email.trim() || !password.trim || !name.trim()) {
            Alert.alert('Erro', 'Preencha todos os campos')

            return
        }

        Alert.alert('Sucesso', 'Conta criada com sucesso', [
            {
                text: 'OK',
                onPress: () => router.replace('/signin')
            }
        ])
    }

    return (
        <KeyboardAvoidingView
            className="flex-1"
            behavior={Platform.select({ ios: "padding", android: "height" })}
        >
            <View className="flex-1 bg-black">
                <View className="items-center justify-center pt-32 pb-32">
                    <Header />
                </View>

                <View
                    className="
                        flex-1 bg-grayScale-700 items-center
                        pr-8 pl-8 pt-10 pb-20 border border-grayScale-600
                        rounded-t-3xl
                    ">
                    <Text className="text-white text-2xl font-bold pb-9">Crie sua conta</Text>

                    <View className="gap-3 w-full pb-10">
                        <Input placeholder="Nome" autoCapitalize="none" value={name} onChangeText={setName} />
                        <Input placeholder="Email" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
                        <Input placeholder="Senha" secureTextEntry value={password} onChangeText={setPassword} />
                    </View>

                    <View
                        className="w-full pb-16"
                    >
                        <Button
                            label="Cadastrar"
                            bgColor="bg-green-greenBase"
                            textColor="text-grayScale-800"
                            onPress={handleCreateCount}
                        />
                    </View>

                    <View className="pt w-full border border-grayScale-600" />

                    <View className="w-full">
                        <Footer
                            label="Já tem uma conta?"
                            buttonLabel="Entrar na conta"
                            href="/signin"
                        />
                    </View>
                </View>
            </View>
        </KeyboardAvoidingView>
    )
}
