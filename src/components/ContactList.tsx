import { useState } from "react";
import { Link } from "react-router-dom";
import { usePhoneBookStore } from "../stores/usePhoneBook";
import Avatar from "@mui/material/Avatar";
import { TextField, Button, Modal } from "@mui/material";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import SearchIcon from "@mui/icons-material/Search";
import EmailIcon from "@mui/icons-material/Email";
import RoomIcon from "@mui/icons-material/Room";
import NotesIcon from "@mui/icons-material/Notes";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import EditIcon from "@mui/icons-material/Edit";
import ContactEdit from "./ContactEdit";

export default function ContactList() {
  const { phoneBook, updatePhoneBook, deletePhoneBook } = usePhoneBookStore();

  console.log(phoneBook);
  const [search, setSearch] = useState("");
  const [editOpen, setEditOpen] = useState(false);

  const onSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);

    console.log(search);
  };

  return (
    <>
      <div className="contact-list">
        <h2 className="contact-list-title">연락처 목록</h2>
        <div className="contact-list-search">
          <TextField
            id="search"
            label="검색"
            variant="outlined"
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": { borderColor: "#E0E3E7" },
                "&:hover fieldset": { borderColor: "#B2BAC2" },
                "&.Mui-focused fieldset": { borderColor: "#6F7E8C" },
              },
            }}
          />
          <Button variant="contained" onClick={() => onSearch}>
            <SearchIcon />
          </Button>
        </div>
        <ul className="contact-list-items">
          {phoneBook.map((contact) => {
            const {
              id,
              name,
              subName,
              phoneNumber,
              email,
              address,
              note,
              isFavorite,
            } = contact;
            return (
              <li key={id} className="contact-list-item">
                <div className="contact-list-item-name">
                  <div>
                    <Avatar>{name.charAt(0)}</Avatar>
                    <h3>{name}</h3>
                  </div>
                  <Button
                    onClick={() =>
                      updatePhoneBook(
                        { ...contact, isFavorite: !isFavorite },
                        id,
                      )
                    }
                  >
                    {isFavorite ? <StarIcon /> : <StarBorderIcon />}
                  </Button>
                </div>
                <div>
                  <Button variant="contained" onClick={() => setEditOpen(true)}>
                    <EditIcon />
                  </Button>
                  <Modal
                    open={editOpen}
                    onClose={() => setEditOpen(false)}
                    aria-labelledby="modal-modal-title"
                    aria-describedby="modal-modal-description"
                  >
                    <ContactEdit contact={contact} setEditOpen={setEditOpen} />
                  </Modal>

                  <Button onClick={() => deletePhoneBook(id)}>
                    <PersonRemoveIcon />
                  </Button>
                </div>

                <ol className="contact-list-item-details">
                  {subName && (
                    <li className="contact-list-item-detail">
                      <FavoriteIcon />
                      <div>{subName}</div>
                    </li>
                  )}
                  {phoneNumber && (
                    <li className="contact-list-item-detail">
                      <PhoneAndroidIcon />
                      <Link to={`tel:${phoneNumber}`} target="_blank">
                        {phoneNumber}
                      </Link>
                    </li>
                  )}
                  {email && (
                    <li className="contact-list-item-detail">
                      <EmailIcon />
                      <Link
                        to={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {email}
                      </Link>
                    </li>
                  )}
                  {address && (
                    <li className="contact-list-item-detail">
                      <RoomIcon />
                      <Link
                        to={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                        target="_blank"
                      >
                        {address}
                      </Link>
                    </li>
                  )}
                  {note && (
                    <li className="contact-list-item-detail">
                      <NotesIcon />
                      <div>{note}</div>
                    </li>
                  )}
                </ol>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
