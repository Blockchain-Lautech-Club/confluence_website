import crypto from 'crypto';

export interface R2Object {
  key: string;
  url: string;
  size: number;
  lastModified?: string;
}

const IMAGE_EXT_REGEX = /\.(jpe?g|png|webp|avif|gif)$/i;

function hmac(key: string | Buffer, data: string): Buffer {
  return crypto.createHmac('sha256', key).update(data, 'utf8').digest();
}

function sha256(data: string): string {
  return crypto.createHash('sha256').update(data, 'utf8').digest('hex');
}

function decodeXmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function encodeR2Key(key: string): string {
  return key
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
}

async function listObjectsPage(
  config: {
    accountId: string;
    accessKeyId: string;
    secretAccessKey: string;
    bucket: string;
  },
  prefix: string,
  continuationToken?: string
): Promise<{
  objects: { key: string; size: number; lastModified?: string }[];
  nextToken?: string;
}> {
  const host = `${config.accountId}.r2.cloudflarestorage.com`;
  const method = 'GET';
  const region = 'auto';
  const service = 's3';

  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);

  const params: [string, string][] = [
    ['list-type', '2'],
    ['max-keys', '1000'],
  ];
  if (prefix) params.push(['prefix', prefix]);
  if (continuationToken) params.push(['continuation-token', continuationToken]);

  params.sort((a, b) => a[0].localeCompare(b[0]));

  const canonicalQuery = params
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');

  const canonicalUri = `/${config.bucket}`;
  const payloadHash = sha256('');
  const canonicalHeaders = `host:${host}\nx-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}\n`;
  const signedHeaders = 'host;x-amz-content-sha256;x-amz-date';

  const canonicalRequest = [
    method,
    canonicalUri,
    canonicalQuery,
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join('\n');

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    sha256(canonicalRequest),
  ].join('\n');

  const kDate = hmac(`AWS4${config.secretAccessKey}`, dateStamp);
  const kRegion = hmac(kDate, region);
  const kService = hmac(kRegion, service);
  const kSigning = hmac(kService, 'aws4_request');
  const signature = crypto
    .createHmac('sha256', kSigning)
    .update(stringToSign, 'utf8')
    .digest('hex');

  const authorization = `AWS4-HMAC-SHA256 Credential=${config.accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const url = `https://${host}${canonicalUri}?${canonicalQuery}`;
  const res = await fetch(url, {
    headers: {
      Host: host,
      'x-amz-content-sha256': payloadHash,
      'x-amz-date': amzDate,
      Authorization: authorization,
    },
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`R2 ListObjectsV2 failed (${res.status}): ${errText}`);
  }

  const xml = await res.text();
  const objects: { key: string; size: number; lastModified?: string }[] = [];

  const contentBlocks = xml.matchAll(/<Contents>([\s\S]*?)<\/Contents>/g);
  for (const match of contentBlocks) {
    const block = match[1];
    const keyMatch = block.match(/<Key>([\s\S]*?)<\/Key>/);
    const sizeMatch = block.match(/<Size>(\d+)<\/Size>/);
    const modMatch = block.match(/<LastModified>([\s\S]*?)<\/LastModified>/);

    if (keyMatch) {
      objects.push({
        key: decodeXmlEntities(keyMatch[1]),
        size: sizeMatch ? parseInt(sizeMatch[1], 10) : 0,
        lastModified: modMatch ? modMatch[1] : undefined,
      });
    }
  }

  const isTruncated = /<IsTruncated>true<\/IsTruncated>/i.test(xml);
  const tokenMatch = xml.match(/<NextContinuationToken>([\s\S]*?)<\/NextContinuationToken>/);

  return {
    objects,
    nextToken: isTruncated && tokenMatch ? decodeXmlEntities(tokenMatch[1]) : undefined,
  };
}

export async function listR2Images(prefix: string): Promise<R2Object[]> {
  const accountId = process.env.R2_ACCOUNT_ID;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  const bucket = process.env.R2_BUCKET_NAME || 'bcl-gallery';
  const publicUrl = (process.env.R2_PUBLIC_URL || '').replace(/\/+$/, '');

  if (!accountId || !accessKeyId || !secretAccessKey || !publicUrl) {
    throw new Error('Missing Cloudflare R2 environment variables');
  }

  const config = { accountId, accessKeyId, secretAccessKey, bucket };
  const allObjects: R2Object[] = [];
  let token: string | undefined = undefined;
  let pages = 0;

  // Paginate up to 5 pages (5,000 objects max)
  do {
    const page = await listObjectsPage(config, prefix, token);
    for (const obj of page.objects) {
      if (obj.size > 0 && IMAGE_EXT_REGEX.test(obj.key)) {
        allObjects.push({
          key: obj.key,
          url: `${publicUrl}/${encodeR2Key(obj.key)}`,
          size: obj.size,
          lastModified: obj.lastModified,
        });
      }
    }
    token = page.nextToken;
    pages += 1;
  } while (token && pages < 5);

  return allObjects;
}
