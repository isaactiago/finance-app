import { api } from "@/api/api";
import { Header } from "@/components/header/header";
import { Button } from "@/components/login/button";
import { Footer } from "@/components/login/footer";
import { Input } from "@/components/login/inpu";
import { useUserStore } from "@/store/useUserStore";
import { User } from "@/types/User";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, Text, View } from "react-native";

export default function Signin() {
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')

    const { setUser, user, loadUser } = useUserStore()

    const handleSignin = async () => {
        if (!email.trim() || !password.trim()) {
            Alert.alert('Erro', 'Preencha todos os campos')

            return
        }

        const user = await getUser()

        if (!user) {
            Alert.alert('Erro', 'Usuário não encontrado')

            return
        }

        setUser(user)

        //email que vem do json é : Sincere@april.biz
        if (user.email !== email) {
            Alert.alert('Erro', 'Email ou senha inválido')

            return
        }

        router.replace('/atividades/atividade')
    }

    const getUser = async (): Promise<User | null> => {
        try {
            const response = await api.get<User[]>('/users')

            return response.data[0]
        } catch (error) {
            return null
        }
    }

    useEffect(() => {
        loadUser()

        if (user === null) {
            getUser()
        }
    }, [])

    if (user) {
        router.navigate('/atividades/atividade')
    }

    return (
        <KeyboardAvoidingView
            behavior={Platform.select({ ios: "padding", android: "height" })}
            className="flex-1"
        >
            <View className="flex-1 bg-black">
                <View className="items-center justify-center pt-32 pb-32">
                    <Header />
                </View>

                <View
                    className="
                            flex-1 bg-grayScale-700 items-center
                            pr-8 pl-8 pt-10 pb-10 border border-grayScale-600
                            rounded-t-3xl
                        ">
                    <Text className="text-white text-2xl font-bold pb-9">Entre no app</Text>

                    <View className="gap-3 w-full pb-10">
                        <Input
                            placeholder="Email"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={email}
                            onChangeText={setEmail}
                        />
                        <Input
                            placeholder="Senha"
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                        />
                    </View>

                    <View
                        className="w-full pb-16"
                    >
                        <Button
                            label="Entrar"
                            bgColor="bg-green-greenBase"
                            textColor="text-grayScale-800"
                            onPress={handleSignin}
                        />
                    </View>

                    <View className="pt w-full border border-grayScale-600" />

                    <Footer
                        label="Ainda não tem uma conta?"
                        buttonLabel="Criar conta"
                        href="/createCount"
                    />
                </View>
            </View>
        </KeyboardAvoidingView>
    )
}
