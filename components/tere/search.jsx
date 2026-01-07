'use client'
import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Menu, MenuItem, Avatar, TextField, Badge } from '@mui/material';
import { MoreVert as MoreVertIcon, Search as SearchIcon, Notifications, Favorite } from '@mui/icons-material';

const SearchComponent = () => {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className="w-full text-white">
      <div className="flex items-center justify-between bg-gray-800 gap-4">
        <div className="flex items-center mx-6">
          <TextField
            variant="outlined"
            placeholder="Search"
            InputProps={{
              className: "text-white",
              style: {
                borderColor: "white",
                borderRadius: "200px"
              }
            }}
            sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "white"
              },
              "& .MuiOutlinedInput-root": {
                borderRadius: "20px"
              },
              width: '400px' // Set the width to 400px
            }}
            className="ml-2"
          />
        </div>
        <div className="flex gap-3 items-center">
        <IconButton className='pl-2' color="inherit" onClick={handleMenuOpen}>
            <Badge badgeContent={4} color="secondary">
              <Notifications />
            </Badge>
          </IconButton>
          <Avatar alt="User Profile" src="avatar.png" style={{ marginRight: '16px' }} />
          <div style={{ flexGrow: 1 }}>
            <Typography variant="h6" style={{ fontSize: '2vw' }}>Moni Roy</Typography>
            <Typography variant="subtitle1" style={{ fontSize: '1vw', }}>Mover</Typography>
          </div>
          <IconButton edge="end" color="inherit" onClick={handleMenuOpen}>
            <MoreVertIcon />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
            <MenuItem onClick={handleMenuClose}>Settings</MenuItem>
            <MenuItem onClick={handleMenuClose}>Logout</MenuItem>
          </Menu>
        </div>
      </div>
    </div>
  );
};

export default SearchComponent;
