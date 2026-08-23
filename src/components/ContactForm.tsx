import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import { Button } from "@mui/material";
import { useState } from "react";
import { usePhoneBookStore } from "../stores/usePhoneBook";

export default function ContactForm() {
  const fields = [
    { id: "name", label: "이름" },
    { id: "subName", label: "별명" },
    { id: "phoneNumber", label: "전화번호" },
    { id: "email", label: "이메일" },
    { id: "address", label: "주소" },
    { id: "note", label: "메모" },
  ];

  const [contact, setContact] = useState({
    name: "",
    subName: "",
    phoneNumber: "",
    email: "",
    address: "",
    note: "",
    isFavorite: false,
  });

  const { addPhoneBook } = usePhoneBookStore();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setContact({ ...contact, [id]: value });
  };

  const handleAdd = () => {
    addPhoneBook(
      {
        id: crypto.randomUUID(),
        name: contact.name,
        subName: contact.subName,
        email: contact.email,
        phoneNumber: contact.phoneNumber,
        address: contact.address,
        note: contact.note,
        isFavorite: contact.isFavorite,
      },
      crypto.randomUUID(),
    );
    setContact({
      name: "",
      subName: "",
      phoneNumber: "",
      email: "",
      address: "",
      note: "",
      isFavorite: false,
    });
  };

  return (
    <>
      <div>
        <h2>연락처 추가</h2>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {fields.map((field) => (
            <TextField
              key={field.id}
              id={field.id}
              label={field.label}
              variant="outlined"
              value={contact[field.id as keyof typeof contact]}
              onChange={handleChange}
            />
          ))}
          <Button variant="contained" color="primary" onClick={handleAdd}>
            추가
          </Button>
        </Box>
      </div>
    </>
  );
}
