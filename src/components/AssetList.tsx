'use client'

import { useState, useMemo } from "react";
import { ColorList, RankingType } from "@/lib/const";
import TermChart from "./TermChart";
import AssetCard from "./AssetCard";
import DateInput from "./DateInput";

function stringToHSL(input: string) {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
      hash = input.charCodeAt(i) + ((hash << 5) - hash);
  }

  const hue = Math.abs((hash + input.length * 31) % 360);
  const saturation = 70;
  const lightness = 50;
  const alpha = 0.9;

  return `hsla(${hue}, ${saturation}%, ${lightness}%, ${alpha})`;
}

const AssetList = ({ rankingsList }: { rankingsList: RankingType[] }) => {
  const [nameFilter, setNameFilter] = useState('');
  const [sortValue, setSortValue] = useState("rank");
  const [includeGear, setIncludeGear] = useState(false);

  const dates = useMemo(() => {
    return rankingsList.map(ranking => new Date(ranking.createdAt).toLocaleDateString());
  }, [rankingsList]);

  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date(dates[dates.length - 1]));

  const ranking = useMemo(() => {
    return rankingsList.find(ranking => 
      new Date(ranking.createdAt).toLocaleDateString() === selectedDate?.toLocaleDateString()
    ) || rankingsList[rankingsList.length - 1];
  }, [rankingsList, selectedDate]);

  const currentAssets = ranking.assets;
  const prevAssetsMap = useMemo(() => {
    const prevAssets = rankingsList[rankingsList.indexOf(ranking)-1]?.assets || [];
    return new Map(prevAssets.map(asset => [asset.id, asset]))
  }, [ranking, rankingsList]);

  const topTrendingTerms = useMemo(() => {
    return Object.entries(
      currentAssets
        .filter(asset => {
          const prevAsset = prevAssetsMap.get(asset.id);
          const diff = prevAsset ? prevAsset.rank - asset.rank : 1001 - asset.rank;
          return diff > 0;
        })
        .reduce<Record<string, number>>((wordCountMap, asset) => {
          asset.name
            .toLowerCase()
            .split(' ')
            .forEach(word => {
              if (word && isNaN(Number(word)) && word.length > 1) {
                wordCountMap[word] = (wordCountMap[word] || 0) + 1;
              }
            });
          return wordCountMap;
        }, {})
    )
      .map(([word, count]) => ({ word, count }))
      .sort((a, b) => b.count - a.count)
      .map(obj => obj.word)
  }, [currentAssets, prevAssetsMap]);

  const topTrendingColors = useMemo(() => {
    return topTrendingTerms.filter(term => ColorList.includes(term))
  }, [topTrendingTerms]);

  const topTrendingTermsExcludeColors = useMemo(() => {
    return topTrendingTerms.filter(term => !ColorList.includes(term))
  }, [topTrendingTerms]);

  const searchTerms = useMemo(() => {
    const includeTerms: string[] = [];
    const excludeTerms: string[] = [];
  
    nameFilter.split(',')
      .map(term => term.trim().toLowerCase())
      .forEach(term => {
        if (term.startsWith('-')) {
          excludeTerms.push(term.slice(1));
        } else {
          includeTerms.push(term);
        }
      });
  
    return { includeTerms, excludeTerms };
  }, [nameFilter]);

  const termChartData = useMemo(() => {
    const labels = dates;

    const datasets = searchTerms.includeTerms
      .filter(term => term.trim() !== "")
      .map(term => ({
        label: term,
        data: rankingsList.map(ranking => 
          ranking.assets.filter(asset => {
            const assetName = asset.name.toLowerCase();
            const assetCreator = asset.creatorTargetId+"";
            const includesTerm = assetName.includes(term) || assetCreator === term;
            const excludesTerms = !searchTerms.excludeTerms.some(excludeTerm => assetName.includes(excludeTerm) && assetCreator !== excludeTerm);
            return includesTerm && excludesTerms;
          }).length
        ),
        borderColor: stringToHSL(term),
        backgroundColor: stringToHSL(term),
      }));

    return { labels, datasets };
  }, [rankingsList, searchTerms, dates]);

  const filteredAndSortedAssets = currentAssets
  .filter(asset => {
    const assetName = asset.name.toLowerCase();
    const assetCreator = asset.creatorTargetId+"";
    const { includeTerms, excludeTerms } = searchTerms;

    const filteredIncludeTerms = includeTerms.filter(term => term.trim() !== "");
    const matchesInclude = filteredIncludeTerms.length === 0 || filteredIncludeTerms.some(term => assetName.includes(term) || assetCreator === term);
    const matchesExclude = excludeTerms.every(term => !assetName.includes(term) && assetCreator !== term);

    return matchesInclude && matchesExclude && (includeGear || asset.assetType !== 19);
  })
  .sort((a, b) => {
    const prevA = prevAssetsMap.get(a.id);
    const prevB = prevAssetsMap.get(b.id);
    const diffA = prevA ? prevA.rank - a.rank : 1001 - a.rank;
    const diffB = prevB ? prevB.rank - b.rank : 1001 - b.rank;

    if (sortValue === "trending") return diffB - diffA;
    return 0;
  });

  return (
    <div className='flex flex-col gap-4 p-2'>
      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <input 
            id="search"
            name="search"
            type="text"
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
            placeholder="Search"
            className="bg-stone-800 p-2 px-2 rounded-xl w-full"
          />
          <button 
            className="bg-stone-800 p-2 rounded-xl w-fit"
            onClick={() => setNameFilter('')}
          >clear</button>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <p>Quick search:</p>
          <button 
            className="bg-stone-800 p-2 rounded-xl"
            onClick={() => setNameFilter(topTrendingTerms.slice(0, 10).join(', '))}
          >terms</button>
          <button 
            className="bg-stone-800 p-2 rounded-xl"
            onClick={() => setNameFilter(topTrendingColors.slice(0, 10).join(', '))}
          >colors</button>
          <button 
            className="bg-stone-800 p-2 rounded-xl"
            onClick={() => setNameFilter(topTrendingTermsExcludeColors.slice(0, 10).join(', '))}
          >terms (ex colors)</button>
        </div>
      </div>

      <TermChart data={termChartData}/>
      <hr/>

      <div className='flex flex-wrap items-center gap-4'>
        
        <DateInput 
          dates={dates} 
          selectedDate={selectedDate} 
          onDateChange={setSelectedDate} 
        />

        <div className="flex items-center gap-1">
          <label htmlFor="sort">Sorting by </label>
          <select 
            id="sort"
            name="sort"
            value={sortValue} 
            onChange={(e) => setSortValue(e.target.value)} 
            className="bg-stone-800 p-2 rounded-xl cursor-pointer"
          >
            <option value="rank">rank</option>
            <option value="trending">trending</option>
          </select>
        </div>

        <div className="flex items-center gap-1">
          <label htmlFor="includeGear">Include gear?</label>
          <input 
            id="includeGear"
            name="includeGear"
            type="checkbox"
            checked={includeGear}
            onChange={() => setIncludeGear(!includeGear)}
            className="cursor-pointer w-5 h-5"
          />
        </div>

        <p>{filteredAndSortedAssets.length} assets</p>
      </div>

      <div className="flex flex-col gap-4">
        {filteredAndSortedAssets.map(asset => {
          const prevAsset = prevAssetsMap.get(asset.id);
          return <AssetCard key={asset.id} asset={asset} prevAsset={prevAsset}/>
        })}
      </div>
    </div>
  );
}

export default AssetList;