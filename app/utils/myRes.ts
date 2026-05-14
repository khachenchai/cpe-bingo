export default function myRes(status: number, ok: boolean, message: string, data?: any) {
    return new Response(JSON.stringify({ success: ok, message, ...data && { data } }), {
        status,
        headers: { "Content-Type": "application/json" }
    });
}
