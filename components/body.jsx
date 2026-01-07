"use client"
import React, { useState } from 'react';
import { Autocomplete, InputAdornment } from '@mui/material';
import { TextField } from '@mui/material';
import { Card, CardContent, Typography } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import { InputLabel } from '@material-ui/core';
import { Button } from '@mui/material';
import { makeStyles } from '@material-ui/core/styles';
const presetValues1 = [
  'Apple',
  'Banana',
  'Cherry',
  'Date',
  'Elderberry',
  'Fig',
  'Grape',
  'Honeydew',
  // Add more values to the list as needed
];
const MyIcon = () => (
  <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.89062 9.36328C2.89062 7.47728 2.89062 6.53528 3.47662 5.94928C4.06262 5.36328 5.00462 5.36328 6.89062 5.36328H18.8906C20.7766 5.36328 21.7186 5.36328 22.3046 5.94928C22.8906 6.53528 22.8906 7.47728 22.8906 9.36328C22.8906 9.83428 22.8906 10.0703 22.7446 10.2173C22.5976 10.3633 22.3606 10.3633 21.8906 10.3633H3.89062C3.41963 10.3633 3.18362 10.3633 3.03662 10.2173C2.89062 10.0703 2.89062 9.83328 2.89062 9.36328ZM2.89062 18.3633C2.89062 20.2493 2.89062 21.1913 3.47662 21.7773C4.06262 22.3633 5.00462 22.3633 6.89062 22.3633H18.8906C20.7766 22.3633 21.7186 22.3633 22.3046 21.7773C22.8906 21.1913 22.8906 20.2493 22.8906 18.3633V13.3633C22.8906 12.8923 22.8906 12.6563 22.7446 12.5093C22.5976 12.3633 22.3606 12.3633 21.8906 12.3633H3.89062C3.41963 12.3633 3.18362 12.3633 3.03662 12.5093C2.89062 12.6563 2.89062 12.8933 2.89062 13.3633V18.3633Z" fill="#A9A3B9"/>
<path d="M7.89062 3.36328V6.36328M17.8906 3.36328V6.36328" stroke="#A9A3B9" stroke-width="2" stroke-linecap="round"/>
</svg>)
const useStyles = makeStyles({
  button: {
    borderRadius: '20px',
    background: 'linear-gradient(45deg,#0D70BC 10%, #88E2E8 90%)',
    color: 'white',
    padding: '10px 20px',
    width: '100%',
  },
});
const presetValues2 = [
  'Avocado',
  'Broccoli',
  'Carrot',
  'Dragon Fruit',
  'Eggplant',
  'Fennel',
  'Ginger',
  'Horseradish',
  // Add more values to the list as needed
];
const DateSelector = () => {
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
   className='p-1'
   slots={{
    openPickerIcon: MyIcon,
  }}
  sx={{
    '& .MuiInputAdornment-root': {
      position: 'absolute',
      left: 0,
      color: '#DBD8E2', 
    },
    '& .MuiInputBase-input': {
      display: 'flex',
      justifyContent: 'center',
      marginLeft: 24,
      color: '#DBD8E2', // text color // adjust this value to match the width of the icon
    },
    '& .MuiOutlinedInput-root': {
      backgroundColor: 'transparent', // background color
    },
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: '#DBD8E2', // border color
    },
    '& .MuiSvgIcon-root': {
      color: '#FFFFFF', // set the icon color to white
    },
    width: '100%', // Add this line
    maxWidth: '100%',
    borderRadius: '10px', // Add this line
  overflow: 'hidden',
  }}
/>
  </LocalizationProvider>

  );
};
const AutocompleteSearchBar = () => {
  const [searchValue1, setSearchValue1] = useState('');
  const [searchValue2, setSearchValue2] = useState('');

  const handleSwap = () => {
    const temp = searchValue1;
    setSearchValue1(searchValue2);
    setSearchValue2(temp);
  };
  const [selectedDate, handleDateChange] = useState(dayjs());
  const formatDate = (date) => {
    return date.format('MMMM D, YYYY');
  };

  const [focused, setFocused] = useState(false);

  
  return (
    <div style={{ position: 'relative' }}>
<Autocomplete
        id="autocomplete-search-bar-2"
        className='p-1'
        freeSolo
        value={searchValue2}
        onChange={(event, newValue) => {
          setSearchValue2(newValue);
        }}
        options={presetValues2}
        renderInput={(params) => (
          <TextField
            {...params}
            label= "to"
            variant="outlined"
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <img src='/fd59d5d4-7456-488b-92f6-a04fd908e961.png'/>
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiInputLabel-root': {
      color: '#DBD8E2'},
              '& .MuiInputBase-input': {
                color: '#DBD8E2', // text color
              },
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'transparent', // background color
              },
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#DBD8E2', // border color
              },
            }}
          />
        )}
      />
<Autocomplete
        id="autocomplete-search-bar-2"
        freeSolo
         className='p-1'
        value={searchValue1}
        onChange={(event, newValue) => {
          setSearchValue1(newValue);
        }}
        options={presetValues1}
        renderInput={(params) => (
          <TextField
            {...params}
            label= "from"
            variant="outlined"
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <img src='/flight 2.png'/>
                </InputAdornment>
              ),
            }}
             sx={{
              '& .MuiInputLabel-root': {
      color: '#DBD8E2'},
              '& .MuiInputBase-input': {
                color: '#DBD8E2', // text color
              },
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'transparent', // background color
              },
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#DBD8E2', // border color
              },
            }}
          />
        )}
      />
    
      <button style={{
          position: 'absolute',
          top: '50%',
          transform: 'translateY(-50%)',
          right: '0', // adjust this value to overlap the button on the border
          zIndex: 1,
        }}
 onClick={handleSwap}>
        <img src='/swap.png'/>
      </button>
     
    </div>
  );
};


const CenteredCards = () => {
  const classes = useStyles();

    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
         
        }}
      >
        <Card className='' sx={{ backgroundColor : "black",
          maxWidth: 1242,
          width: '100%',
          padding: 2,
          '&.MuiCard-root': {
    padding: 0, // remove padding from MUI Card
  },
  borderRadius: '20px', // Add this line
  overflow: 'hidden',
 }}>
          <CardContent>
           
            <AutocompleteSearchBar/>
            <DateSelector/>
            <Button
  variant="contained"
  className='p-1'
  sx={{
    borderRadius: 20,
    background: 'linear-gradient(45deg, #0D70BC 10%, #88E2E8 90%)',
    color: 'white',
    padding: '10px 20px',
    width: '100%',
  }}
>
  Click me!
</Button>
          </CardContent>
        </Card>
      </div>
    );

}
export const CenteredCard = () => {
  const classes = useStyles();

    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
        }}
      >
        <Card className='' sx={{ backgroundColor : "transparent",
          Width: 1242,
          padding: 2,
          '&.MuiCard-root': {
    padding: 0, // remove padding from MUI Card
  },
  borderRadius: '20px', // Add this line
  overflow: 'hidden',
 }}>
          <CardContent>
          <Typography 
          variant="h5" 
          component="h2"
          sx={{ color: 'white',
            fontFamily: "'Luckiest Guy', cursive" 
            
           }}>
          Moving People and Making The World A Smaller Place.
      </Typography>
           < CenteredCards/>
           <Typography
           sx={{
            color: 'white',
            fontFamily: 'cursus'
           }}
           >
           Join us at Movemint and experience the ease of moving with a touch of minty freshness. Because when we move together, we make the world a smaller, more accessible place.
           </Typography>
          </CardContent>
        </Card>
      </div>
    );

}