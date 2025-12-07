import { Link } from 'react-router-dom';
import './ContactsPage';
import parseStatus from './logic/parseStatus';
import { useEffect, useState } from 'react';
import { ContactCardProps } from '../../../../Types/Types';

export const ContactsCards = ({ data }: ContactCardProps) => {
  const [status, setStatus] = useState(false);

  useEffect(() => {
    const getStatus = parseStatus()
    setStatus(getStatus);
  }, []);

  return (
    <div className="numbers">
      {status && (
        <Link className='linkCont' to={`/contacts/${data.phone.replace('+', '')}`}>
          <h3 className="h3">{data.firstName}</h3>
          <h3 className="h3">{data.lastName}</h3>
        </Link>
      )}
      {!status && (
        <>
          <h3 className="h3">{data.firstName}</h3>
          <h3 className="h3">{data.lastName}</h3>
        </>
      )}
      <p className="p1">{data.phone}</p>
      <p className="space"></p>
      <p className="p2">{data.gender}</p>
    </div>
  );
};