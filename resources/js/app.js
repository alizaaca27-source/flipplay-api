
import './bootstrap';

import { initializeAuth } from './pages/auth';
import { initializeHome } from './pages/home';
import { initializeCreatorPage } from './pages/creator';

document.addEventListener('DOMContentLoaded', () => {
    initializeAuth();
    initializeHome();
    initializeCreatorPage();
});
