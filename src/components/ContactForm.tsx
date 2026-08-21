import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import { Button } from "@mui/material";
import { useState } from "react";

export default function ContactForm() {
  const [userName, setUserName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;

    if (id === "name") {
      setUserName(value);
    } else if (id === "phone-number") {
      setPhoneNumber(value);
    }
  };

  return (
    <>
      <div>
        <h2>연락처 추가</h2>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            id="name"
            label="이름"
            variant="outlined"
            value={userName}
            onChange={handleChange}
          />
          <TextField
            id="phone-number"
            label="전화번호"
            variant="outlined"
            value={phoneNumber}
            onChange={handleChange}
          />
          <Button variant="contained" color="primary">
            추가
          </Button>
        </Box>
      </div>
    </>
  );
}
