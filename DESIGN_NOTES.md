# Design Decisions

> I misread the "Admin can assign/unassign drivers" part and made it so that Drivers can see the available orders list and pick orders. Although admin can still Assign drivers to the order from Admin Panel.

## Tech Stack

### FrontEnd

#### ReactJS

Why ReactJS?
As I have most experience with ReactJS.

Why not Next.js?
It is a dashboard, it does not need any kind of Super Powers that Next.js provides

#### ShadCN

It is a clean and simple approach to building components and the best part is I do not need to make any kind of abstractions of the Components, All of the Code is in my own repo.

#### Zod - Tanstack Libraries

Zod, Personal Bias
Tanstack, because I wanted to try them out in a restricted setting.

#### Router

Why ReactRouter why not Tanstack Router?
I started with Tanstack Router but swapped it for ReactRouter in between as I needed a simple routing solution and Tanstack Router was proving be quite a learning curve.

### BackendEnd

#### Django? Why?

- In-built Admin Dashboard, and SQLite support.
- Django Rest Framework(DRF) also provides the easiest and shortest way to making RESTful APIs(Atleast until you want to make anything custom, or realtime).
- Could've picked a Node.js Framework like Express.js, or HonoJS(Or even NestJS if I really wanted to go Object Oriented). But it would've taken longer to set those framework up and time was not really on my side on this weekend.
- If I would have gone with a Node.js Framework, I would've picked HonoJS, Drizzle and SQLite as it would be the easiest to setup and TypeScript out of the box.

#### SQLite

Simple, Light, sharable, does not really requires a "Setup".

## Production Notes

- Run Django using Gunicorn behind Nginx

## Scaling it to 100k users

- Database:
  - First thing would be choosing a Database that could scale well, PostgreSQL.
  - Having Databse Replicas, indexed queries, and even sharding if needed.
  - If we are planning to have unstructured data, then we could go with a Document Database like MongoDB.

- APIs:
  - Gunicorn and Ngnix Setup for Django
    - Maybe even Kubernetes for auto-scaling.

- Frontend:
  - Establishing a strong Component System.
  - Using brand colors, fonts, etc.
  - Query Caching
  - Zustand for managing complex App Level states.
  - Short living tokens, Refresh Refetch mechanism.
  - Pagination, Formatted Response.
  - Better Tables!

- Others:
  - Depending on usecase maybe even plan on diving the Backend into Micro-services such as delivery_service, order_service, etc.
  - WebSockets for Realtime updates.
  - Notification System(Message Brokers, Background Jobs).
  - Auto reassigning of drivers.
  - Monitoring using something like Sentry, or Signoz.
  - Backend Level Caching, using Redis for frequent reads.
  - Enable Ratelimiting.

## Weekly Plans

### Week 1 Plan

- A Driver App: Flutter, or ReactNative Mobile Application
  - I was initially going to make a simple app for Drivers, but then time got in the way.
  - A mobile App would make it really easy for the drivers to update their status and manage their deliveries.

- Business Dashboard
  - A dashboard that'll help business(s) stay organized and informed.
- Admin Panel
  - Real Admin Interface to manage the drivers and handle order assigning(manually, if needed).

### Week 2 Plan

- Platform Improvements
  - Payment Calculation.
  - A Better Authentication system(BetterAuth, or Clerk).
  - RBAC(Role Based Access Control) for different operations.
  - Commission, Priority, etc.
  - Geo Location based driver allocation.
- Development Process Enhancements
  - Unit Tests(ViteTest, Mocha, RTF, etc)
  - CI/CD pipelines
  - UI Testing(Playwrite, etc)
  - End to End Testing
