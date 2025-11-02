import type { Brainrot } from "../interfaces/brainrot.interface"
import type { Stats } from "../interfaces/stats.interface"

const BRAINROT_API_URL = "https://tralalero-api.vercel.app/api"

interface ApiResponse<T> {
    success: boolean
    data: T
    total?: number
    message: string
}

export const getBrainrotById = async (id:number):Promise<Brainrot | undefined> =>{
    const url = `${BRAINROT_API_URL}/personajes/${id}`
    try{
        const response = await fetch(url)
        
        if (response.status === 404) {
            console.error(`Error 404: El recurso no fue encontrado en la API.`)
        }else if(!response.ok){
            console.error(`Hubo un error al obtener al brainrot ${id}.`)
        }
        const apiResponse: ApiResponse<Brainrot> = await response.json()
        return apiResponse.data
    }catch(e: unknown){
        console.error("Ocurrió un error consultando a la API:", e)
        return undefined
    }
}

export const getAllBrainrots = async (): Promise<Brainrot[] | undefined> => {
    const url = `${BRAINROT_API_URL}/personajes`
    try {
        const response = await fetch(url)
        console.log("Se buscaron los brainrots")
        
        if (response.status === 404) {
            console.error(`Error 404: El recurso no fue encontrado en la API.`)
        }else if(!response.ok){
            console.error(`Hubo un error al obtener los brainrots`)
        }
        const apiResponse: ApiResponse<Brainrot[]> = await response.json()
        return apiResponse.data
    } catch (e: unknown) {
        console.error("Ocurrió un error consultando a la API:", e)
        return undefined
    }
}


export const getStats = async ():Promise<Stats | undefined> =>{
    const url = `${BRAINROT_API_URL}/stats`
    try{
        const response = await fetch(url)
        if (!response.ok) {
            console.error(`Hubo un error al obtener los stats.`)
            
        }
        const apiResponse: ApiResponse<Stats> = await response.json()
        return apiResponse.data
    }catch(e: unknown){
        console.error("Ocurrió un error consultando a la API:", e)
        return undefined
    }
}