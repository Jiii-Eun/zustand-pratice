import { useState } from "react";
import { usePhoneBookStore, type Contact } from "../stores/usePhoneBook";
import Avatar from "@mui/material/Avatar";
import { TextField, Button, IconButton, Tooltip } from "@mui/material";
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
import { Link } from "react-router-dom";

export default function ContactList() {
  const phoneBook = usePhoneBookStore((s) => s.phoneBook);
  const updatePhoneBook = usePhoneBookStore((s) => s.updatePhoneBook);
  const deletePhoneBook = usePhoneBookStore((s) => s.deletePhoneBook);

  const [search, setSearch] = useState("");
  const [editContact, setEditContact] = useState<Contact | null>(null);

  const keyword = search.trim().toLowerCase();
  const filtered = phoneBook.filter((contact) => {
    if (!keyword) return true;
    return [
      contact.name,
      contact.subName,
      contact.phoneNumber,
      contact.email,
      contact.address,
      contact.note,
    ].some((value) => value?.toLowerCase().includes(keyword));
  });

  return (
    <section className="phone-card contact-list">
      <h2 className="phone-card-title">연락처 목록</h2>
      <div className="contact-list-search">
        <TextField
          id="search"
          label="이름, 전화, 이메일 검색"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button variant="contained" aria-label="검색">
          <SearchIcon />
        </Button>
      </div>

      {filtered.length === 0 ? (
        <p className="contact-list-empty">
          {phoneBook.length === 0
            ? "아직 연락처가 없습니다."
            : "검색 결과가 없습니다."}
        </p>
      ) : (
        <ul className="contact-list-items">
          {filtered.map((contact) => {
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
                <div className="contact-list-item-top">
                  <div className="contact-list-item-name">
                    <Avatar
                      sx={{ bgcolor: isFavorite ? "#e6b800" : "#293c57" }}
                    >
                      {name.charAt(0)}
                    </Avatar>
                    <div>
                      <h3>{name}</h3>
                      {subName && <span>{subName}</span>}
                    </div>
                  </div>
                  <div className="contact-list-item-actions">
                    <Tooltip title={isFavorite ? "즐겨찾기 해제" : "즐겨찾기"}>
                      <IconButton
                        onClick={() =>
                          updatePhoneBook(
                            { ...contact, isFavorite: !isFavorite },
                            id,
                          )
                        }
                      >
                        {isFavorite ? (
                          <StarIcon sx={{ color: "#e6b800" }} />
                        ) : (
                          <StarBorderIcon />
                        )}
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="수정">
                      <IconButton
                        color="primary"
                        onClick={() => setEditContact({ ...contact })}
                      >
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="삭제">
                      <IconButton
                        color="error"
                        onClick={() => deletePhoneBook(id)}
                      >
                        <PersonRemoveIcon />
                      </IconButton>
                    </Tooltip>
                  </div>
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
                      <Link to={`tel:${phoneNumber}`}>{phoneNumber}</Link>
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
                        rel="noopener noreferrer"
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
      )}

      {editContact && (
        <ContactEdit
          key={editContact.id}
          contact={editContact}
          open
          onClose={() => setEditContact(null)}
        />
      )}
    </section>
  );
}
