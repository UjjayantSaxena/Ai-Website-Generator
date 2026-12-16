import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { demoGetWebsiteBySlug, isDemoBackend } from '../lib/demoStore'

const LiveSite = () => {
    const [html, setHtml] = useState("")
    const [error, setError] = useState("")
    const {id} = useParams()
    useEffect(()=>{
          const handleGetWebsite = async()=>{
            try {
                setError("")
                const data = isDemoBackend()
                  ? demoGetWebsiteBySlug(id)
                  : (await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/website/getbyslug/${id}`,{withCredentials:true})).data
                setHtml(data.latestCode)          
            } catch (error) {
                console.log(error)
                setError(error.response?.data?.message || error.message || "Failed to load website")
            }
          }
          handleGetWebsite()
    },[id])

    if (error) {
  return (
    <div className="h-screen flex items-center justify-center bg-black text-white">
      {error}
    </div>
  )
}
  return (
  <iframe 
  title='Live site' 
  srcDoc={html} 
  className='w-screen h-screen border-none'
  sandbox='allow-scripts allow-same-origin allow-forms'/>
  )
}

export default LiveSite
