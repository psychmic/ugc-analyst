'use client'

import AssetCard from "./AssetCard";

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

const AssetList = ({ currentAssets, prevAssetsMap }: { currentAssets: Asset[], prevAssetsMap: Map<number, Asset>}) => {
  return (
    <div className='flex flex-col gap-4 p-4 mx-auto max-w-screen-md'>
      {currentAssets.map(currentAsset => {
        const prevAsset = prevAssetsMap.get(currentAsset.id);
        return <AssetCard key={currentAsset.id} asset={currentAsset} prevAsset={prevAsset}/>
      })}
    </div>
  );
}

export default AssetList;