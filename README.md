# LJ Catering

A responsive catering and event-planning website with a customer booking form and a three-role demo workspace.

## Pages

- `index.html` — public landing page and service overview
- `booking.html` — event enquiry form for customer contact, date, guests, venue, budget, menu, allergies, style and planning notes
- `dashboard.html` — role switcher for Customer, Manager and Admin
- `about.html`, `services.html`, `contact.html` — supporting business pages

## Workspace features

- New enquiries start as **Pending** and are visible in the manager booking list.
- Managers can search and filter requests, review the complete event brief, accept or decline, mark accepted events complete, maintain an event plan and readiness checklist, message customers, and open a prefilled email draft.
- Customers can look up their booking using the email they submitted, see its current status, message the team and rate completed events.
- Ratings are rendered in the Admin view, not in Manager or Customer booking details.
- Admins can update available tables, chairs, plates, glasses and serving trays, review estimated demand, and export an operations CSV.
- English and Sesotho are available in the workspace.
- Equipment estimates are planning guides: 1 table per 8 guests, 1 chair per guest, 1.5 plates per guest, 2.5 glasses per guest and 1 serving tray per 20 guests, rounded up.

## Run and publish

Open `index.html` directly, or serve this folder with any static web server. To publish on GitHub Pages, choose the repository's `main` branch and root folder in **Settings → Pages**.

## Important demo limitations

This is a front-end sample, not a production booking system. It uses browser `localStorage`: bookings, chat, inventory and ratings are available only in the same browser on the same device and are not shared with a manager on another device. The role switcher is not authentication, and hiding ratings in the UI is not a security boundary. Do not enter real customer data until a secure backend, server-side role permissions and a privacy policy are in place.

Static GitHub Pages cannot send email on its own. The manager's email action opens a prefilled draft in the device's email application; a person must review and send it. Automatic confirmations and replies require a configured form/email provider or backend and a verified business email address.

Phone and email details on the contact page are sample placeholders. Replace them with verified company details before advertising the site.
