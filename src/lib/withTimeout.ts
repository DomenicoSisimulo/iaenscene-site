// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function withTimeout<T extends { data: any; error: any }>(
  query: PromiseLike<T>,
  ms = 3000
): Promise<T> {
  const timer = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error('supabase_timeout')), ms)
  );
  return Promise.race([Promise.resolve(query), timer]);
}
