import { useRef, useEffect } from "react"
import './ApplicationList.css'
import ApplicationItem from "../ApplicationItem/ApplicationItem"
import useApplicationStore from "../store/applicationStore"
import useMetaStore from "../store/metaStore"
function ApplicatonList({ onLoadMore, hasMore, cursor, }) {
    const { applications,status } = useApplicationStore()
    const { meta } = useMetaStore()
    const bottomRef = useRef()
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && hasMore) {
                onLoadMore(cursor)
            }
        })
        if (bottomRef.current) observer.observe(bottomRef.current)
        return () => observer.disconnect()
    }, [hasMore, cursor])
    return (
        <>
            {applications===null&&status===true&&(<h2>Загрузка</h2>)}
            {applications?.length===0&&(<h2>Элементов нет</h2>)}
            {status===false&&(<h2>Ошибка подключения</h2>)}
            <ul className="application-list">
                {applications?.map((item) => (
                    <ApplicationItem
                        key={item.id}
                        id={item.id}
                        title={item.title}
                        description={item.description}
                        status={item.status}
                        priority={item.priority}
                        created_at={item.created_at}
                        updated_at={item.updated_at}
                    />
                ))}
                <div ref={bottomRef}></div>
            </ul>
        </>
    )
}
export default ApplicatonList