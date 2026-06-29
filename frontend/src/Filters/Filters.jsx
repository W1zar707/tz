import { useState, useEffect } from "react"
import useDebounce from "../hooks/useDebounce"
import useMetaStore from "../store/metaStore"
function Filters({handleQuery }) {
    const [search, setSearch] = useState("")
    const debouncedSearch = useDebounce(search)
    const { meta } = useMetaStore()
    useEffect(() => {
        handleQuery({ target: { name: "search", value: debouncedSearch } })
    }, [debouncedSearch])
    return (
        <div className='header'>
            <input type='text' name="search" onChange={(e) => setSearch(e.target.value)}></input>
            <div className='filters'>
                <section>
                    <h3>Фильтры</h3>
                    <select name="status" id="status" onChange={handleQuery}>
                        <option value="">Выберите статус заявки</option>
                        {meta?.status.map((option) => (
                            <option key={option.value} value={option.value}>{option.name}</option>
                        ))}
                    </select>
                    <select name="priority" id="priority" onChange={handleQuery}>
                        <option value="">Выберите статус приоритета</option>
                        {meta?.priority.map((option) => (
                            <option key={option.value} value={option.value}>{option.name}</option>
                        ))}
                    </select>
                </section>
                <section>
                    <h3>Сортировать</h3>
                    <select name="sort" id="sort" onChange={handleQuery}>
                        <option value="">Выберите сортировку</option>
                        {meta?.sort.map((option) => (
                            <option key={option.value} value={option.value}>{option.name}</option>
                        ))}
                    </select>
                    <select name="order" id="order" onChange={handleQuery}>
                        {meta?.order.map((option) => (
                            <option key={option.value} value={option.value}>{option.name}</option>
                        ))}
                    </select>
                </section>
            </div>
        </div>
    )
}
export default Filters