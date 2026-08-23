import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: { main: "#293c57" },
    secondary: { main: "#5b8fb9" },
    background: { default: "#e8f1f8", paper: "#ffffff" },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Segoe UI", Pretendard, sans-serif',
    h1: { fontSize: "1.75rem", fontWeight: 700, color: "#293c57" },
    h2: { fontSize: "1.05rem", fontWeight: 700, color: "#293c57" },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: "none", fontWeight: 600, borderRadius: 10 },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#fff",
          "& fieldset": { borderColor: "#d5dee8" },
          "&:hover fieldset": { borderColor: "#8aa4c0" },
          "&.Mui-focused fieldset": { borderColor: "#293c57" },
        },
      },
    },
  },
});
