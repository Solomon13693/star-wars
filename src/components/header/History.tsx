import { useEffect, useState } from 'react'
import { ClockIcon } from '@heroicons/react/24/solid'
import { Link } from 'react-router-dom'

type SWItem = {
    id: string
    name: string
    type: string 
}

const History = ({ setOpen } : { setOpen: (open: boolean) => void; }) => {

    const [historyData, setHistoryData] = useState<SWItem[]>([])

    useEffect(() => {
        const storedHistory = JSON.parse(localStorage.getItem('swSearchHistory') || '[]')
        setHistoryData(storedHistory)
    }, [])

    return (
        <div className="my-4 divide-y divide-gray-200 md:px-3">
            {historyData.length > 0 ? (
                historyData.map((item, index) => (
                    <Link key={index}
                        to={`/${item.id}`} 
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between py-2 hover:bg-gray-100 px-2">
                        <div className="flex items-center gap-x-3">
                            <ClockIcon className="text-gray-700 size-4" />
                            <div className="inline-flex flex-col">
                                <h2 className="font-medium text-sm text-primary">{item.name}</h2>
                                <p className="text-xs text-gray-500">{item.type}</p>
                            </div>
                        </div>
                    </Link>
                ))
            ) : (
                <p className="text-base text-primary pt-5 text-center">No search history available</p>
            )}
        </div>
    )
}

export default History
