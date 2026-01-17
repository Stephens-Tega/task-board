import { cookies } from 'next/headers';

export async function getAuthUser() {
  try {
    const cookieStore = await cookies();
    const authToken = cookieStore.get('auth-token')?.value;

    if (!authToken) {
      return null;
    }

    const parsed = JSON.parse(authToken);
    return parsed.userId;
  } catch (error) {
    return null;
  }
}
