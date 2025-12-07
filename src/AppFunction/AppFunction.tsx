import { Outlet } from 'react-router-dom';
import Header from '../components/Header/Header';

export function LayoutWithoutHeader() {
  return (
    <>
      <Outlet />
    </>
  );
}

export function LayoutWithHeader() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}