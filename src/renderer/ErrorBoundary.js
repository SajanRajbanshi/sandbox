import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Component } from 'react';
class ErrorBoundary extends Component {
    state = {
        hasError: false,
        error: null
    };
    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }
    componentDidCatch(error, errorInfo) {
        console.error('Uncaught error:', error, errorInfo);
    }
    render() {
        if (this.state.hasError) {
            return (_jsxs("div", { style: { padding: '20px', color: 'red', background: '#fff0f0' }, children: [_jsx("h2", { children: "Something went wrong in the component." }), _jsx("pre", { style: { whiteSpace: 'pre-wrap', fontSize: '12px' }, children: this.state.error?.stack })] }));
        }
        return this.props.children;
    }
}
export default ErrorBoundary;
