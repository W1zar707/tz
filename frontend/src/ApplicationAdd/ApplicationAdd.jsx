import { useState } from 'react'
import './ApplicationAdd.css'
import api from '../utils/axios'
import useApplicationStore from '../store/applicationStore'
import useMetaStore from '../store/metaStore'
function ApplicationAdd({reload}) {
    const [applicationForm, setApplicationForm] = useState({
        title: null,
        description: null,
        priority: null
    })
    const [titleError,setTitleError] = useState()
    const [descriptionError,setDescriptionError] = useState()
    const [priorityError,setPriorityError] = useState()
    const {addApplication} = useApplicationStore()
    const {meta} = useMetaStore()
    const handleChange = (e) => {
        setApplicationForm({ ...applicationForm, [e.target.name]: e.target.value })
    }
    const handleAdd = async (e) => {
        try {
            const response = await api.post('applications', applicationForm)
            reload()
        }
        catch (error) {
            console.error('ошибочка')
            console.error(error)
            for(const field of error.response.data.detail){
                if(field.loc[1]==='title'){
                    setTitleError(field.msg)
                }
                if(field.loc[1]==='description'){
                    setDescriptionError(field.msg)
                }
                if(field.loc[1]==='priority'){
                    setPriorityError(field.msg)
                }
            }
        }
    }
    return (
        <div className="application-add">
            <label htmlFor="title"></label>
            <input type="text" name="title" id="" onChange={handleChange}/>
            <p>{titleError?titleError:''}</p>
            <label htmlFor="description"></label>
            <input type="text" name="description" id="" onChange={handleChange}/>
            <p>{descriptionError?descriptionError:''}</p>
            <select name="priority" id="status" onChange={handleChange}>
                <option value="">Выберите статус заявки</option>
                {meta.priority.map((option) => (
                    <option key={option.value} value={option.value}>{option.name}</option>
                ))}
            </select>
            <p>{priorityError?priorityError:''}</p>
            <button onClick={handleAdd}>Создать заявку</button>
        </div>
    )
}
export default ApplicationAdd