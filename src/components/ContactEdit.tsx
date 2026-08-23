import { Button, TextField } from "@mui/material";
import type { Contact } from "../stores/usePhoneBook";
import { useState } from "react";
import { usePhoneBookStore } from "../stores/usePhoneBook";

export default function ContactEdit({
  contact,
  setEditOpen,
}: {
  contact: Contact;
  setEditOpen: (open: boolean) => void;
}) {
  const [editContact, setEditContact] = useState<Contact>(contact);

  const { updatePhoneBook } = usePhoneBookStore();

  const handleUpdate = () => {
    updatePhoneBook(editContact, contact.id);
    setEditOpen(false);
  };

  return (
    <>
      <div>
        <h2>연락처 수정</h2>
        <form>
          <TextField
            label="이름"
            value={editContact.name}
            onChange={(e) =>
              setEditContact({ ...contact, name: e.target.value })
            }
          />
          <TextField
            label="별명"
            value={editContact.subName}
            onChange={(e) =>
              setEditContact({ ...contact, subName: e.target.value })
            }
          />
          <TextField
            label="전화번호"
            value={editContact.phoneNumber}
            onChange={(e) =>
              setEditContact({ ...contact, phoneNumber: e.target.value })
            }
          />
          <TextField
            label="이메일"
            value={editContact.email}
            onChange={(e) =>
              setEditContact({ ...contact, email: e.target.value })
            }
          />
          <TextField
            label="주소"
            value={editContact.address}
            onChange={(e) =>
              setEditContact({ ...contact, address: e.target.value })
            }
          />
          <TextField
            label="메모"
            value={editContact.note}
            onChange={(e) =>
              setEditContact({ ...contact, note: e.target.value })
            }
          />
          <Button onClick={() => setEditOpen(false)}>취소</Button>
          <Button variant="contained" onClick={handleUpdate}>
            수정
          </Button>
        </form>
      </div>
    </>
  );
}
