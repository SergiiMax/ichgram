import { createBrowserRouter } from 'react-router';
import { ROUTES } from '@/shared/config';
import { Spinner } from '@/shared/ui';
import { AppLayout } from '../layouts/AppLayout';
import { AuthLayout } from '../layouts/AuthLayout';
import { RecoveryLayout } from '../layouts/RecoveryLayout';
import { RedirectIfAuth } from './guards/RedirectIfAuth';
import { RequireAuth } from './guards/RequireAuth';
import { ErrorPage } from '@/pages/error';

const fallback = (
  <div className="flex min-h-dvh items-center justify-center">
    <Spinner />
  </div>
);

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    hydrateFallbackElement: fallback,
    errorElement: <ErrorPage />,
    children: [
      {
        element: <RedirectIfAuth />,
        children: [
          {
            path: ROUTES.login,
            lazy: async () => ({ Component: (await import('@/pages/login')).LoginPage }),
          },
          {
            path: ROUTES.register,
            lazy: async () => ({ Component: (await import('@/pages/register')).RegisterPage }),
          },
        ],
      },
    ],
  },
  {
    element: <RecoveryLayout />,
    hydrateFallbackElement: fallback,
    errorElement: <ErrorPage />,
    children: [
      {
        element: <RedirectIfAuth />,
        children: [
          {
            path: ROUTES.forgotPassword,
            lazy: async () => ({
              Component: (await import('@/pages/forgot-password')).ForgotPasswordPage,
            }),
          },
        ],
      },
      {
        path: ROUTES.resetPassword,
        lazy: async () => ({
          Component: (await import('@/pages/reset-password')).ResetPasswordPage,
        }),
      },
    ],
  },
  {
    element: <RequireAuth />,
    hydrateFallbackElement: fallback,
    errorElement: <ErrorPage />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            errorElement: <ErrorPage />,
            children: [
              {
                path: ROUTES.homepage,
                lazy: async () => ({ Component: (await import('@/pages/homepage')).HomePage }),
              },
              {
                path: ROUTES.explore,
                lazy: async () => ({ Component: (await import('@/pages/explore')).ExplorePage }),
              },
              {
                path: ROUTES.messages,
                lazy: async () => ({ Component: (await import('@/pages/messages')).MessagesPage }),
              },
              {
                path: ROUTES.conversation,
                lazy: async () => ({ Component: (await import('@/pages/messages')).MessagesPage }),
              },
              {
                path: ROUTES.profile,
                lazy: async () => ({ Component: (await import('@/pages/profile')).ProfilePage }),
              },
              {
                path: ROUTES.editProfile,
                lazy: async () => ({
                  Component: (await import('@/pages/edit-profile')).EditProfilePage,
                }),
              },
              {
                path: ROUTES.post,
                lazy: async () => ({ Component: (await import('@/pages/post')).PostPage }),
              },
              {
                path: '*',
                lazy: async () => ({ Component: (await import('@/pages/not-found')).NotFoundPage }),
              },
            ],
          },
        ],
      },
    ],
  },
]);
