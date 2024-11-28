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

const AssetCard = ({ asset, prevAsset }: { asset: Asset, prevAsset: Asset | undefined }) => {

  const difference = prevAsset 
    ? Math.abs(prevAsset.rank - asset.rank) : 1000 - asset.rank;
  const movement = prevAsset ? (
    asset.rank < prevAsset.rank 
      ? (difference >= 50 ? <span className="text-green-300">(UP 50+) ▲{difference}</span> : <span className="text-green-500">▲{difference}</span>) 
      : asset.rank > prevAsset.rank 
      ? (difference >= 50 ? <span className="text-red-700">(DOWN 50+) ▼{difference}</span> : <span className="text-red-500">▼{difference}</span>) 
      : <span className="text-gray-500">─</span>
    ) : <span className="text-yellow-500 font-bold">(NEW) ▲{difference}+</span>;
  return (
    <div className="flex flex-row justify-between items-center bg-stone-800 p-4 rounded-xl">
      <div>#{asset.rank} - <a target="_blank" href={`https://www.roblox.com/catalog/${asset.id}`} className="text-blue-500 hover:text-blue-700">{asset.name}</a></div>
      <div>{movement}</div>
    </div>
  );
}

export default AssetCard;