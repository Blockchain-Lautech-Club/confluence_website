import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

export async function GET(request: Request) {
  try {
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME || 'zz3ptcjd';
    const apiKey = process.env.CLOUDINARY_API_KEY || '277748733633444';
    const apiSecret = process.env.CLOUDINARY_API_SECRET || 's3HaHcFAK4hRVRYi8JL92j9qUes';

    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
      secure: true,
    });

    const { searchParams } = new URL(request.url);
    const track = searchParams.get('track');
    const edition = searchParams.get('edition') || searchParams.get('year') || '2026';

    let expression = 'asset_folder:"gallery/confluence2.0*"';

    if (edition === '2025' || edition === '1.0') {
      expression = 'asset_folder:"gallery/Confluence 1.0 Nov 2025*"';
      if (track === 'community') {
        expression = 'asset_folder:"gallery/Confluence 1.0 Nov 2025/Community Track [November 8,2025]"';
      } else if (track === 'dev') {
        expression = 'asset_folder:"gallery/Confluence 1.0 Nov 2025/Dev Track [November 7,2025]"';
      }
    } else {
      // 2026 Confluence 2.0 folders
      if (track && track !== 'all') {
        if (track === 'community') expression = 'asset_folder:"gallery/confluence2.0/Community Track*"';
        else if (track === 'dev') expression = 'asset_folder:"gallery/confluence2.0/Dev Track*"';
        else if (track === 'founders') expression = 'asset_folder:"gallery/confluence2.0/Founders Track*"';
        else if (track === 'human') expression = 'asset_folder:"gallery/confluence2.0/Human Layer*"';
        else if (track === 'picnic') expression = 'asset_folder:"gallery/confluence2.0/Females Guild Picnic*"';
        else if (track === 'creator') expression = 'asset_folder:"gallery/confluence2.0/Creator Session*"';
        else if (track === 'sports') expression = 'asset_folder:"gallery/confluence2.0/Novelty Sport*"';
        else if (track === 'sip') expression = 'asset_folder:"gallery/confluence2.0/Sip and Paint*"';
        else if (track === 'merchant') expression = 'asset_folder:"gallery/confluence2.0/Merchant Session*"';
        else if (track === 'dinner') expression = 'asset_folder:"gallery/confluence2.0/Team Dinner*"';
        else if (track === 'sync') expression = 'asset_folder:"gallery/confluence2.0/Team Sync*"';
      }
    }

    const result = await cloudinary.search
      .expression(expression)
      .sort_by('public_id', 'asc')
      .max_results(500)
      .execute();

    const items = (result.resources || []).map((resource: { secure_url: string; public_id: string; asset_folder?: string }) => {
      const assetFolder = resource.asset_folder || '';
      const publicId = resource.public_id || '';

      let trackName = 'all';
      let tag = 'Confluence 2.0';

      if (assetFolder.includes('Community Track') || publicId.includes('Community')) {
        trackName = 'community';
        tag = 'Community Track';
      } else if (assetFolder.includes('Dev Track') || publicId.includes('Dev')) {
        trackName = 'dev';
        tag = 'Dev Track';
      } else if (assetFolder.includes('Founders Track') || publicId.includes('Founders')) {
        trackName = 'founders';
        tag = 'Founders Track';
      } else if (assetFolder.includes('Human Layer') || publicId.includes('Human')) {
        trackName = 'human';
        tag = 'Human Layer';
      } else if (assetFolder.includes('Females Guild Picnic') || publicId.includes('Picnic')) {
        trackName = 'picnic';
        tag = 'Females Guild Picnic';
      } else if (assetFolder.includes('Creator Session') || publicId.includes('Creator')) {
        trackName = 'creator';
        tag = 'Creator Session';
      } else if (assetFolder.includes('Novelty Sport') || publicId.includes('Sport')) {
        trackName = 'sports';
        tag = 'Novelty Sport';
      } else if (assetFolder.includes('Sip and Paint') || publicId.includes('Paint')) {
        trackName = 'sip';
        tag = 'Sip & Paint';
      } else if (assetFolder.includes('Merchant Session') || publicId.includes('Merchant')) {
        trackName = 'merchant';
        tag = 'Merchant Session';
      } else if (assetFolder.includes('Team Dinner') || publicId.includes('Dinner')) {
        trackName = 'dinner';
        tag = 'Team Dinner';
      } else if (assetFolder.includes('Team Sync') || publicId.includes('Sync')) {
        trackName = 'sync';
        tag = 'Team Sync';
      }

      const rawName = publicId.split('/').pop() || 'Confluence 2.0';
      const cleanName = rawName.replace(/[-_]/g, ' ').replace(/\.\w+$/, '');

      // Optimize Cloudinary delivery URL (single cached transform to drastically cut bandwidth)
      const optimizedUrl = resource.secure_url.includes('/upload/')
        ? resource.secure_url.replace('/upload/', '/upload/f_auto,q_auto,w_1000/')
        : resource.secure_url;

      return {
        image: optimizedUrl,
        text: cleanName,
        track: trackName,
        tag,
        assetFolder,
        publicId,
      };
    });

    return NextResponse.json(
      {
        configured: true,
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
    console.error('Error fetching Cloudinary images:', error);
    // Fallback static items from Cloudinary Confluence 1.0
    const fallbackItems = [
      { image: 'https://res.cloudinary.com/zz3ptcjd/image/upload/v1789731686/img-9944_uigdeq.jpg', text: 'Community Keynote', track: 'community' },
      { image: 'https://res.cloudinary.com/zz3ptcjd/image/upload/v1789731685/img-9943_nju0fh.jpg', text: 'Panel Discussion', track: 'community' },
      { image: 'https://res.cloudinary.com/zz3ptcjd/image/upload/v1789731684/img-9940_qd8qch.jpg', text: 'Networking Session', track: 'community' },
      { image: 'https://res.cloudinary.com/zz3ptcjd/image/upload/v1789733101/IMG_20251107_115424_nz2rto.jpg', text: 'Dev Hackathon Prep', track: 'dev' },
      { image: 'https://res.cloudinary.com/zz3ptcjd/image/upload/v1789733099/IMG_20251107_115427_brxxnl.jpg', text: 'Workshop Coding', track: 'dev' },
      { image: 'https://res.cloudinary.com/zz3ptcjd/image/upload/v1789733098/IMG_20251107_115427_1_uhgxxs.jpg', text: 'Developer Keynote', track: 'dev' },
    ];
    return NextResponse.json(
      { configured: true, items: fallbackItems, count: fallbackItems.length },
      { status: 200 }
    );
  }
}
