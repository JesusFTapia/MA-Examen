import { useState, useEffect } from 'react';
import type { Brainrot } from "../interfaces/brainrot.interface";
import { getAllBrainrots } from '../services/brainrot-service';

export const useAllBrainrots = () => {
    const [brainrots, setBrainrots] = useState<Brainrot[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [error, setError] = useState<unknown | null>(null)

    useEffect(() => {
        const fetchAllBrainrots = async () => {
            setIsLoading(true)
            setError(null)
            try {
                const data = await getAllBrainrots()
                if (data) {
                    console.log("Brainrots encontrados")
                    setBrainrots(data)
                } else {
                    console.log("Brainrots no encontrados")
                    setBrainrots([]);
                }
            } catch (err: unknown) {
                setError(err)
                console.error("Error en useAllBrainrots:", err)
            } finally {
                setIsLoading(false)
            }
        };

        fetchAllBrainrots()
    }, []);

    return { brainrots, isLoading, error }
};