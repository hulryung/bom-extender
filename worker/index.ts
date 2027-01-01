import { handleLcscRequest } from '../src/lib/lcsc/handler';

const worker = {
  async fetch(request: Request): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname !== '/api/lcsc') {
      return Response.json({ error: 'Not found' }, { status: 404 });
    }
    if (request.method !== 'GET') {
      return Response.json(
        { error: 'Method not allowed' },
        { status: 405, headers: { Allow: 'GET' } }
      );
    }
    return handleLcscRequest(request);
  },
};

export default worker;
