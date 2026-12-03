import axios from "axios"
import { useEffect, useState } from "react"



const fetchapplication = (url) => {
    const [data, setdata] = useState([])

    const appdata = async () => {
        try {
            const res = await axios.get(url)
            const apps = Array.isArray(res.data?.applications) ? res.data.applications : []
            setdata(apps)

        } catch (error) {
            console.log(`Error :${error}`)

        }

    }

    useEffect(() => {
        appdata()

    }, [url])

    return {data ,setdata} 
}

export default fetchapplication