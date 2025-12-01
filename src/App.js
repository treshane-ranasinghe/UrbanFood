import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Login } from './AdminPages/Login';
import { Dashboard } from './AdminPages/Dashboard';
import Products from './AdminPages/Products';
import Suppliers from './AdminPages/Suppliers';
import Orders from './AdminPages/Orders';
import Payments from './AdminPages/Payments';
import Deliveries from './AdminPages/Deliveries';
import Customer from './AdminPages/Customer';
import AdminManagement from './AdminPages/AdminManagement';
import ReviewManagement from './AdminPages/ReviewManagement';
import SalesReportGenerator from './AdminPages/SalesReportGenerator';
import SidebarLayout from './AdminPages/SidebarLayout';


export default function App() {
  return (
    <Router>
      <Routes>
        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <SidebarLayout>
              <Dashboard />
            </SidebarLayout>
          }
        />

        {/* Products */}
        <Route
          path="/products"
          element={
            <SidebarLayout>
              <Products />
            </SidebarLayout>
          }
        />

        {/* Suppliers */}
        <Route
          path="/suppliers"
          element={
            <SidebarLayout>
              <Suppliers />
            </SidebarLayout>
          }
        />

        {/* Orders */}
        <Route
          path="/orders"
          element={
            <SidebarLayout>
              <Orders />
            </SidebarLayout>
          }
        />

        {/* Payments */}
        <Route
          path="/payments"
          element={
            <SidebarLayout>
              <Payments />
            </SidebarLayout>
          }
        />

        {/* Deliveries */}
        <Route
          path="/deliveries"
          element={
            <SidebarLayout>
              <Deliveries />
            </SidebarLayout>
          }
        />

        {/* Customers */}
        <Route
          path="/customer"
          element={
            <SidebarLayout>
              <Customer />
            </SidebarLayout>
          }
        />

        {/* admin */}
        <Route
          path="/adminManagement"
          element={
            <SidebarLayout>
              <AdminManagement />
            </SidebarLayout>
          }
        />

        {/* admin */}
        <Route
          path="/reviewmanagement"
          element={
            <SidebarLayout>
              <ReviewManagement />
            </SidebarLayout>
          }
        />

        {/* sales report */}
        <Route
          path="/salesreportgenerator"
          element={
            <SidebarLayout>
              <SalesReportGenerator />
            </SidebarLayout>
          }
        />

      </Routes>
      
    </Router>
  );
}
