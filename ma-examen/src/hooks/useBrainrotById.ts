import { useState, useEffect } from 'react';
import type { Brainrot } from "../interfaces/brainrot.interface";
import { getBrainrotById } from '../services/brainrot-service';

interface Props{
    id: number
}

export const useBrainrotById = ({id}:Props) => {
    const [brainrot, setBrainrot] = useState<Brainrot | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [error, setError] = useState<unknown | null>(null)

    useEffect(() => {
        const fetchBrainrotById = async () => {
            setIsLoading(true)
            setError(null)
            try {
                const data = await getBrainrotById(id);
                if (data) {
                    console.log("Brainrot encontrados")
                    setBrainrot(data)
                } else {
                    console.log("Brainrot no encontrados")
                    setBrainrot(null) 
                }
            } catch (err: unknown) {
                setError(err)
                console.error("Error en useAllBrainrots:", err)
            } finally {
                setIsLoading(false)
            }
        };

        fetchBrainrotById()
    },[id]);

    return { brainrot, isLoading, error }
};