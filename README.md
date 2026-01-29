[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/scSr7WIT)
# Restaurant app

You are building a restaurant app. There are two types of users:  
1. Admin - managing app
2. Guests(customers)

The application should work in all major web browsers (chrome, safari, firefox, edge).  
Initially, there is a single admin user with a predefined username and password.   

Admin inputs initial data that the application needs to work correctly.
Admin adds tables available for guests via the table management page. Admin can add, remove and edit tables. To add a table, the user should fill in the following fields: number (unique), capacity  (number of guests), and table type (indoor or outdoor). The "table management" page lists currently added tables.  
Admins manage the restaurant's menu using the menu management page. Admin can add, remove and edit dishes and drinks. To add a new item to the menu, the admin should fill in the following fields: item type (food or drink), name, summary, detailed description, and price. Admins can temporarily disable some menu items and later enable them if required. The "menu management" page lists currently added dishes and drinks.

Customers can register on the app to book a table in the restaurant on a specific date. During registration, the customer must fill in the following fields: name, last name, phone number, and email.
After registration, customers can book a table using the button on the "my bookings" page. The "My bookings" page displays future and past bookings. Users can filter bookings by date and status.
The booking form contains a single field for a date (calendar picker) and a dropdown for selecting a table. Only tables available for the selected date are visible in the dropdown(not already booked or disabled).
During the booked period, a "create order" button appears on the home page, which takes the user to a new order creation page.
The new order page contains the list of order items and is initially empty. Users can add or remove items from the list or change item quantity. When adding a new item, a popup opens, which contains a typeahead dropdown and a single number field for the quantity. When the user is satisfied with the selection and clicks the confirm button, the popup closes, the item is added to the order items list, and the total price of the order is updated at the bottom of the page.
Once the user has added all desired dishes and drinks to the order, he can press the "place order" button.
Customers can review their past orders on the "my orders" page. It's possible to search for orders by date(range) and total price. When the user clicks an item in the list, the order details page opens, which displays all order items with their quantities and prices.

General notes:  
The landing page contains registration and sign-in page links for all types of users.  
The application should contain a header, footer, and navigation menu.  
The website header should display a name with greeting text and a signout button for an authenticated user.  
After signing in, the user is navigated to the home page, which has a dashboard with useful links and information.  
All lists containing potentially  more than ten items should use paging.  
All forms, except popups, should be linkable (bookmarkable).  
All descriptions may include formatted text and require a WYSIWYG editor.  
