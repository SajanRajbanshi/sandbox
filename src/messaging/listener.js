export const setupMessageListener = (onCodeUpdate) => {
    const handler = (event) => {
        // In production, we should check origin here
        const message = event.data;
        if (message.type === 'UPDATE_CODE') {
            console.log('Sandbox: Received UPDATE_CODE', message.payload.code.substring(0, 100) + '...');
            onCodeUpdate(message.payload.code);
        }
        if (message.type === 'ping') {
            event.source?.postMessage({ type: 'pong' }, { targetOrigin: event.origin });
        }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
};
