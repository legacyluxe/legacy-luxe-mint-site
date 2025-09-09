// route.ts

import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();

  const res = await fetch('https://www.crossmint.com/api/2022-06-09/collections/default/nfts', {
    method: 'POST',
    headers: {
      'x-client-secret': process.env.CROSSMINT_API_SECRET!,
      'x-project-id': body.projectId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      recipient: body.recipient, // e.g. `email:someone@example.com` or `eth:0x123...`
      metadata: body.metadata,   // metadata object for the NFT
      mintConfig: {
        to: body.recipient, // wallet or email
        numberOfTokens: 1,
      },
    }),
  });

  const data = await res.json();
  return NextResponse.json(data);
}
