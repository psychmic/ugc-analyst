'use client';

const LocalTime = ({ date }: { date: Date }) => {
  return <>{date.toLocaleString()}</>
}

export default LocalTime;