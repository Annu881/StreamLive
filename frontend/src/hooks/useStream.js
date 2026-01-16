import { useState, useCallback } from 'react';
import { streamAPI } from '../services/api';
import { toast } from 'react-hot-toast';

export const useStream = () => {
    const [isStreaming, setIsStreaming] = useState(false);
    const [hlsUrl, setHlsUrl] = useState('');
    const [loading, setLoading] = useState(false);

    const startStream = async (rtspUrl) => {
        try {
            setLoading(true);
            const response = await streamAPI.start(rtspUrl);
            setHlsUrl(response.data.hlsUrl);
            setIsStreaming(true);
            toast.success('Stream started');
            return response.data;
        } catch (err) {
            toast.error('Failed to start stream');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const stopStream = async () => {
        try {
            setLoading(true);
            await streamAPI.stop();
            setIsStreaming(false);
            setHlsUrl('');
            toast.success('Stream stopped');
        } catch (err) {
            toast.error('Failed to stop stream');
        } finally {
            setLoading(false);
        }
    };

    const [activeUrl, setActiveUrl] = useState('');

    const checkStatus = useCallback(async () => {
        try {
            const response = await streamAPI.status();
            setIsStreaming(response.data.isStreaming);
            if (response.data.isStreaming) {
                setHlsUrl(response.data.hlsUrl);
                setActiveUrl(response.data.rtspUrl || '');
            }
        } catch (err) {
            console.error('Failed to check stream status', err);
        }
    }, []);

    return {
        isStreaming,
        hlsUrl,
        activeUrl,
        loading,
        startStream,
        stopStream,
        checkStatus
    };
};
