import React from 'react';

const Button = ({ children, ...props }) => (
    <button style={{ padding: '8px 16px', borderRadius: 4, border: 'none', background: '#007bff', color: '#fff' }} {...props}>
        {children}
    </button>
);

export default Button;
