import React, { useState } from 'react';
import Calendar from 'react-calendar';

const BookingCalendar: React.FC = () => {
  const [date, setDate] = useState<Date | Date[]>(new Date());

  const availableDates: string[] = [
    '2025-08-06',
    '2025-08-07',
    '2025-08-10',
  ];

  const isDateAvailable = (date: Date): boolean => {
    const formatted = date.toISOString().split('T')[0];
    return availableDates.includes(formatted);
  };

  return (
    <div className="p-4">
      <Calendar
        onChange={setDate}
        value={date}
        tileClassName={({ date }) =>
          isDateAvailable(date) ? 'bg-green-200' : ''
        }
      />
      <p className="mt-4">
        Selected date: <strong>{(date instanceof Date) ? date.toDateString() : ''}</strong>
      </p>
    </div>
  );
};

export default BookingCalendar;
