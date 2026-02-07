import React from 'react';
import * as Mui from '@mui/material';
import * as MuiStyles from '@mui/material/styles';
import * as Chakra from '@chakra-ui/react';
import * as Antd from 'antd';
import * as Shadcn from '@/components/ui';
import * as LucideIcons from 'lucide-react';
import * as EmotionReact from '@emotion/react';
import * as EmotionStyled from '@emotion/styled';
export const executeCode = (compiledCode) => {
    // Create a factory for the component
    const exports = {};
    const require = (moduleName) => {
        console.log(`Sandbox: requiring module "${moduleName}"`);
        if (moduleName === 'react')
            return React;
        // Handle MUI and its sub-paths
        if (moduleName === '@mui/material' || moduleName.startsWith('@mui/material/')) {
            if (moduleName === '@mui/material') {
                return Mui;
            }
            if (moduleName === '@mui/material/styles') {
                return MuiStyles;
            }
            const parts = moduleName.split('/');
            const componentName = parts[parts.length - 1];
            const component = Mui[componentName];
            console.log(`Sandbox: Resolved MUI sub-path "${moduleName}" to component "${componentName}"`, component ? 'Found' : 'Not Found');
            return {
                ...Mui,
                default: component,
                [componentName]: component
            };
        }
        if (moduleName === '@emotion/react')
            return EmotionReact;
        if (moduleName === '@emotion/styled')
            return EmotionStyled;
        if (moduleName === '@chakra-ui/react')
            return Chakra;
        if (moduleName === 'antd')
            return Antd;
        if (moduleName === 'lucide-react')
            return LucideIcons;
        if (moduleName === '@/components/ui') {
            return Shadcn;
        }
        if (moduleName.startsWith('@/components/ui/')) {
            const parts = moduleName.split('/');
            const fileName = parts[parts.length - 1];
            const pascalName = fileName.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('');
            const component = Shadcn[pascalName];
            console.log(`Sandbox: Resolved Shadcn sub-path "${moduleName}" to component "${pascalName}"`, component ? 'Found' : 'Not Found');
            return {
                ...Shadcn,
                default: component,
                [pascalName]: component
            };
        }
        console.warn(`Sandbox: Module "${moduleName}" not found`);
        throw new Error(`Module ${moduleName} not found in sandbox`);
    };
    const fn = new Function('React', 'require', 'exports', compiledCode);
    fn(React, require, exports);
    return exports.default || null;
};
