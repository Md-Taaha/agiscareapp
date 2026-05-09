# AgisCareApp

AgisCareApp is an elder care companion application designed to help adult children manage their aging parents' healthcare, appointments, and daily tasks.

## Features

- **Adult Child & Parent Modes**: Separate flows for caregivers (Adult Children) and care recipients (Parents).
- **Medication Tracking**: Track medications, doses, and schedules. Mark as taken or skipped.
- **Appointment Management**: Keep track of upcoming and past doctor appointments.
- **Health History**: Store medical history and diagnoses.
- **Daily Tasks**: Simple task list for daily routines.
- **SOS Feature**: Emergency contact system.

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm (v7 or higher)

### Installation

1.  Clone the repository (or navigate to the project folder).
2.  Install dependencies:
    ```bash
    npm install
    ```

### Running Locally

To start the development server:

```bash
npm run dev
```

Open your browser and navigate to [http://localhost:5173](http://localhost:5173) to view the app.

### Building for Production

To build the app for production:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

- `src/screens/`: Contains all the page components (AcLogin, ParentDashboard, etc.).
- `src/components/`: Reusable UI components.
- `src/context/`: Context provider for global state management.

## Deployment

You can deploy this application to static hosting providers like Vercel, Netlify, or Firebase Hosting.

### Deploying to Firebase Hosting

1.  Install Firebase CLI: `npm install -g firebase-tools`
2.  Login: `firebase login`
3.  Initialize: `firebase init hosting`
4.  Build: `npm run build`
5.  Deploy: `firebase deploy`
