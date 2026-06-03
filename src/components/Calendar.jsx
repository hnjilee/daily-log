import { useState } from 'react';
import dayjs from '../lib/dayjs';
import { MdArrowBackIos, MdArrowForwardIos } from 'react-icons/md';
import { LOG_DATE_FORMAT } from '../constants/date';

const WEEK_DAYS = ['일', '월', '화', '수', '목', '금', '토'];

export default function Calendar({ validDates, selectedDate, onClickDate }) {
  const [displayedDate, setDisplayedDate] = useState(dayjs());

  const calendarWeeks = getCalendarWeeks(displayedDate);

  const moveMonth = amount =>
    setDisplayedDate(prev => prev.add(amount, 'month'));

  return (
    <div className='calendar-container'>
      <header className='calendar-header'>
        <button onClick={() => moveMonth(-1)}>
          <MdArrowBackIos />
        </button>
        <span onClick={() => setDisplayedDate(dayjs())}>
          {displayedDate.format('M')}월
        </span>
        <button onClick={() => moveMonth(1)}>
          <MdArrowForwardIos />
        </button>
      </header>
      <main className='calendar-main'>
        <div className='week weekdays'>
          {WEEK_DAYS.map((day, i) => (
            <div key={day} className={i === 0 ? 'sun' : ''}>
              {day}
            </div>
          ))}
        </div>
        {calendarWeeks.map(week => (
          <div key={week} className='week'>
            {week.map((date, i) => {
              const dateKey = date.format(LOG_DATE_FORMAT);

              const isNotThisMonth =
                date.format('MM') !== displayedDate.format('MM')
                  ? 'notThisMonth'
                  : '';
              const isValid = validDates.includes(dateKey) ? 'valid' : '';
              const isSelected = selectedDate === dateKey ? 'selected' : '';
              return (
                <div
                  key={`${week}_${i}`}
                  onClick={() => onClickDate(dateKey)}
                  className={`date ${isNotThisMonth} ${isValid} ${isSelected}  ${i === 0 ? 'sun' : ''}`}
                >
                  {date.format('D')}
                </div>
              );
            })}
          </div>
        ))}
      </main>
    </div>
  );
}

function getCalendarWeeks(displayedDate) {
  const startWeek = displayedDate.startOf('month').week();
  const endWeek =
    displayedDate.endOf('month').week() === 1
      ? 53
      : displayedDate.endOf('month').week();

  return Array.from(
    { length: endWeek - startWeek + 1 },
    (_, i) => startWeek + i,
  ).map(week =>
    Array(7)
      .fill(0)
      .map((_, i) => displayedDate.week(week).startOf('week').add(i, 'day')),
  );
}
