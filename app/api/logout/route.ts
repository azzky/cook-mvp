export async function POST() {
  const response = new Response(null, { status: 204 });
  response.headers.append(
    "Set-Cookie",
    "token=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax"
  );
  return response;
}
