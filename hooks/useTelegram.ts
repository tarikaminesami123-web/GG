import { useRef, useEffect } from 'react';

export function useTelegram() {
    const webApp = typeof window !== 'undefined' ? window.Telegram?.WebApp : null;

    useEffect(() => {
        if (webApp) {
            webApp.ready();
            webApp.expand();
        }
    }, [webApp]);

    const onClose = () => {
        webApp?.close();
    };

    const haptic = (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => {
        webApp?.HapticFeedback.impactOccurred(style);
    };

    return {
        webApp,
        user: webApp?.initDataUnsafe?.user,
        onClose,
        haptic,
        themeParams: webApp?.themeParams,
        platform: webApp?.platform
    };
}
