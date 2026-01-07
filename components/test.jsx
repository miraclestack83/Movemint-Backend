'use client'
import React, { useState } from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import { Typography, Grid, IconButton } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';


export const DateSelector = () => {
  const [selectedDate, setSelectedDate] = useState(dayjs());

  const handleDateChange = (newDate) => {
    setSelectedDate(newDate);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
    <DatePicker
      variant="inline"
      openTo="date"
      value={selectedDate}
      onChange={handleDateChange}
      sx={{
        '& .MuiInputAdornment-root': {
          position: 'absolute',
          left: 0,
        },
        '& .MuiInputBase-input': {
      display: 'flex',
      justifyContent: 'center',
      marginLeft: 24, // adjust this value to match the width of the icon
    },
      }}

    />
  </LocalizationProvider>

  );
};