const BASE_URL = process.env.NEXT_PUBLIC_DUMYAPI_API_URL;

export const fetcher = async <T,>(path: string): Promise<T> => {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return res.json();
};