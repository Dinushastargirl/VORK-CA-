/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function Layout() {
  return (
    <div className="min-h-screen bg-main-bg">
      <Sidebar />
      <div className="pl-64">
        <Topbar />
        <main className="pt-24 pb-12 px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
