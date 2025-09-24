// Single product API route
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  // Get single product logic will be implemented here
  return NextResponse.json({ message: `Get product ${params.id} endpoint` });
}