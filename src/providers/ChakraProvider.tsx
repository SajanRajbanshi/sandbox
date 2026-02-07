import React from 'react';
import { ChakraProvider as BaseChakraProvider } from '@chakra-ui/react';

export const ChakraProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <BaseChakraProvider>
      {children}
    </BaseChakraProvider>
  );
};
