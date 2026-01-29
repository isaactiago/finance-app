import AsyncStorage from "@react-native-async-storage/async-storage";

export const storage = {
    setItem: async (key: string, value: string) => {
        try {
            await AsyncStorage.setItem(key, value)
        } catch (error) {
            throw error
        }
    },
    getItem: async (key: string) => {
        try {
            const storage = await AsyncStorage.getItem(key)

            return storage
        } catch (error) {
            throw error
        }
    },
    removeItem: async (key: string) => {
        try {
            await AsyncStorage.removeItem(key)
        } catch (error) {
            throw error
        }
    }
}
