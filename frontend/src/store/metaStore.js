import { create } from 'zustand'

const useMetaStore = create((set,get)=>({
    meta:{
        status: [],
        priority: [],
        sort: [],
        order: []
    },
    setMeta: (meta) => set({meta})
}))
export default useMetaStore