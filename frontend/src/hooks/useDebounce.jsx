import { useEffect,useState } from "react"
function useDebounce(value) {
    const [debounced, setDebounced] = useState(value)
    
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebounced(value)
        }, 500)
        return () => clearTimeout(timer)
    }, [value])
    
    return debounced
}
export default useDebounce