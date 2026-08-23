import ContactForm from "../components/ContactForm";
import ContactList from "../components/ContactList";
import Grid from "@mui/material/Grid";

export default function PhoneBook() {
  return (
    <div className="phone-book">
      <header className="phone-book-header">
        <h1>연락처</h1>
        <p>추가하고, 검색하고, 별을 눌러 즐겨찾기를 표시하세요.</p>
      </header>
      <Grid className="phone-book-grid" container spacing={2.5}>
        <Grid size={{ xs: 12, md: 5 }}>
          <ContactForm />
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <ContactList />
        </Grid>
      </Grid>
    </div>
  );
}
