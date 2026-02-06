import { Card } from "@/components/app/card";
import { Footer } from "@/components/app/footer";
import { Header } from "@/components/app/header";
import { Button } from "@/components/login/button";
import { Input } from "@/components/login/inpu";
import { useState } from "react";
import { FlatList, Modal, Text, View, Pressable } from "react-native";

export default function Atividade() {
    const [modalVisible, setModalVisible] = useState(false);

    return (
        <View className="flex-1 bg-black">
            <View className="pb-10">
                <Header
                    title="Atividades"
                    subtitle="Organize suas despesas divididas"
                />
            </View>

            <View className="flex-1 px-6">
                <FlatList
                    data={[{ id: "1", title: "Atividade 1", value: 100 }]}
                    renderItem={(item) => (
                        <Card label={item.item.title} value={item.item.value} />
                    )}
                />
            </View>

            <View className="absolute bottom-36 right-6">
                <Button
                    label="+ Criar"
                    onPress={() => setModalVisible(true)}
                    bgColor="bg-green-500"
                    textColor="text-black"
                />
            </View>

            <Modal
                visible={modalVisible}
                animationType="fade"
                transparent={true}
            >
                <View className="flex-1 justify-center items-center bg-black/70 px-6">
                    <View className="w-full bg-grayScale-800 border border-grayScale-600 rounded-2xl p-6">
                        <View className="flex-row justify-between items-center mb-6">
                            <Text className="text-white text-xl font-bold">Nova atividade</Text>
                            <Pressable onPress={() => setModalVisible(false)}>
                                <Text className="text-gray-400 text-2xl">✕</Text>
                            </Pressable>
                        </View>

                        <View className="gap-4">
                            <Input
                                placeholder="Título"
                                placeholderTextColor="#7C7C8A"
                            />

                            <Input
                                placeholder="Data"
                                placeholderTextColor="#7C7C8A"
                            />

                            <View className="mt-2">
                                <Button
                                    label="Salvar"
                                    onPress={() => setModalVisible(false)}
                                    bgColor="bg-green-500"
                                    textColor="text-white"
                                />
                            </View>
                        </View>
                    </View>
                </View>
            </Modal>

            <Footer />
        </View>
    );
}
