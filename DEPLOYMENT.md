# Frontend Deployment Guide

## Snack.dev Deployment

1. Visit https://snack.expo.dev
2. Sign in with GitHub/Google/Expo account
3. Click "Import GitHub Repository"
4. Paste your repository URL
5. Click "Run" to test
6. Click "Share" → "Copy Link"

## API Configuration

### Frontend (Updated)
```javascript
// config.js
const API_URL = "https://peitel-backend.onrender.com";
export default API_URL;
```

### Backend Required
```python
# settings.py
ALLOWED_HOSTS = [
    'peitel-backend.onrender.com',
]

CSRF_TRUSTED_ORIGINS = [
    "https://peitel-backend.onrender.com",
]
```

## Files Modified
- `config.js` - API configuration
- `reviewpage.js` - POST endpoint updated
- `userlistpage.js` - GET endpoint updated

## Submission
- Snack.dev link
- Render backend URL
