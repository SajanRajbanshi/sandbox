import React, { useState, useEffect } from 'react';

import { compileCode } from './compile';
import { executeCode } from './execute';
import ErrorBoundary from './ErrorBoundary';
import { MuiProvider } from '../providers/MuiProvider';
import { ChakraProvider } from '../providers/ChakraProvider';

interface RenderEngineProps {
  code: string;
}

const RenderEngine: React.FC<RenderEngineProps> = ({ code }) => {
  const [Component, setComponent] = useState<React.ComponentType | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!code) return;
    
    try {
      const compiled = compileCode(code);
      if (compiled) {
        const ExecutedComponent = executeCode(compiled);
        setComponent(() => ExecutedComponent);
        setError(null);
      }
    } catch (err: any) {
      setError(err.message);
    }
  }, [code]);

  if (error) {
    return (
      <div style={{ padding: '20px', color: 'red', border: '1px solid red' }}>
        <h3>Render Error</h3>
        <pre>{error}</pre>
      </div>
    );
  }

  // Determine which provider to use
  const needsMui = code.includes('@mui/material');
  const needsChakra = code.includes('@chakra-ui/react');

  const content = Component ? <Component /> : null;

  let wrappedContent = content;
  if (needsChakra) {
    wrappedContent = <ChakraProvider>{wrappedContent}</ChakraProvider>;
  }
  if (needsMui) {
    wrappedContent = <MuiProvider>{wrappedContent}</MuiProvider>;
  }

  return (
    <ErrorBoundary>
      {wrappedContent}
    </ErrorBoundary>
  );
};

export default RenderEngine;
