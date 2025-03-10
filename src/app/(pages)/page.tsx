'use client';

import { useState, useEffect, useRef } from 'react';
import { getRankings } from "@/lib/data";
import { RankingType } from '@/lib/const';
import AssetList from "@/components/AssetList";

const HomePage = () => {
  const [rankings, setRankings] = useState<RankingType[]>([]);
  const [totalRecords, setTotalRecords] = useState<number | null>(null);
  const [fetchedCount, setFetchedCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const limit = 1;

  // Page reference to track progress inside the loop
  const pageRef = useRef(0);

  // Function to fetch rankings in batches
  const fetchRankings = async (page: number) => {
    try {
      const response = await getRankings(page, limit);
      const { rankings: newRankings, totalRecords } = response;

      setRankings((prev) => [...prev, ...newRankings]);
      setFetchedCount((prev) => prev + newRankings.length);
      setTotalRecords(totalRecords);

      return newRankings.length > 0; // Return true if there's more data
    } catch (error) {
      console.error("Error fetching rankings:", error);
      return false;
    }
  };

  // Fetch data incrementally until all records are retrieved
  useEffect(() => {
    const fetchAllData = async () => {
      let hasMore = true;

      while (hasMore) {
        hasMore = await fetchRankings(pageRef.current);
        pageRef.current++; // Increment ref instead of state

        if (!hasMore || fetchedCount + limit >= (totalRecords ?? Infinity)) break;
      }

      setLoading(false); // Stop showing loading message when done
    };

    fetchAllData();
  }, []); // ✅ Runs **only once** on mount

  return (
    <main>
      <div className="mx-auto max-w-screen-md">
        <h1 className="text-center text-6xl my-8">UGC Analyst</h1>

        {/* Loading message with fetched count */}
        {loading && (
          <div className='flex justify-center items-center gap-6 text-4xl'>
            <p>Fetching data... {totalRecords ? `(${fetchedCount} / ${totalRecords})` : ''}</p>
            <svg 
              className='animate-spin'
              xmlns="http://www.w3.org/2000/svg" 
              width="1em" 
              height="1em" 
              viewBox="0 0 16 16">
              <path 
                fill="currentColor" 
                d="M2.501 8a5.5 5.5 0 1 1 5.5 5.5A.75.75 0 0 0 8 15a7 7 0 1 0-7-7a.75.75 0 0 0 1.501 0">
              </path>
            </svg>
          </div>
        )}

        {/* Once data is fully loaded, display the content */}
        {!loading && rankings.length > 0 && <AssetList rankingsList={rankings} />}
      </div>
    </main>
  );
};

export default HomePage;