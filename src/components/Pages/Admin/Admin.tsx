import { useParams } from "react-router-dom";
import { contacts } from "./../Home/Contacts/ContactsPage";
import PersonSearchIcon from '@mui/icons-material/PersonSearch';
import Face3Icon from '@mui/icons-material/Face3';
import FaceIcon from '@mui/icons-material/Face';
import HomeHeader from "../Home/Header/HomeHeader";
import "./Admin.css"


function Admin() {
  const { phone } = useParams();

  const contact = contacts.find(cont => cont.phone === "+" + phone);

  if (!contact) return <p>Контакт не знайдено</p>;
  return (
    <div className="adminPage">
      <HomeHeader />
      <div className="contactInfo">
        <div className="mail">
          <h3 className="mailTitle">Mail History :</h3>
          <Face3Icon color="secondary" />
          <p className="dialogue"> - Hi! {contact.firstName}.</p>
          <FaceIcon color="success" />
          <p className="dialogue"> - Hi! Anna.</p>
          <Face3Icon color="secondary" />
          <p className="dialogue"> - It is your phone number? {contact.phone}</p>
        </div>
        <div className="info">
          <PersonSearchIcon sx={{ fontSize: 100 }} />
          <h2>{contact.firstName}</h2>
          <h2>{contact.lastName}</h2>
          <p>Стать: {contact.gender}</p>
          <p>Телефон: {contact.phone}</p>
        </div>
      </div>
    </div>
  );
}
export default Admin;