import {
  Avatar,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { useState } from "react";
import { usePhoneBookStore, type Contact } from "../stores/usePhoneBook";

const fields = [
  { id: "name", label: "이름" },
  { id: "subName", label: "별명" },
  { id: "phoneNumber", label: "전화번호" },
  { id: "email", label: "이메일" },
  { id: "address", label: "주소" },
  { id: "note", label: "메모" },
] as const;

export default function ContactEdit({
  contact,
  open,
  onClose,
}: {
  contact: Contact;
  open: boolean;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState<Contact>(contact);
  const updatePhoneBook = usePhoneBookStore((s) => s.updatePhoneBook);

  const handleUpdate = () => {
    updatePhoneBook(draft, contact.id);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        <div className="contact-edit-header">
          <Avatar sx={{ bgcolor: "#293c57", width: 48, height: 48 }}>
            {draft.name.charAt(0) || "?"}
          </Avatar>
          <div>
            <h2>연락처 수정</h2>
          </div>
        </div>
      </DialogTitle>
      <DialogContent>
        <div className="contact-edit-form">
          {fields.map((field) => (
            <TextField
              key={field.id}
              label={field.label}
              size="small"
              value={draft[field.id] ?? ""}
              onChange={(e) =>
                setDraft({ ...draft, [field.id]: e.target.value })
              }
            />
          ))}
        </div>
      </DialogContent>
      <DialogActions className="contact-edit-actions">
        <Button onClick={onClose}>취소</Button>
        <Button variant="contained" onClick={handleUpdate}>
          저장
        </Button>
      </DialogActions>
    </Dialog>
  );
}
