import React from "react";
import { Card, CardContent, Typography, Grid, Avatar } from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import PersonIcon from "@mui/icons-material/Person";

const CustomCard = () => (
  <Card style={{ backgroundColor: "black",borderRadius: 16,  color: "#fff", margin: "8px" }}>
    <CardContent style={{ width: "auto", height: 161, position: "relative" }}>
      <Typography variant="h6" style={{ fontSize: 16 }}>
        Closing %
      </Typography>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography style={{ fontSize: 28 }}>10.4%</Typography>
        <img
          src="icon.png"
          alt="Person Icon"
          style={{
            width: "60px",
            position: "absolute",
            top: 8,
            right: 8,
            height: "60px",
          }}
        />
      </div>
      <div style={{ display: "flex", alignItems: "center", marginTop: "8px" }}>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 6L18.29 8.29L13.41 13.17L9.41 9.17L2 16.59L3.41 18L9.41 12L13.41 16L19.71 9.71L22 12V6H16Z"
            fill="#00B69B"
          />
        </svg>

        <Typography variant="body2" style={{ marginLeft: "4px" }}>
          8.5% Up from yesterday
        </Typography>
      </div>
    </CardContent>
  </Card>
);
const CustomCard1 = () => (
  <Card style={{ backgroundColor: "black", color: "#fff",borderRadius: 16,  margin: "8px" }}>
    <CardContent style={{ width: "auto", height: 161, position: "relative" }}>
      <Typography style={{ fontSize: 16 }} variant="h6">
        Total Moves Booked
      </Typography>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography style={{ fontSize: 28 }}>413</Typography>

        <img
          src="icon1.png"
          alt="Person Icon"
          style={{
            width: "60px",
            position: "absolute",
            top: 8,
            right: 8,
            height: "60px",
          }}
        />
      </div>
      <div style={{ display: "flex", alignItems: "center", marginTop: "8px" }}>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 6L18.29 8.29L13.41 13.17L9.41 9.17L2 16.59L3.41 18L9.41 12L13.41 16L19.71 9.71L22 12V6H16Z"
            fill="#00B69B"
          />
        </svg>

        <Typography variant="body2" style={{ marginLeft: "4px" }}>
          1.3% Up from past week
        </Typography>
      </div>
    </CardContent>
  </Card>
);
const CustomCard2 = () => (
  <Card style={{ backgroundColor: "black", color: "#fff",borderRadius: 16,  margin: "8px" }}>
    <CardContent style={{ width: "auto", height: 161, position: "relative" }}>
      <Typography style={{ fontSize: 16 }} variant="h6">
        Total Revenue
      </Typography>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography style={{ fontSize: 28 }}>$58,450.84</Typography>

        <img
          src="icon2.png"
          alt="Person Icon"
          style={{
            width: "60px",
            position: "absolute",
            top: 8,
            right: 8,
            height: "60px",
          }}
        />
      </div>
      <div style={{ display: "flex", alignItems: "center", marginTop: "8px" }}>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 18L18.29 15.71L13.41 10.83L9.41 14.83L2 7.41L3.41 6L9.41 12L13.41 8L19.71 14.29L22 12V18H16Z"
            fill="#F93C65"
          />
        </svg>

        <Typography variant="body2" style={{ marginLeft: "4px" }}>
          4.3% Down from yesterday
        </Typography>
      </div>
    </CardContent>
  </Card>
);

const CustomCard3 = () => (
  <Card style={{ backgroundColor: "black", color: "#fff", margin: "8px", borderRadius: 16,  }}>
    <CardContent
      style={{
        width: "auto",
        height: 161,
        position: "relative",
        borderRadius: 16,
      }}
    >
      <Typography style={{ fontSize: 16 }} variant="h6">
        Live Opportunities
      </Typography>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography style={{ fontSize: 28 }}>105</Typography>

        <img
          src="icon3.png"
          alt="Person Icon"
          style={{
            width: "60px",
            position: "absolute",
            top: 8,
            right: 8,
            height: "60px",
          }}
        />
      </div>
      <div style={{ display: "flex", alignItems: "center", marginTop: "8px" }}>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 6L18.29 8.29L13.41 13.17L9.41 9.17L2 16.59L3.41 18L9.41 12L13.41 16L19.71 9.71L22 12V6H16Z"
            fill="#00B69B"
          />
        </svg>

        <Typography variant="body2" style={{ marginLeft: "4px" }}>
          1.8% Up from yesterday
        </Typography>
      </div>
    </CardContent>
  </Card>
);

const CardGrid = () => (
  <Grid container spacing={1}>
    <Grid item xs={12} sm={6} md={3}>
      <CustomCard />
    </Grid>
    <Grid item xs={12} sm={6} md={3}>
      <CustomCard1 />
    </Grid>
    <Grid item xs={12} sm={6} md={3}>
      <CustomCard2 />
    </Grid>
    <Grid item xs={12} sm={6} md={3}>
      <CustomCard3 />
    </Grid>
  </Grid>
);

export default CardGrid;
