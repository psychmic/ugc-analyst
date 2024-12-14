'use client'

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const DateInput = ({ 
  dates, 
  selectedDate, 
  onDateChange 
}: { 
  dates: string[], 
  selectedDate: Date | null, 
  onDateChange: React.Dispatch<React.SetStateAction<Date | null>> 
}) => {
  const handleOnChange = (date: Date | null) => {
    if (!date) onDateChange(new Date(dates[dates.length - 1]));
    else onDateChange(date);
  };

  return (
    <div>
      <DatePicker
        selected={selectedDate}
        onChange={handleOnChange}
        includeDates={dates.map(date => new Date(date))}
        className="bg-stone-800 p-2 rounded-xl max-w-full"
      />
    </div>
  );
};

export default DateInput;