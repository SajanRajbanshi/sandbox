import { jsx as _jsx } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import RenderEngine from './renderer/RenderEngine';
import { ProvidersRoot } from './providers/ProvidersRoot';
import { setupMessageListener } from './messaging/listener';
function App() {
    const [code, setCode] = useState('');
    useEffect(() => {
        // Listen for code updates from parent window
        const cleanup = setupMessageListener((newCode) => {
            setCode(newCode);
        });
        return cleanup;
    }, []);
    return (_jsx(ProvidersRoot, { children: _jsx("div", { className: "sandbox-container", style: { width: '100%', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'auto', padding: '20px' }, children: _jsx(RenderEngine, { code: code }) }) }));
}
export default App;
