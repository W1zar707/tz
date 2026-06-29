import api from "../utils/axios"
import { useState } from "react"
import useUserStore from "../store/userStore"
import { useNavigate } from "react-router-dom"
function Login(){
    const navigate = useNavigate()
    const [formData,setFormData] = useState({
        login:null,
        password:null
    })
    const {is_staff, setIsStaff} = useUserStore()
    const [loginError, setLoginError] =useState()
    const [passwordError, setPasswordError] =useState()
    const handleSubmit = async (e) => {
        e.preventDefault()
        try{
            const response = await api.post('login',formData)
            setIsStaff(true)
            navigate('/')
        }
        catch(error){
            for(const field of error.response.data.detail){
                if(field.loc[1]==='login'){
                    setLoginError(field.msg)
                }
                if(field.loc[1]==='password'){
                    setPasswordError(field.msg)
                }
            }
            setIsStaff(false)
            console.error(error)
        }
    }
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }
    return(
        <form onSubmit={handleSubmit}>
            <input type="text" name="login" placeholder="Логин" onChange={handleChange}/>
            <p>{loginError?loginError:''}</p>
            <input type="password" name="password" id="" placeholder="Пароль" onChange={handleChange}/>
            <p>{passwordError?passwordError:''}</p>
            <button type="submit">Войти</button>
        </form>
    )
}
export default Login