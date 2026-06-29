import { useEffect, useState } from "react"
import api from "../utils/axios"
import useApplicationStore from "../store/applicationStore"
function useApplications() {
    const { applications, setApplications,appendApplications,setStatus } = useApplicationStore()
    const [query, setQuery] = useState({
        status: null,
        priority: null,
        sort: null,
        order: null,
        search: null
    })
    const [cursor, setCursor] = useState(null)
    const [hasMore, setHasMore] = useState(true)
    const handleQuery = (e) => {
        setQuery({ ...query, [e.target.name]: e.target.value })
    }

    const fetchApplications = async (currentCursor = null) => {
        try {
            const params = new URLSearchParams()
            if (query.status) params.append('status', query.status)
            if (query.priority) params.append('priority', query.priority)
            if (query.sort&&query.order){
                params.append('sort', query.sort)
                params.append('order', query.order)
            } 
            if (query.search) params.append('search', query.search)
            if (currentCursor) params.append('cursor', currentCursor)

            const response = await api.get(`applications?${params.toString()}`)
            if (currentCursor) {
                appendApplications(response.data.result)
            } else {
                setApplications(response.data.result)
            }
            setHasMore(response.data.next_cursor ? true : false)
            setCursor(response.data.next_cursor)
        }
        catch (error) {
            setStatus(false)
            console.error(error)
        }
    }

    useEffect(() => {
        setCursor(null)
        setApplications(null)
        fetchApplications()
    }, [query])


    return { applications, handleQuery, fetchApplications, hasMore, cursor }
}
export default useApplications