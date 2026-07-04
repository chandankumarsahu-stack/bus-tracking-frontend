import { Routes } from '@angular/router';

import { LoginComponent } from './components/login/login';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { DriverDashboard } from './components/driver-dashboard/driver-dashboard';
import { ParentDashboard } from './components/parent-dashboard/parent-dashboard';
import { BusMap } from './components/bus-map/bus-map';
import { authGuard } from './guards/auth-guard';
import { BusManagement } from './components/bus-management/bus-management';
import { DriverManagement } from './components/driver-management/driver-management';
import { ParentManagement } from './components/parent-management/parent-management';
import { StudentManagementComponent } from './components/student-management/student-management';
import { RouteManagement } from './components/route-management/route-management';
import { AdminLiveMapComponent } from './components/admin-live-map/admin-live-map.component';

export const routes: Routes = [

    {
    path:'map',
    component:BusMap
},
  {
    path: '',
    component: LoginComponent
  },

  {
    path: 'admin',
    component: AdminDashboard,
    canActivate: [authGuard]
  },

  {
    path: 'driver',
    component: DriverDashboard,
    canActivate: [authGuard]
  },

  {
    path: 'parent',
    component: ParentDashboard,
    canActivate: [authGuard]
  },

  


{
  path:'bus-management',
  component:BusManagement
},

{
    path:'driver-management',
    component:DriverManagement
},
{
    path: 'parent-management',
    component: ParentManagement
},
{
path:'student-management',
component:StudentManagementComponent
},
{
path:'route-management',
component:RouteManagement
},
{
    path:'admin-live-map',
    component:AdminLiveMapComponent
},
{
    path: '**',
    redirectTo: ''
  }

];