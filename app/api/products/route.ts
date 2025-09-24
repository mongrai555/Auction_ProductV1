// Products API route
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Get all products logic will be implemented here
  return NextResponse.json({ message: 'Get products endpoint' });
}