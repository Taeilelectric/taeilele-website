export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname.endsWith('.pages.dev') || url.hostname === 'www.taeilelec.co.kr') {
    url.hostname = 'taeilelec.co.kr';
    url.protocol = 'https:';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
