import React, { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Select,
  MenuItem,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Skeleton,
  Button,
  Rating,
  Dialog,
  DialogContent,
  DialogTitle,
  Paper,
  Avatar,
} from "@mui/material";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import photo from "../assets/photo.svg";
import i2 from "../assets/i2.svg";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setFiltered(data.products);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let result = products;
    if (search.trim() !== "") {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (category !== "all") {
      result = result.filter((p) => p.category === category);
    }
    setFiltered(result);
  }, [search, category, products]);

  const categories = [
    "all",
    "smartphones",
    "laptops",
    "fragrances",
    "skincare",
    "groceries",
  ];

  const handleOpen = (product) => {
    setSelected(product);
    setOpen(true);
  };

  return (
    <Box sx={{ p: { xs: 2, md: 6 }, bgcolor: "#f9f9f9" }}>
      <Paper
        elevation={3}
        sx={{
          borderRadius: 4,
          p: { xs: 4, md: 6 },
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          mb: 6,
          background: "linear-gradient(110deg, #e6f7e7 0%, #d0f0c0 100%)",
          boxShadow: "0px 20px 50px rgba(0,0,0,0.08)",
        }}
      >
        <Box sx={{ flex: 1, mb: { xs: 4, md: 0 } }}>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
            SEEDRA Basil Seeds for <br /> Indoor and Outdoor Planting
          </Typography>
          <Typography sx={{ color: "#555", mb: 3, maxWidth: 500 }}>
            Be sure of our quality – the freshest batches of this season.
            Non-GMO. Heirloom – our seeds were tested and have the best
            germination ratings.
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
            <LocalFireDepartmentIcon sx={{ color: "red", fontSize: 28 }} />
            <Typography variant="h4" sx={{ fontWeight: 800 }}>
              $12.56
            </Typography>
            <Typography
              sx={{
                textDecoration: "line-through",
                color: "#888",
                fontWeight: 500,
              }}
            >
              $15.56
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            <Button
              variant="contained"
              sx={{
                background: "#2c8b43",
                px: 5,
                py: 1.5,
                borderRadius: 3,
                ":hover": { background: "#26743a" },
              }}
            >
              Add to cart
            </Button>
            <Button
              variant="outlined"
              sx={{
                px: 5,
                py: 1.5,
                borderRadius: 3,
                borderColor: "#cfcfcf",
                ":hover": { borderColor: "#2c8b43" },
              }}
            >
              Discover
            </Button>
          </Box>
        </Box>
        <Box sx={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
          <img
            src={photo}
            alt="seed"
            style={{ width: 350, transform: "translateY(15px)" }}
          />
        </Box>
      </Paper>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 3,
          mb: 5,
          justifyContent: "space-between",
        }}
      >
        <TextField
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            flex: 1,
            bgcolor: "#fff",
            borderRadius: 3,
            boxShadow: "0px 4px 15px rgba(0,0,0,0.05)",
            "& .MuiOutlinedInput-root": {
              borderRadius: 3,
              "& fieldset": { borderColor: "#ddd" },
              "&:hover fieldset": { borderColor: "#2c8b43" },
              "&.Mui-focused fieldset": { borderColor: "#2c8b43" },
            },
            input: { px: 2.5, py: 1.5 },
          }}
        />
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          sx={{
            minWidth: 180,
            bgcolor: "#fff",
            borderRadius: 3,
            boxShadow: "0px 4px 15px rgba(0,0,0,0.05)",
            "& .MuiSelect-select": { px: 2.5, py: 1.5 },
            "& fieldset": { border: "none" },
          }}
        >
          {categories.map((c) => (
            <MenuItem
              key={c}
              value={c}
              sx={{
                fontWeight: category === c ? 700 : 400,
                color: category === c ? "#2c8b43" : "#333",
              }}
            >
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </MenuItem>
          ))}
        </Select>
      </Box>

      <Grid container spacing={4} sx={{ mb: 10 }}>
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <Grid item xs={12} sm={6} md={3} key={i}>
                <Skeleton
                  variant="rectangular"
                  height={300}
                  sx={{ borderRadius: 3, mb: 1 }}
                />
                <Skeleton width="70%" />
                <Skeleton width="50%" />
              </Grid>
            ))
          : filtered.map((p) => (
              <Grid item xs={12} sm={6} md={3} key={p.id}>
                <Card
                  sx={{
                    width: "100%",
                    height: 380,
                    borderRadius: 3,
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    transition: "0.3s",
                    ":hover": {
                      transform: "translateY(-5px)",
                      boxShadow: "0px 10px 25px rgba(0,0,0,0.15)",
                    },
                  }}
                  onClick={() => handleOpen(p)}
                >
                  <CardMedia
                    component="img"
                    image={p.thumbnail}
                    sx={{
                      height: 180,
                      objectFit: "cover",
                      borderTopLeftRadius: 12,
                      borderTopRightRadius: 12,
                    }}
                  />
                  <CardContent
                    sx={{
                      flexGrow: 1,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                        {p.title}
                      </Typography>
                      <Rating value={p.rating} precision={0.1} readOnly />
                    </Box>
                    <Box>
                      <Typography sx={{ mt: 1, fontWeight: 700, fontSize: 18 }}>
                        ${p.price}
                      </Typography>
                      <Button
                        variant="contained"
                        fullWidth
                        sx={{ mt: 2, borderRadius: 2 }}
                      >
                        View Detail
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
      </Grid>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        {selected && (
          <>
            <DialogTitle>{selected.title}</DialogTitle>
            <DialogContent>
              <img
                src={selected.thumbnail}
                alt=""
                style={{ width: "100%", borderRadius: 10, marginBottom: 20 }}
              />
              <Rating value={selected.rating} readOnly sx={{ mb: 2 }} />
              <Typography>{selected.description}</Typography>
              <Typography sx={{ mt: 3, fontSize: 28, fontWeight: 700 }}>
                ${selected.price}
              </Typography>
            </DialogContent>
          </>
        )}
      </Dialog>

      <Box sx={{ mt: 12 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 6 }}>
          Our blog.
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} md={6} lg={5}>
            <Paper
              elevation={3}
              sx={{
                borderRadius: 4,
                overflow: "hidden",
                transition: "0.3s",
                ":hover": {
                  transform: "translateY(-5px)",
                  boxShadow: "0px 15px 30px rgba(0,0,0,0.2)",
                },
              }}
            >
              <Box sx={{ height: 320, position: "relative" }}>
                <img
                  src={i2}
                  alt="spinach"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </Box>
              <Box sx={{ p: 5 }}>
                <Typography
                  sx={{
                    color: "#888",
                    fontSize: 14,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mb: 1,
                  }}
                >
                  <AccessTimeIcon fontSize="small" /> 12.09.2021
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: "1.6rem", mb: 2 }}>
                  How to plant spinach correctly in winter
                </Typography>
                <Button
                  variant="text"
                  sx={{ color: "#2c8b43", fontWeight: 600, p: 0 }}
                >
                  Read →
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Box>

      <Box sx={{ mt: 14, mb: 10 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 800, textAlign: "center", mb: 6 }}
        >
          What our clients say
        </Typography>
        <Grid container spacing={4}>
          {[1, 2].map((_, i) => (
            <Grid item xs={12} md={6} key={i}>
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  border: "none",
                  boxShadow: "0px 15px 35px rgba(0,0,0,0.1)",
                }}
              >
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}
                >
                  <Avatar sx={{ width: 50, height: 50 }} />
                  <Box>
                    <Typography sx={{ fontWeight: 700 }}>
                      Carlo Samanteros-Diego
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: "#888" }}>
                      12.09.2022
                    </Typography>
                  </Box>
                </Box>
                <Rating value={5} size="small" readOnly sx={{ mb: 2 }} />
                <Typography sx={{ color: "#555" }}>
                  SEEDRA Spinach Seeds – contains 600 seeds in 2 Packs… the best
                  germination ratings.
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
