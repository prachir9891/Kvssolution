import React from 'react';
import { PageBanner3D } from '../Motion3D/index.js';

function HeroNews({ title, breadcrumb = [], theme = 'navy', variant = 'shield' }) {
    return (
        <PageBanner3D
            title={title}
            breadcrumb={breadcrumb}
            theme={theme}
            variant={variant}
        />
    );
}

export default HeroNews;
