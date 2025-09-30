import { Routes } from '@angular/router';
import { OrganizerGuard } from './guards/organizer.guard';
import { UserGuard } from './guards/user.guard';

export const routes: Routes = [
	{ path: '', redirectTo: 'event-list', pathMatch: 'full' },
	{ path: 'event-list', loadComponent: () => import('./event-list/event-list').then(m => m.EventListComponent) },
	{ path: 'register', loadComponent: () => import('./auth/register/register').then(m => m.RegisterComponent) },
	{ path: 'login', loadComponent: () => import('./auth/login/login').then(m => m.LoginComponent) },

	// Protected routes
	{
		path: 'organizer-dashboard',
		loadComponent: () => import('./event-list/event-list').then(m => m.EventListComponent),
		canActivate: [OrganizerGuard]
	},
	{
		path: 'user-dashboard',
		loadComponent: () => import('./my-applications/my-applications').then(m => m.MyApplicationsComponent),
		canActivate: [UserGuard]
	},
	{
		path: 'event-form',
		loadComponent: () => import('./event-form/event-form').then(m => m.EventForm)
	},
	{
		path: 'edit-event/:id',
		loadComponent: () => import('./edit-event/edit-event').then(m => m.EditEventComponent),
		canActivate: [OrganizerGuard]
	},
	{
		path: 'event-applicants/:id',
		loadComponent: () => import('./view-applicants/view-applicants').then(m => m.ViewApplicantsComponent),
		canActivate: [OrganizerGuard]
	},

	   // Wildcard route
		   { path: '**', redirectTo: 'event-list' }
];
