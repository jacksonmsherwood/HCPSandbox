# HCP Sandbox

A Progressive Web App (PWA) built to mimic a Healthcare Professional mobile application. This sandbox environment allows testing and development of features in a web-based mobile-first interface.

## Features

- **Progressive Web App** - Installable on mobile devices with offline support
- **Mobile-First Design** - Optimized for phone screens with responsive layouts
- **Material-UI Components** - Ready for integration with Housecall UI framework
- **TypeScript** - Full type safety throughout the application
- **Browser Storage** - Local data persistence using localStorage
- **Mock Data** - Stubbed data for development and testing

## Tech Stack

- **React 18+** - UI library
- **TypeScript** - Type-safe development
- **Vite** - Build tool and dev server
- **Material-UI (MUI)** - Component library
- **React Router** - Client-side routing
- **vite-plugin-pwa** - PWA functionality with Workbox
- **ESLint & Prettier** - Code quality and formatting

## Project Structure

```
hcp-sandbox/
├── public/
│   ├── icons/              # PWA icons
│   ├── manifest.json       # PWA manifest (auto-generated)
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── common/        # Reusable components
│   │   ├── layout/        # Layout components (AppLayout, BottomNav)
│   │   └── mobile/        # Mobile-specific components
│   ├── pages/             # Page components (Dashboard, Profile, Settings)
│   ├── theme/             # MUI theme configuration
│   ├── types/             # TypeScript type definitions
│   ├── utils/             # Utility functions (storage helpers)
│   ├── hooks/             # Custom React hooks
│   ├── App.tsx            # Main app component with routing
│   ├── main.tsx           # Entry point with PWA registration
│   └── index.css          # Global styles
├── .env.example           # Environment variables template
├── eslint.config.js       # ESLint configuration
├── .prettierrc            # Prettier configuration
├── vite.config.ts         # Vite and PWA configuration
└── package.json           # Dependencies and scripts
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone or navigate to the project directory:
   ```bash
   cd hcp-sandbox
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit the URL shown in the terminal (typically `http://localhost:5173`)

### Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## PWA Features

### Installation

On mobile devices (iOS/Android):
1. Open the app in your mobile browser
2. Look for "Add to Home Screen" prompt
3. The app will install and appear as a standalone app

### Offline Support

The app includes a service worker that caches assets for offline use:
- Static assets (JS, CSS, images) are cached on first load
- The app remains functional without internet connection
- Updates are applied automatically when online

### Testing PWA Locally

For full PWA features (install prompts, service workers), you need HTTPS. Options:

1. **Use ngrok or similar tunneling service:**
   ```bash
   npm run dev
   # In another terminal:
   ngrok http 5173
   ```

2. **Build and preview:**
   ```bash
   npm run build
   npm run preview
   ```

## Mobile Testing

### Desktop Browser DevTools

1. Open Chrome DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M / Cmd+Shift+M)
3. Select a mobile device preset
4. Test responsive behavior and touch interactions

### Real Device Testing

1. Ensure your mobile device is on the same network
2. Find your computer's local IP address
3. Access `http://YOUR_IP:5173` from your mobile browser
4. Test the app on actual hardware

## Data Storage

The app uses `localStorage` for data persistence:

- **Storage utility** - Located in `src/utils/storage.ts`
- **Type-safe** - TypeScript generics for type safety
- **Namespaced** - All keys prefixed with `hcp_sandbox_`
- **Error handling** - Graceful fallbacks for storage errors

Example usage:
```typescript
import { storage } from './utils/storage';

// Save data
storage.set('user', { id: '123', name: 'Dr. Smith' });

// Retrieve data
const user = storage.get('user');

// Check existence
const hasUser = storage.has('user');

// Remove data
storage.remove('user');
```

## Future Integration: Housecall UI

This project is prepared for integration with Housecall UI:

### Integration Points:

1. **Theme** - Replace `src/theme/theme.ts` with Housecall UI theme provider
2. **Components** - Swap MUI components with Housecall UI equivalents
3. **Styles** - Update component styling to match Housecall UI patterns

### Placeholder Comments:

Look for comments like:
```typescript
// NOTE: When integrating Housecall UI...
```

These indicate where Housecall UI integration will occur.

## Adding Features

### Creating a New Page

1. Create page component in `src/pages/`:
   ```typescript
   // src/pages/NewPage.tsx
   import { Box, Typography } from '@mui/material';

   const NewPage = () => {
     return (
       <Box sx={{ padding: 2 }}>
         <Typography variant="h4">New Page</Typography>
       </Box>
     );
   };

   export default NewPage;
   ```

2. Add route in `src/App.tsx`:
   ```typescript
   <Route path="/new-page" element={<NewPage />} />
   ```

3. Update bottom navigation in `src/components/layout/BottomNav.tsx` if needed

### Adding Mock Data

1. Define types in `src/types/index.ts`
2. Create mock data in component or separate data file
3. Store in localStorage using `storage` utility if persistence needed

## Browser Compatibility

- **Modern browsers** - Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile browsers** - iOS Safari 13+, Chrome Mobile
- **PWA support** - Chrome, Edge, Safari (limited), Firefox (limited)

## Known Limitations

- iOS Safari has limited PWA support (no install banner, limited notifications)
- Offline mode requires initial online visit to cache assets
- Service worker updates may require manual refresh

## Deployment

### Building for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Deployment Platforms

This app can be deployed to:
- **AWS** - S3 + CloudFront, Amplify, EC2
- **Vercel** - Zero-config deployment
- **Netlify** - Drag-and-drop or Git integration
- **GitLab Pages** - CI/CD with `.gitlab-ci.yml`

### Environment Variables

Copy `.env.example` to `.env` and configure as needed:
```bash
cp .env.example .env
```

Note: Vite requires environment variables to be prefixed with `VITE_`

## Next Steps

1. **Add Screenshots** - Import mobile app screenshots for reference
2. **Implement Features** - Build out pages based on native app
3. **Integrate Housecall UI** - Replace MUI with Housecall UI components
4. **Add Backend** - Connect to APIs when available
5. **Enhance PWA** - Add push notifications, background sync

## Contributing

When adding new features:
1. Follow existing file structure
2. Use TypeScript for all new files
3. Run `npm run lint` before committing
4. Keep mobile-first approach in mind
5. Add comments for future Housecall UI integration points

## Support

For questions or issues with:
- **Vite** - https://vitejs.dev/
- **React** - https://react.dev/
- **Material-UI** - https://mui.com/
- **PWA** - https://vite-pwa-org.netlify.app/

## License

Private project for internal use.
