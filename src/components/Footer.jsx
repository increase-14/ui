import React from "react";
import {
  Box,
  Container,
  Typography,
  Link,
  Stack,
  Divider,
} from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import YouTubeIcon from "@mui/icons-material/YouTube";
import LanguageIcon from "@mui/icons-material/Language";

export default function Footer() {
  return (
    <Box component="footer" sx={{ color: "#fff", py: 6 }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={6}
          justifyContent="space-between"
        >
          <Stack spacing={2} maxWidth={300}>
            <Typography variant="body2" color="grey.400">
              Build your travel itinerary with us and explore the world like
              never before.
            </Typography>
          </Stack>

          <Box>
            <Typography variant="h6" sx={{ mb: 2, fontSize: 18 }}>
              Quick Links
            </Typography>
            <Stack spacing={1}>
              {["Home", "Destinations", "Tours", "Contact"].map((item) => (
                <Link
                  key={item}
                  href="#"
                  underline="none"
                  sx={{ color: "grey.400", "&:hover": { color: "#fff" } }}
                >
                  {item}
                </Link>
              ))}
            </Stack>
          </Box>

          <Box>
            <Typography variant="h6" sx={{ mb: 2, fontSize: 18 }}>
              Follow Us
            </Typography>
            <Stack direction="row" spacing={2}>
              <Link
                href="#"
                sx={{ color: "grey.400", "&:hover": { color: "#fff" } }}
              >
                <LanguageIcon />
              </Link>
              <Link
                href="#"
                sx={{ color: "grey.400", "&:hover": { color: "#fff" } }}
              >
                <FacebookIcon />
              </Link>
              <Link
                href="#"
                sx={{ color: "grey.400", "&:hover": { color: "#fff" } }}
              >
                <InstagramIcon />
              </Link>
              <Link
                href="#"
                sx={{ color: "grey.400", "&:hover": { color: "#fff" } }}
              >
                <YouTubeIcon />
              </Link>
            </Stack>
          </Box>
        </Stack>

        <Divider sx={{ my: 4, borderColor: "grey.800" }} />

        <Typography textAlign="center" variant="body2" color="grey.500">
          © 2025 Travel.co — All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}
