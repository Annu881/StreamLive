import { useState, useEffect, useCallback } from 'react';
import { overlayAPI } from '../services/api';
import { toast } from 'react-hot-toast';

export const useOverlays = () => {
    const [overlays, setOverlays] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchOverlays = useCallback(async () => {
        try {
            setLoading(true);
            const response = await overlayAPI.getAll();
            setOverlays(response.data.overlays);
            setError(null);
        } catch (err) {
            setError(err.message);
            toast.error('Failed to fetch overlays');
        } finally {
            setLoading(false);
        }
    }, []);

    const createOverlay = async (data) => {
        try {
            const response = await overlayAPI.create(data);
            setOverlays(prev => [...prev, response.data.overlay]);
            toast.success('Overlay created');
            return response.data;
        } catch (err) {
            toast.error('Failed to create overlay');
            throw err;
        }
    };

    const updateOverlay = async (id, data) => {
        try {
            // Optimistic update
            setOverlays(prev => prev.map(o => o._id === id ? { ...o, ...data } : o));

            // Debounce logic should be in component or here?
            // For simplicity, we call API directly. Debouncing can be added if needed.
            // But DraggableOverlay calls this on drag stop, so it's already "debounced" by user action.
            await overlayAPI.update(id, data);
        } catch (err) {
            toast.error('Failed to update overlay');
            fetchOverlays(); // Revert
        }
    };

    const deleteOverlay = async (id) => {
        try {
            setOverlays(prev => prev.filter(o => o._id !== id));
            await overlayAPI.delete(id);
            toast.success('Overlay deleted');
        } catch (err) {
            toast.error('Failed to delete overlay');
            fetchOverlays(); // Revert
        }
    };

    useEffect(() => {
        fetchOverlays();
    }, [fetchOverlays]);

    return {
        overlays,
        loading,
        error,
        createOverlay,
        updateOverlay,
        deleteOverlay,
        refreshOverlays: fetchOverlays
    };
};
