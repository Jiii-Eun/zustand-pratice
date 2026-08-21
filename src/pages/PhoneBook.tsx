import ContactForm from "../components/ContactForm";
import ContactList from "../components/ContactList";
import Grid from "@mui/material/Grid";

export default function PhoneBook() {
  return (
    <>
      <div>
        <h1>연락처</h1>
        <div>
          <Grid container spacing={2}>
            <Grid size={6}>
              <ContactForm />
            </Grid>
            <Grid size={6}>
              <ContactList />
            </Grid>
          </Grid>
        </div>
      </div>
    </>
  );
}
