import { useEffect,useState } from "react"
import api from "../utils/axios"
import useMetaStore from "../store/metaStore"
function useMeta(){
    const {meta,setMeta} = useMetaStore()
    useEffect(()=>{
        const fetchMeta = async (e)=>{
            const response = await api.options('applications')
            setMeta(response.data)
        }
        fetchMeta()
    },[])
    return {meta}
}
export default useMeta