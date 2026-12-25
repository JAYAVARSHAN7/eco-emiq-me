import { z } from 'zod';

const sessionSchema = z.object({
    success: z.literal(true),
    data: z.object({
        user: z.object({
            id: z.string(), email: z.string(), firstName: z.string(), lastName: z.string(),
            role: z.enum(['generator_owner', 'industry_owner', 'city_admin']),
            orgId: z.string().nullish().transform(value => value ?? undefined),
        }),
        accessToken: z.string().min(1), refreshToken: z.string().min(1),
    }),
});

export async function authenticate(action: 'login' | 'register', fields: Record<string, string>) {
    const base = import.meta.env.VITE_AUTH_API_URL?.trim().replace(/\/$/, '') || '/api/v1/auth';
    const response = await fetch(`${base}/${action}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(fields),
    });
    if (response.status === 401) throw new Error('The email or password is incorrect.');
    if (response.status === 409) throw new Error('An account already exists for this email.');
    if (response.status === 400) throw new Error('Check the account details and try again.');
    if (!response.ok) throw new Error('The account service is unavailable. Please try again later.');
    const result = sessionSchema.safeParse(await response.json().catch(() => null));
    if (!result.success) throw new Error('The account service returned an unexpected response.');
    return result.data.data;
}
