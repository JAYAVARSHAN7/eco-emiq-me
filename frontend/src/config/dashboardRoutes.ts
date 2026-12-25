import type { User } from '@/store/authStore';

export const dashboardRoutes = {
    generator_owner: '/generator-owner',
    industry_owner: '/industry-owner',
    city_admin: '/city-admin',
} as const satisfies Record<User['role'], string>;
