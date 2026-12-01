import React, { useState } from "react";
import { flats, Flat } from "../data/data";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  TextField,
  MenuItem,
  Box,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import "../App.css";

interface Course {
  title: string;
}

const uniqueCities = Array.from(new Set(flats.map((f) => f.city)));

const MainContentComponent = () => {
  const [city, setCity] = useState("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");
  const [hasAC, setHasAC] = useState(false);

  const filteredFlats = flats.filter(
    (flat) =>
      (city === "" || flat.city === city) &&
      (maxPrice === "" || flat.price <= maxPrice) &&
      (!hasAC || flat.hasAC)
  );

  const courses: Course[] = [
    { title: "JavaScript" },
    { title: "TypeScript" },
    { title: "Angular" },
    { title: "React" },
  ];
  return (
    <div id="mainContent">
      
      <Box sx={{ p: 2 }}>
        <Typography variant="h4" gutterBottom>
          Available Flats
        </Typography>
        <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
          <TextField
            select
            label="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            sx={{ minWidth: 120 }}
          >
            <MenuItem value="">All</MenuItem>
            {uniqueCities.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Max Price"
            type="number"
            value={maxPrice}
            onChange={(e) =>
              setMaxPrice(e.target.value ? Number(e.target.value) : "")
            }
            sx={{ minWidth: 120 }}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={hasAC}
                onChange={(e) => setHasAC(e.target.checked)}
              />
            }
            label="Has A/C"
          />
        </Box>
        <Grid container spacing={2}>
          {filteredFlats.map((flat) => (
            <Grid key={flat.id}>
              <Card>
                <CardMedia
                  component="img"
                  height="160"
                  image={flat.image}
                  alt={flat.city}
                />
                <CardContent>
                  <Typography variant="h6">{flat.city}</Typography>
                  <Typography variant="body2">{flat.address}</Typography>
                  <Typography variant="body2">
                    Price: ${flat.price}
                  </Typography>
                  <Typography variant="body2">
                    Year Built: {flat.yearBuilt}
                  </Typography>
                  <Typography variant="body2">
                    Contact: {flat.contactName} ({flat.contactEmail})
                  </Typography>
                  {flat.hasAC && (
                    <Typography variant="body2" color="primary">
                      Has A/C
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        {filteredFlats.length === 0 && (
          <Typography sx={{ m: 2 }}>No flats match your filters.</Typography>
        )}
      </Box>
    </div>
  );
};

export default MainContentComponent;
