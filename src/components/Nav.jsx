import React from "react";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  InputBase,
  Button,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

export default function Nav() {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: "#fff",
        color: "#222",
        paddingY: 1,
        borderBottom: "1px solid #e5e5e5",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 4,
        }}
      >
        <Box
          sx={{
            fontSize: "22px",
            fontWeight: "700",
            color: "#2c8b43",
            cursor: "pointer",
          }}
        >
          SEEDRA
        </Box>

        <Box sx={{ display: "flex", gap: 3, flexGrow: 1 }}>
          <Button color="inherit">ALL PRODUCTS</Button>
          <Button color="inherit">ABOUT SEEDRA</Button>
          <Button color="inherit">OUR BLOG</Button>
          <Button color="inherit">CONTACTS</Button>
        </Box>

        <Box
          sx={{
            background: "#f7f7f7",
            borderRadius: "30px",
            paddingX: 2,
            display: "flex",
            alignItems: "center",
            width: 230,
          }}
        >
          <SearchIcon sx={{ color: "#777" }} />
          <InputBase placeholder="Search" sx={{ marginLeft: 1, flex: 1 }} />
        </Box>

        <IconButton color="success">
          <FavoriteBorderIcon />
        </IconButton>

        <IconButton color="success">
          <ShoppingCartOutlinedIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
