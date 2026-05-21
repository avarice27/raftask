export async function GET() {
  return Response.json({
    ok: true,
    service: "raftask",
    timestamp: new Date().toISOString()
  });
}
