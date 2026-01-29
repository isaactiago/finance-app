import { get, remove, save } from "@/storage/userStorage";
import { User } from "@/types/User";
import { create } from "zustand";

type UserState = {
    active: boolean
    user: User | null
}

type UserActions = {
    setActive: (active: boolean) => void
    setUser: (user: User) => void
    loadUser: () => void
    logout: () => void
}

export const useUserStore = create<UserState & UserActions>((set) => ({
    active: false,
    user: null,
    setActive: (active) => set({ active }),
    setUser: async (user: User) => {
        set({ user })
        await save(user)
    },
    loadUser: async () => {
        const user = await get()
        set({ user })
    },
    logout: async () => {
        await remove()
        set({ user: null })
    }
}))
