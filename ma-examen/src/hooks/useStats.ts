import { useState, useEffect } from 'react';
import { getStats } from '../services/brainrot-service';
import type { Stats } from '../interfaces/stats.interface';

export const useStats = () => {
    const [stats, setStats] = useState<Stats | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [error, setError] = useState<unknown | null>(null)

    useEffect(() => {
        const fetchStats = async () => {
            setIsLoading(true)
            setError(null)
            try {
                const data = await getStats();
                if (data) {
                    console.log("Brainrots encontrados")
                    setStats(data)
                } else {
                    console.log("Brainrots no encontrados")
                    setStats(null)
                }
            } catch (err: unknown) {
                setError(err)
                console.error("Error en useAllBrainrots:", err)
            } finally {
                setIsLoading(false);
            }
        };

        fetchStats()
    }, []);

    return { stats, isLoading, error }
};