import React from 'react';
import { Outlet } from 'react-router-dom';

const PublicLayout = () => (
    <div>
        {/* Add public navbar or header here if needed */}
        <main><Outlet /></main>
    </div>
);

export default PublicLayout;
