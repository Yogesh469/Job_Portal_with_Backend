import axios from "axios"
import { useEffect, useState } from "react"

const userfetch = (url) => {
    const [data, setdata] = useState([])

    const fetchdata = async () => {
        try {
            const res = await axios.get(url)
            const users = Array.isArray(res.data?.user) ? res.data.user : []
            setdata(users)


        } catch (error) {
            console.log(error)

        }

    }

    useEffect(()=>{
        fetchdata()
    },[url])


    return {data ,setdata}





}

export default userfetch

