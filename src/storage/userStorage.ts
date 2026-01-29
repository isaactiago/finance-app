import { User } from "@/types/User";
import { storage } from "@/utils/customAsyncStorage";

const USER_STORAGE_KEY = '@finance:user'

export async function save(user: User) {
    await storage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
}

export async function get(): Promise<User | null> {
    const response = await storage.getItem(USER_STORAGE_KEY)

    if (!response) return null

    return JSON.parse(response)
}

export async function remove() {
    await storage.removeItem(USER_STORAGE_KEY)
}

