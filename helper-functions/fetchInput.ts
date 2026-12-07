export async function fetchInput(url: string): Promise<string> {
  let session = process.env.AOC_SESSION;

  if (!session) {
    try {
      process.loadEnvFile();
      session = process.env.AOC_SESSION;
    } catch {}
  }

  if (!session) {
    throw new Error('Set AOC_SESSION to your Advent of Code session cookie');
  }

  const response = await fetch(url, {
    headers: {
      Cookie: `session=${session}`,
    },
  });

  const input = await response.text();

  if (!response.ok) {
    throw new Error(
      `Advent of Code returned ${response.status} ${response.statusText}: ${input.slice(0, 300)}`,
    );
  }

  return input;
}
