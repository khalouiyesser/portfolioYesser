export async function sendContact(data: { name: string; email: string; subject: string; message: string }) {
  const url = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined
  if (!url) throw new Error('VITE_CONTACT_ENDPOINT is not set') // brancher EmailJS / Resend (via proxy) / backend ici
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
  if (!r.ok) throw new Error(String(r.status))
}
