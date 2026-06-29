import { create } from 'zustand'

const useUserStore = create((set,get)=>({
    is_staff:false,
    setIsStaff: (is_staff) => set({is_staff}),
}))

export default useUserStore