import { create } from 'zustand'

const useApplicationStore = create((set, get) => ({
    applications: null,
    status:true,
    setApplications: (applications) => set({ applications }),
    setStatus:(status)=>set({status}),
    updateApplication: (updated) => set(state => ({
        applications: state.applications.map(app =>
            app.id === updated.id ? updated : app
        )
    })),
    addApplication: (application) => set(state => ({
        applications: [...state.applications, application]
    })),
    appendApplications: (newItems) => set(state => ({
        applications: [...state.applications, ...newItems]
    })),
    deleteApplication: (id) => set(state => ({
        applications: state.applications.filter(app => app.id !== id)
    }))
}))
export default useApplicationStore