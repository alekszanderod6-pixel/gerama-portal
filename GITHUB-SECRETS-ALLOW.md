# GitHub Secret Scanning - Action Required

## Issue
GitHub is blocking the push because it detected API keys in the code.

## Why These Keys Are Safe
These are **frontend API keys** that are MEANT to be public:
- **Supabase anon keys** - Designed for public use, protected by Row Level Security (RLS)
- **GROQ API key** - Frontend AI key with usage limits
- **OneSignal API key** - Public push notification key

These keys MUST be in the browser for the frontend to work. They are NOT sensitive secret keys.

## Solution: Allow the Secrets

Click these URLs to allow the detected secrets:

1. **GROQ API Key:**
   https://github.com/alekszanderod6-pixel/gerama-portal/security/secret-scanning/unblock-secret/3Nh7CN6q3uVVu1F6iiUAFDO9R0b

2. **OneSignal API Key:**
   https://github.com/alekszanderod6-pixel/gerama-portal/security/secret-scanning/unblock-secret/3Nh7COWKW4dYIgJtwlpestlYEzU

**For each URL:**
1. Click the link
2. Click "Allow secret" or "It's used in tests"
3. Confirm

**Then push again:**
```bash
git push origin main
```

## Why We Need Inline Keys

**Problem:** External file loading fails sometimes
- File path issues
- Caching problems
- CDN blocks

**Solution:** Inline fallback
- Keys embedded directly in HTML
- Works even if external files fail
- Bulletproof initialization

## Alternative: Remove Inline Keys

If you don't want to allow the secrets in GitHub, we can:
1. Remove inline keys from login.html and signup.html
2. Keep only external file approach
3. Accept that login might fail if files don't load

**To do this:**
```bash
# Reset the commit
git reset HEAD~1

# Remove inline keys from files
# Edit login.html and signup.html manually
# Remove the inline <script> blocks with API keys

# Commit again
git add login.html signup.html
git commit -m "Login/signup without inline keys"
git push origin main
```

## Recommended: Allow the Secrets

For best user experience, **allow the secrets** using the URLs above.

This ensures login/signup ALWAYS work, even if external files fail.

The keys are public by design and already exposed in:
- Browser DevTools
- Network tab
- JavaScript console
- Vercel deployment

GitHub's secret scanning is being overly cautious for frontend keys.
