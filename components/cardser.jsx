import * as React from "react";
import { Card as tres } from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import { makeStyles } from "@mui/styles";

const useStyles = makeStyles({
  imageContainer: {
    position: "relative",
    overflow: "hidden",
    borderRadius: "10px"
  },
  image: {
    width: "420px",
    height: "453px",
    objectFit: "cover",
  },
  textOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    height: "30%",
    padding: "10px",
    backgroundColor: "white",
    color: "#fff",
    textAlign: "center",
    borderRadius: "0 0 10px 10px",
  },
  text: {
    fontSize: "18px",
    color: "#333",
    textAlign: "center",
  },
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
  },

});

export default function CardDemo() {
  const classes = useStyles();

  return (
    <div style={{ position: 'relative' }}>
        <img
        src="rectangle 14.png"
        alt="Background Image"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: -1,
        }}
      />
    <tres sx={{ 
        margin: "10px auto",  
        background: 'transparent', 
        boxShadow: 'none', }}>
      <div className={classes.container}>
      <CardContent sx={{maxWidth: "90%"}}>
        <Typography variant="h3" gutterBottom sx={{ textAlign: "center" }}>
          Card Title
        </Typography>
        <Typography variant="body1" sx={{ textAlign: "center", marginBottom: "20px" }}>
          Some text under the title.
        </Typography>
        <Grid container spacing={2} sx={{ justifyContent: "space-between" }}>
          <Grid item xs={4}>
            <Box sx={{ width: "100%", height: "auto", borderRadius: "10px" }}>
              <div className={classes.imageContainer}>
                <img src="rectangle 14.png" alt="Image" className={classes.image} />
                <div className={classes.textOverlay}>
                  <p className={classes.text}>This is some text on top of the image.</p>
                </div>
              </div>
            </Box>
          </Grid>
          <Grid item xs={4}>
            <Box sx={{ width: "100%", height: "auto", borderRadius: "10px" }}>
              <div className={classes.imageContainer}>
                <img src="rectangle 15.png" alt="Image" className={classes.image} />
                <div className={classes.textOverlay}>
                  <p className={classes.text}>This is some text on top of the image.</p>
                </div>
              </div>
            </Box>
          </Grid>
          <Grid item xs={4}>
            <Box sx={{ width: "100%", height: "auto", borderRadius: "10px" }}>
              <div className={classes.imageContainer}>
                <img src="rectangle 16.png" alt="Image" className={classes.image} />
                <div className={classes.textOverlay}>
                  <p className={classes.text}>This is some text on top of the image.</p>
                </div>
              </div>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
      </div>
    </tres>
    </div>

  );
}