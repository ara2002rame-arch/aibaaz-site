import { articlesPayload, jsonResponse } from '../../lib/api';

export async function GET() {
  return jsonResponse(await articlesPayload());
}
