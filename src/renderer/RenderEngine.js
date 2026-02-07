import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { compileCode } from './compile';
import { executeCode } from './execute';
import ErrorBoundary from './ErrorBoundary';
import { MuiProvider } from '../providers/MuiProvider';
import { ChakraProvider } from '../providers/ChakraProvider';
const RenderEngine = ({ code }) => {
    const [Component, setComponent] = useState(null);
    const [error, setError] = useState(null);
    useEffect(() => {
        if (!code)
            return;
        try {
            const compiled = compileCode(code);
            if (compiled) {
                const ExecutedComponent = executeCode(compiled);
                setComponent(() => ExecutedComponent);
                setError(null);
            }
        }
        catch (err) {
            setError(err.message);
        }
    }, [code]);
    if (error) {
        return (_jsxs("div", { style: { padding: '20px', color: 'red', border: '1px solid red' }, children: [_jsx("h3", { children: "Render Error" }), _jsx("pre", { children: error })] }));
    }
    // Determine which provider to use
    const needsMui = code.includes('@mui/material');
    const needsChakra = code.includes('@chakra-ui/react');
    const content = Component ? _jsx(Component, {}) : null;
    let wrappedContent = content;
    if (needsChakra) {
        wrappedContent = _jsx(ChakraProvider, { children: wrappedContent });
    }
    if (needsMui) {
        wrappedContent = _jsx(MuiProvider, { children: wrappedContent });
    }
    return (_jsx(ErrorBoundary, { children: wrappedContent }));
};
export default RenderEngine;
