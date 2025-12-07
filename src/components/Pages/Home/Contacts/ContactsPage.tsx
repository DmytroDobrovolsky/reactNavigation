import { Contacts } from "../../../../Types/Types";
import HomeHeader from "../Header/HomeHeader";
import { ContactsCards } from "./ContactsCards";
import "./ContactsPage.css"
import { useContactsPage } from "./useContactsPage";

export const contacts: Contacts = [
  {
    firstName: "Барней",
    lastName:
      "Стинсовський",
    phone: "+380956319521",
    gender: "male"
  },
  {
    firstName: "Робін",
    lastName:
      "Щербатська", phone:
      "+380931460123",
    gender: "female"
  }, {
    firstName: "Анонімний",
    lastName: "Анонімус",
    phone: "+380666666666"
  }, {
    firstName: "Лілія",
    lastName: "Олдровна",
    phone: "+380504691254",
    gender: "female"
  }, {
    firstName: "Маршен",
    lastName: "Еріксонян",
    phone: "+380739432123",
    gender: "male"
  }, {
    firstName: "Теодор",
    lastName: "Мотсбес",
    phone: "+380956319521",
    gender: "male"
  }];

export const ContactsPage = () => {
  const { handlerChange, handlerAllContactsClick, handlerMaleClick, handlerFemaleClick, handlerNoGenderClick, allContacts, isNoGender, isFemale, isMale, name } = useContactsPage();

  return (
    <div className='ContactsPage'>
      <HomeHeader />
      <div className="inpBtnContr">
        <button className='allContactsBtn' onClick={handlerAllContactsClick}>All contacts</button>
        <input className='inputContact' placeholder="Contact name" value={name} onChange={handlerChange} />
        <button onClick={handlerMaleClick} className={`button ${isMale ? "active" : "inactive"}`}>Male</button>
        <button onClick={handlerFemaleClick} className={`button ${isFemale ? "active" : "inactive"}`}>Female</button>
        <button onClick={handlerNoGenderClick} className={`button ${isNoGender ? "active" : "inactive"}`}>Unknow</button>
      </div>
      <div className="cardsCntnr">
        {allContacts.map((contact, index) =>
          <ContactsCards data={contact} key={contact.firstName + contact.gender + index} />
        )}
      </div>
    </div>
  );
}
export default ContactsPage;