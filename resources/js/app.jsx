import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';

const appName = import.meta.env.VITE_APP_NAME || 'AINCC';

createInertiaApp({

    title: (title) => `${title} - ${appName}`,

    resolve: (name) =>
        resolvePageComponent(
            `./${name}.jsx`,
            import.meta.glob('./**/*.jsx'),
        ),

    setup({ el, App, props }) {

        const root = createRoot(el);

        root.render(<App {...props} />);

    },

    progress: {
        color: '#00D4FF',
    },

});