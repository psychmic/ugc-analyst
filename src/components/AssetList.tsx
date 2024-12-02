'use client'

import { useState } from "react";
import AssetCard from "./AssetCard";
import { AssetType } from "@/lib/const";

const AssetList = ({ currentAssets, prevAssetsMap }: { currentAssets: AssetType[], prevAssetsMap: Map<number, AssetType>}) => {
  const [nameFilter, setNameFilter] = useState('');
  const [includeGear, setIncludeGear] = useState(false);

  const handleNameFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNameFilter(e.target.value);
  };

  const filteredAssets = currentAssets.filter(asset => 
    asset.name.toLowerCase().includes(nameFilter.toLowerCase()) &&
    (includeGear || asset.assetType !== 19)
  );

  return (
    <div>
      <div className='flex gap-4 p-4 mx-auto max-w-screen-md'>
        <input 
          id="search"
          name="search"
          type="text"
          value={nameFilter}
          onChange={handleNameFilterChange}
          placeholder="Search..."
          className="text-black"
        />
        <div>
          <label htmlFor="includeGear">Include gear?</label>
          <input 
            id="includeGear"
            name="includeGear"
            type="checkbox"
            checked={includeGear}
            onChange={() => setIncludeGear(!includeGear)}
          />
        </div>
        <p>Displaying {filteredAssets.length} Assets</p>
      </div>
      <div className='flex flex-col gap-4 p-4 mx-auto max-w-screen-md'>
        {filteredAssets.map(asset => {
          const prevAsset = prevAssetsMap.get(asset.id);
          return <AssetCard key={asset.id} asset={asset} prevAsset={prevAsset}/>
        })}
      </div>
    </div>
  );
}

export default AssetList;