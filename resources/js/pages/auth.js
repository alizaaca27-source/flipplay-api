import api from '../services/api';

function showFieldErrors(form, errors) {
    form.querySelectorAll('[data-error]').forEach((element) => {
        element.textContent = '';
    });

    Object.entries(errors || {}).forEach(([field, messages]) => {
        const element = form.querySelector(`[data-error="${field}"]`);

        if (element) {
            element.textContent = Array.isArray(messages)
                ? messages.join(' ')
                : messages;
        }
    });
}

function setButtonLoading(button, loading, normalText) {
    button.disabled = loading;
    button.textContent = loading ? 'Please wait...' : normalText;
}

async function initializeLogin() {
    const form = document.getElementById('login-form');
    if (!form) return;

    const message = document.getElementById('login-message');

    const expiredMessage = sessionStorage.getItem('flipplay_message');

    if (expiredMessage) {
        message.textContent = expiredMessage;
        sessionStorage.removeItem('flipplay_message');
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        message.textContent = '';
        showFieldErrors(form, {});

        const button = form.querySelector('button[type="submit"]');
        const data = Object.fromEntries(new FormData(form).entries());

        setButtonLoading(button, true, 'Login');

        try {
            const loginResponse = await api.post('/auth/login', data);

            const token = loginResponse.data.access_token;

            if (!token) {
                throw new Error('Token tidak ditemukan dari server.');
            }

            localStorage.setItem('flipplay_token', token);

            const meResponse = await api.get('/auth/me');
            const user = meResponse.data.user;

            localStorage.setItem('flipplay_user', JSON.stringify(user));

            window.location.href = '/';

        } catch (error) {
            if (error.response?.status === 422) {
                showFieldErrors(form, error.response.data.errors);
                message.textContent = 'Periksa kembali data login.';
            } else if (error.response?.status === 401) {
                message.textContent = 'Email atau password salah.';
            } else if (!error.response) {
                message.textContent = 'Tidak dapat terhubung ke server API.';
            } else {
                message.textContent =
                    error.response.data?.message || 'Login gagal.';
            }
        } finally {
            setButtonLoading(button, false, 'Login');
        }
    });
}

async function initializeRegister() {
    const form = document.getElementById('register-form');
    if (!form) return;

    const message = document.getElementById('register-message');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        message.textContent = '';
        showFieldErrors(form, {});

        const button = form.querySelector('button[type="submit"]');
        const data = Object.fromEntries(new FormData(form).entries());

        setButtonLoading(button, true, 'Register');

        try {
            await api.post('/auth/register', data);

            message.classList.remove('text-red-400');
            message.classList.add('text-green-400');
            message.textContent =
                'Registrasi berhasil! Silakan login dengan akun kamu.';

            form.reset();

            setTimeout(() => {
                window.location.href = '/login';
            }, 1200);

        } catch (error) {
            if (error.response?.status === 422) {
                showFieldErrors(form, error.response.data.errors);
                message.textContent = 'Periksa kembali data pendaftaran.';
            } else if (!error.response) {
                message.textContent = 'Tidak dapat terhubung ke server API.';
            } else {
                message.textContent =
                    error.response.data?.message || 'Registrasi gagal.';
            }
        } finally {
            setButtonLoading(button, false, 'Register');
        }
    });
}

function initializeNavbar() {
    const token = localStorage.getItem('flipplay_token');
    const userData = localStorage.getItem('flipplay_user');

    const login = document.getElementById('nav-login');
    const register = document.getElementById('nav-register');
    const creator = document.getElementById('nav-creator');
    const logout = document.getElementById('nav-logout');

    let user = null;

    try {
        user = userData ? JSON.parse(userData) : null;
    } catch {
        localStorage.removeItem('flipplay_user');
    }

    if (token && user) {
        login?.classList.add('hidden');
        register?.classList.add('hidden');
        logout?.classList.remove('hidden');

        if (user.role === 'creator') {
            creator?.classList.remove('hidden');
        }
    } else {
        creator?.classList.add('hidden');
        logout?.classList.add('hidden');
    }

    logout?.addEventListener('click', async () => {
        logout.disabled = true;
        logout.textContent = 'Logging out...';

        try {
            if (localStorage.getItem('flipplay_token')) {
                await api.post('/auth/logout');
            }
        } catch (error) {
            console.error('Logout API:', error);
        } finally {
            localStorage.removeItem('flipplay_token');
            localStorage.removeItem('flipplay_user');
            window.location.href = '/login';
        }
    });
}

export function initializeAuth() {
    initializeLogin();
    initializeRegister();
    initializeNavbar();
}
