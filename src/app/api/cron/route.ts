import { NextResponse, type NextRequest } from 'next/server';
import { connectToDb } from '@/lib/utils';
import { Ranking } from '@/lib/models';

type Asset =
{
  rank: number,
  id: number,
  assetType: number,
  name: string,
  description: string,
  price: number,
  favoriteCount: number,
  creatorTargetId: number,
  creatorType: string,
  creatorHasVerifiedBadge: boolean,
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const fetchCatalogData = async () => {
  const retryDelaySeconds = 5;
  let assets: Asset[] = [];
  let nextPageCursor: string | null = null;

  while (true) {
    const catalogAPI: string = nextPageCursor
      ? `https://catalog.roproxy.com/v1/search/items/details?Category=11&Subcategory=19&MinPrice=1&SortAggregation=3&SortType=2&Limit=30&cursor=${nextPageCursor}`
      : `https://catalog.roproxy.com/v1/search/items/details?Category=11&Subcategory=19&MinPrice=1&SortAggregation=3&SortType=2&Limit=30`;

    try { 
      const response = await fetch(catalogAPI, { cache: 'no-store' });

      if (response.status === 200) {
        const json = await response.json();
        assets = assets.concat(json.data);

        console.log(`Fetched ${assets.length} assets so far...`);

        if (json.nextPageCursor) {
          nextPageCursor = json.nextPageCursor;
        } else {
          console.log(`Completed fetching ${assets.length} assets.`);
          break;
        }
      } else if (response.status === 429) {
        console.log(`${response.statusText} - Retrying in ${retryDelaySeconds}s`);
        await delay(retryDelaySeconds * 1000);
      } else {
        console.error(`Error: ${response.status} - ${response.statusText}`);
        break;
      }
    } catch (error) {
      console.error(`Fetch failed: ${error}. Retrying in ${retryDelaySeconds}s`);
      await delay(retryDelaySeconds * 1000);
    }
  }

  return assets;
};

export const maxDuration = 60;
 
export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response('Unauthorized', {
      status: 401,
    });
  }

  await connectToDb();

  try {
    const assets = await fetchCatalogData();

    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    const rankings = assets.map((asset, index) => ({
      rank: index + 1,
      id: asset.id,
      assetType: asset.assetType,
      name: asset.name,
      description: asset.description,
      price: asset.price,
      favoriteCount: asset.favoriteCount,
      creatorTargetId: asset.creatorTargetId,
      creatorType: asset.creatorType,
      creatorHasVerifiedBadge: asset.creatorHasVerifiedBadge,
    }));

    await Ranking.create({
      date: today,
      assets: rankings,
    });

    console.log(`Inserted rankings for ${assets.length} assets.`);
    return NextResponse.json({ success: true, totalAssets: assets.length });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: error }, { status: 500 });
  }
}