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

enum AssetType {
  TShirt = 2,
  Hat = 8,
  Shirt = 11,
  Pants = 12,
  Head = 17,
  Face = 18,
  Gear = 19,
  Arms = 25,
  Legs = 26,
  Torso = 27,
  RightArm = 28,
  LeftArm = 29,
  LeftLeg = 30,
  RightLeg = 31,
  HairAccessory = 41,
  FaceAccessory = 42,
  NeckAccessory = 43,
  ShoulderAccessory = 44,
  FrontAccessory = 45,
  BackAccessory = 46,
  WaistAccessory = 47,
  ClimbAnimation = 48,
  DeathAnimation = 49,
  FallAnimation = 50,
  IdleAnimation = 51,
  JumpAnimation = 52,
  RunAnimation = 53,
  SwimAnimation = 54,
  WalkAnimation = 55,
  PoseAnimation = 56,
  EmoteAnimation = 61,
}

function numberWithCommas(x: number) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const AssetCard = ({ asset, prevAsset }: { asset: Asset, prevAsset: Asset | undefined }) => {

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
          <div className="text-stone-400">{AssetType[asset.assetType] as keyof typeof AssetType}</div>
        </div>
        <div className="text-2xl">{movement}</div>
      </div>
    </div>
  );
}

export default AssetCard;