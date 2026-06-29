import { useNavigate } from 'react-router-dom'
import './header.css'
function Header() {
    const navigate = useNavigate()
    return (
        <header>
            <button onClick={()=>navigate('/login')}>Логин</button>
        </header>
    )
}
export default Header