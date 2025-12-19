import React from 'react';
import { TonConnectUIProvider } from '@tonconnect/ui-react';

// You should replace this with your actual manifest URL hosted on your HTTPS server
const MANIFEST_URL = 'https://ton-connect.github.io/demo-dapp-with-react-ui/tonconnect-manifest.json';

export const TonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <TonConnectUIProvider manifestUrl={MANIFEST_URL}>
            {children}
        </TonConnectUIProvider>
    );
};
