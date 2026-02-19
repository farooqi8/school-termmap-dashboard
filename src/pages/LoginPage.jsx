import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, useLanguage } from '../hooks';
import { Button, Input, Card } from '../components/common';

/**
 * LoginPage Component
 * Mock authentication login page
 */
const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(''); // Clear error on input change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(formData.email, formData.password);

    if (result.success) {
      navigate('/', { replace: true });
    } else {
      setError(result.error || 'Login failed');
    }

    setLoading(false);
  };

  const fillDemoCredentials = (role = 'admin') => {
    if (role === 'admin') {
      setFormData({
        email: 'admin@demo.com',
        password: 'admin123'
      });
    } else {
      setFormData({
        email: 'user@demo.com',
        password: 'user123'
      });
    }
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md" padding="lg">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
            <span className="text-white text-2xl font-bold">TM</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('app.title')}</h1>
          <p className="text-gray-600">{t('auth.loginTitle')}</p>
        </div>

        {/* Demo Credentials Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-start space-x-3">
            <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="flex-1">
              <p className="text-sm font-medium text-blue-900 mb-2">{t('auth.demoAccounts')}</p>
              <div className="space-y-3">
                <div className="bg-white p-2 rounded border border-blue-200">
                  <p className="text-xs font-semibold text-blue-900 mb-1">👑 {t('auth.adminAccount')}</p>
                  <p className="text-xs text-blue-700 mb-1">
                    {t('auth.email')}: admin@demo.com<br />
                    {t('auth.password')}: admin123
                  </p>
                  <button
                    onClick={() => fillDemoCredentials('admin')}
                    className="text-xs text-blue-600 hover:text-blue-800 underline"
                  >
                    {t('auth.autoFill')}
                  </button>
                </div>
                <div className="bg-white p-2 rounded border border-blue-200">
                  <p className="text-xs font-semibold text-blue-900 mb-1">👤 {t('auth.userAccount')}</p>
                  <p className="text-xs text-blue-700 mb-1">
                    {t('auth.email')}: user@demo.com<br />
                    {t('auth.password')}: user123
                  </p>
                  <button
                    onClick={() => fillDemoCredentials('user')}
                    className="text-xs text-blue-600 hover:text-blue-800 underline"
                  >
                    {t('auth.autoFill')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label={t('auth.email')}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder={t('auth.email')}
            required
            disabled={loading}
          />

          <Input
            label={t('auth.password')}
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder={t('auth.password')}
            required
            disabled={loading}
          />

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            disabled={loading}
          >
            {loading ? t('auth.loggingIn') : t('auth.login')}
          </Button>
        </form>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            {t('auth.noAccount')}{' '}
            <Link to="/register" className="text-primary hover:underline font-medium">
              {t('auth.registerHere')}
            </Link>
          </p>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-500">
            {t('auth.mockAuth')}
          </p>
        </div>
      </Card>
    </div>
  );
};

export default LoginPage;
