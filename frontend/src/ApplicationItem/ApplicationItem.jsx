import { useEffect, useState } from 'react'
import './ApplicationItem.css'
import api from '../utils/axios'
import useApplicationStore from '../store/applicationStore'
import useMetaStore from '../store/metaStore'
import useUserStore from '../store/userStore'
function ApplicationItem({ id, title, description, status, priority, created_at, updated_at }) {
    const [isEdit, setIsEdit] = useState(false)
    const {updateApplication,deleteApplication}= useApplicationStore()
    const {meta,setMeta} = useMetaStore()
    const {user} = useUserStore()
    const [errors,setErrors] = useState()
    const handleEdit = async (e) => {
        try {
            const response = await api.patch(`application/${id}`,
                { priority: e.target.value }
            )
            updateApplication({id:id,name:name,title:title,description:description,status:status,priority:priority,created_at:created_at,updated_at:updated_at})
        }
        catch(error){
            setErrors(error.response.data.detail)
            console.error(error)
        }
    }
    const handleDelete = async (e) =>{
        try{
            const response = await api.delete(`application/${id}`)
            deleteApplication(e)
        }
        catch(error){
            setErrors(error.response.data.detail)
            console.error(error)
        }
    }
    return (
        <li key={id} className="application-item">
            <div className="meta">
                <p className="title">{title}</p>
                <p className="description">{description}</p>
                <p>{errors?errors:''}</p>
            </div>
            <div className='aside'>
                <p className="status">{status}</p>
                {isEdit ? <select name="priority" id="priority" onBlur={()=>setIsEdit(false)} onChange={handleEdit}>
                    {meta.priority.map((option) => (
                        <option key={option.value} value={option.value}>{option.name}</option>
                    ))}
                </select> :
                    <p className="priority" onClick={() => setIsEdit(true)}>{priority}</p>
                }
                <p className="created_at">{created_at}</p>
                <p className="updated_at">{updated_at}</p>
                <button onClick={()=>{handleDelete(id)}}>Удалить</button>
            </div>
            
        </li>
    )
}
export default ApplicationItem