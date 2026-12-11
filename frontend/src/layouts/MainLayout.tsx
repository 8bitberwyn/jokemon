import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import PageLayout from "./PageLayout";

export default function MainLayout() {
  return (
    <PageLayout header={<Navbar />}>
      <Outlet />
    </PageLayout>
  );
}
