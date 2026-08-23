import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import { Button } from "@mui/material";
import { useState } from "react";
import { usePhoneBookStore } from "../stores/usePhoneBook";

const fields = [
  { id: "name", label: "이름" },
  { id: "subName", label: "별명" },
  { id: "phoneNumber", label: "전화번호" },
  { id: "email", label: "이메일" },
  { id: "address", label: "주소" },
  { id: "note", label: "메모" },
] as const;

const emptyContact = {
  name: "",
  subName: "",
  phoneNumber: "",
  email: "",
  address: "",
  note: "",
  isFavorite: false,
};

export default function ContactForm() {
  const [contact, setContact] = useState(emptyContact);
  const addPhoneBook = usePhoneBookStore((s) => s.addPhoneBook);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setContact({ ...contact, [id]: value });
  };

  const handleAdd = () => {
    addPhoneBook(
      {
        ...contact,
        id: crypto.randomUUID(),
      },
      crypto.randomUUID(),
    );
    setContact(emptyContact);
  };

  return (
    <section className="phone-card">
      <h2 className="phone-card-title">연락처 추가</h2>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.75 }}>
        {fields.map((field) => (
          <TextField
            key={field.id}
            id={field.id}
            label={field.label}
            variant="outlined"
            size="small"
            value={contact[field.id]}
            onChange={handleChange}
          />
        ))}
        <Button variant="contained" onClick={handleAdd} sx={{ mt: 0.5, py: 1.1 }}>
          추가
        </Button>
      </Box>
    </section>
  );
}
