import React from 'react';
import { Box, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Paper } from '@mui/material';

const CurrentProposals = () => {
  const rows = [
    { leadName: 'John Doe', origin: 'New York', moveDate: '2024-07-01', amount: '$250.00', status: 'Approved' },
    { leadName: 'Jane Smith', origin: 'Los Angeles', moveDate: '2024-07-15', amount: '$300.00', status: 'Pending' },
    { leadName: 'Alice Johnson', origin: 'Chicago', moveDate: '2024-08-01', amount: '$200.00', status: 'Approved' },
    { leadName: 'Bob Brown', origin: 'Houston', moveDate: '2024-08-15', amount: '$250.00', status: 'Pending' },
  ];

  return (
    <Box sx={{ bgcolor: 'grey.900', p: 4, borderRadius: 2 }}>
      <Typography variant="h6" color="white" gutterBottom>
        Current Proposals
      </Typography>
      <TableContainer component={Paper} sx={{ bgcolor: 'grey.800' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ color: 'white' }}>Lead Name</TableCell>
              <TableCell sx={{ color: 'white' }}>Origin Location</TableCell>
              <TableCell sx={{ color: 'white' }}>Move Date</TableCell>
              <TableCell sx={{ color: 'white' }}>Amount</TableCell>
              <TableCell sx={{ color: 'white' }}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow key={index}>
                <TableCell sx={{ color: 'white' }}>{row.leadName}</TableCell>
                <TableCell sx={{ color: 'white' }}>{row.origin}</TableCell>
                <TableCell sx={{ color: 'white' }}>{row.moveDate}</TableCell>
                <TableCell sx={{ color: 'white' }}>{row.amount}</TableCell>
                <TableCell sx={{ color: row.status === 'Approved' ? 'green' : 'orange' }}>{row.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
        <Button variant="contained" color="primary">View All</Button>
        <Typography variant="h6" color="white">
          Total: $1000.00
        </Typography>
      </Box>
    </Box>
  );
};

export default CurrentProposals;
