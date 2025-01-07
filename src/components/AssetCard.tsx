import { AssetType, AssetTypeEnum } from "@/lib/const";

function numberWithCommas(x: number) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const AssetCard = ({ asset, prevAsset }: { asset: AssetType, prevAsset: AssetType | undefined }) => {

  const difference = prevAsset 
    ? Math.abs(prevAsset.rank - asset.rank) : 1001 - asset.rank;
  const formattedDifference = numberWithCommas(difference);
  const movement = prevAsset ? (
    asset.rank < prevAsset.rank 
      ? (difference >= 50 ? <span className="text-green-300">(UP 50+) ▲{formattedDifference}</span> : <span className="text-green-500">▲{formattedDifference}</span>) 
      : asset.rank > prevAsset.rank 
      ? (difference >= 50 ? <span className="text-red-700">(DOWN 50+) ▼{formattedDifference}</span> : <span className="text-red-500">▼{formattedDifference}</span>) 
      : <span className="text-gray-500">─</span>
    ) : <span className="text-yellow-500 font-bold">(NEW) ▲{formattedDifference}+</span>;
  return (
    <div className="bg-stone-800 p-4 rounded-xl">
      <div className="flex justify-between items-center">
        <div>
          <div>#{asset.rank} - <a target="_blank" href={`https://www.roblox.com/catalog/${asset.id}`} className="text-blue-500 hover:text-blue-700">{asset.name}</a></div>
          <div className="text-stone-400 font-bold">♥{numberWithCommas(asset.favoriteCount)}</div>
          <div className="text-stone-400">{AssetTypeEnum[asset.assetType] as keyof typeof AssetTypeEnum}</div>
          <div className="text-stone-400">Creator ID: <span className="font-bold">{asset.creatorTargetId}</span></div>
        </div>
        <div className="text-2xl">{movement}</div>
      </div>
    </div>
  );
}

export default AssetCard;