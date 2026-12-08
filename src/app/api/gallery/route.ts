import { NextResponse } from 'next/server';
import { listR2Images } from '@/lib/r2';

const FALLBACK_ITEMS = [
  { image: '/DSC00431-Enhanced-NR.jpg', text: 'Confluence Community Keynote', track: 'community', tag: 'Community Track' },
  { image: '/assembly.jpg', text: 'The Assembly Venue, Ogbomoso', track: 'community', tag: 'Community Track' },
  { image: '/Director (236).jpg', text: 'Dev Hackathon & Builder Showcase', track: 'dev', tag: 'Dev Track' },
  { image: '/DSC_7598.jpg', text: 'Fireside Chat & Panel Discussion', track: 'human', tag: 'Human Layer' },
  { image: '/sam.JPG', text: 'Ecosystem Leaders & Community Partners', track: 'community', tag: 'Community Track' },
  { image: '/CONFLUENCEprev.jpg', text: 'Confluence Main Hall Gathering', track: 'community', tag: 'Community Track' },
];

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const track = searchParams.get('track');
    const edition = searchParams.get('edition') || searchParams.get('year') || '2026';

    let prefix = 'gallery/confluence2.0/';

    if (edition === '2025' || edition === '1.0') {
      prefix = 'gallery/Confluence 1.0 Nov 2025/';
      if (track === 'community') {
        prefix = 'gallery/Confluence 1.0 Nov 2025/Community Track [November 8,2025]/';
      } else if (track === 'dev') {
        prefix = 'gallery/Confluence 1.0 Nov 2025/Dev Track [November 7,2025]/';
      }
    } else if (track && track !== 'all') {
      if (track === 'community') prefix = 'gallery/confluence2.0/Community Track/';
      else if (track === 'dev') prefix = 'gallery/confluence2.0/Dev Track/';
      else if (track === 'founders') prefix = 'gallery/confluence2.0/Founders Track/';
      else if (track === 'human') prefix = 'gallery/confluence2.0/Human Layer/';
      else if (track === 'picnic') prefix = 'gallery/confluence2.0/Females Guild Picnic/';
      else if (track === 'creator') prefix = 'gallery/confluence2.0/Creator Session/';
      else if (track === 'sports') prefix = 'gallery/confluence2.0/Novelty Sport/';
      else if (track === 'sip') prefix = 'gallery/confluence2.0/Sip and Paint/';
      else if (track === 'merchant') prefix = 'gallery/confluence2.0/Merchant Session/';
      else if (track === 'dinner') prefix = 'gallery/confluence2.0/Team Dinner/';
      else if (track === 'sync') prefix = 'gallery/confluence2.0/Team Sync/';
    }

    const objects = await listR2Images(prefix);

    const items = objects.map((obj) => {
      const key = obj.key;

      let trackName = 'all';
      let tag = edition === '2025' || edition === '1.0' ? 'Confluence 1.0' : 'Confluence 2.0';

      if (key.includes('Community Track')) {
        trackName = 'community';
        tag = 'Community Track';
      } else if (key.includes('Dev Track')) {
        trackName = 'dev';
        tag = 'Dev Track';
      } else if (key.includes('Founders Track')) {
        trackName = 'founders';
        tag = 'Founders Track';
      } else if (key.includes('Human Layer')) {
        trackName = 'human';
        tag = 'Human Layer';
      } else if (key.includes('Females Guild Picnic')) {
        trackName = 'picnic';
        tag = 'Females Guild Picnic';
      } else if (key.includes('Creator Session')) {
        trackName = 'creator';
        tag = 'Creator Session';
      } else if (key.includes('Novelty Sport')) {
        trackName = 'sports';
        tag = 'Novelty Sport';
      } else if (key.includes('Sip and Paint')) {
        trackName = 'sip';
        tag = 'Sip & Paint';
      } else if (key.includes('Merchant Session')) {
        trackName = 'merchant';
        tag = 'Merchant Session';
      } else if (key.includes('Team Dinner')) {
        trackName = 'dinner';
        tag = 'Team Dinner';
      } else if (key.includes('Team Sync')) {
        trackName = 'sync';
        tag = 'Team Sync';
      }

      const rawName = key.split('/').pop() || tag;
      const cleanName = rawName.replace(/[-_]/g, ' ').replace(/\.\w+$/, '');

      return {
        image: obj.url,
        text: cleanName,
        track: trackName,
        tag,
        publicId: key,
      };
    });

    return NextResponse.json(
      {
        configured: true,
        provider: 'cloudflare-r2',
        items,
        count: items.length,
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching Cloudflare R2 images:', error);
    return NextResponse.json(
      { configured: false, items: FALLBACK_ITEMS, count: FALLBACK_ITEMS.length },
      { status: 200 }
    );
  }
}
