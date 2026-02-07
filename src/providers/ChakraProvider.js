import { jsx as _jsx } from "react/jsx-runtime";
import { ChakraProvider as BaseChakraProvider } from '@chakra-ui/react';
export const ChakraProvider = ({ children }) => {
    return (_jsx(BaseChakraProvider, { children: children }));
};
