'use client';

const LocalTime = ({ date }: { date: Date }) => {
  return <>{new Date(date).toLocaleString()}</>
}

export default LocalTime;