import { transform } from '@babel/standalone';
export const compileCode = (code) => {
    try {
        const result = transform(code, {
            presets: [
                ['env', { modules: 'commonjs' }],
                'react'
            ],
            filename: 'generated.tsx',
        });
        console.log('Sandbox: Compiled output:', result.code?.substring(0, 200) + '...');
        return result.code;
    }
    catch (err) {
        console.error('Compilation Error:', err);
        throw err;
    }
};
