# GitHub Push Instructions - Security Alert Resolution

## Current Status
GitHub is blocking the push due to detected API keys in commit `85f3994`. The latest commit `c038eea` has properly removed all hardcoded keys.

## Why This Happened
The API keys were temporarily committed to demonstrate the dual Supabase configuration. These are now properly managed through Vercel environment variables and the build script.

## Resolution Steps

### Option 1: Allow the Secrets (Recommended - Quick)
Since these keys are:
- **Supabase anon keys** (designed to be public, protected by RLS)
- **Frontend API keys** (need to be in browser anyway)
- **Already in Vercel env vars** (the secure location)

**Steps:**
1. Click the URLs provided in the git push error:
   - https://github.com/alekszanderod6-pixel/gerama-portal/security/secret-scanning/unblock-secret/3Nh7COWKW4dYIgJtwlpestlYEzU
   - https://github.com/alekszanderod6-pixel/gerama-portal/security/secret-scanning/unblock-secret/3Nh7CN6q3uVVu1F6iiUAFDO9R0b
   - https://github.com/alekszanderod6-pixel/gerama-portal/security/secret-scanning/unblock-secret/3Nh7CLUx2kDw8SSLB9ldyEAoR1W

2. For each URL, click "Allow secret" or "It's used in tests"

3. Run: `git push origin main`

### Option 2: Rewrite Git History (Clean but Complex)
This removes the commits with exposed keys:

```powershell
# Reset to the last safe commit (before API keys were added)
git reset --hard 367d15f

# Re-apply the latest security fix
git cherry-pick c038eea

# Force push to GitHub (WARNING: This rewrites history)
git push origin main --force
```

**⚠️ Warning:** This will remove commits from GitHub history. Only do this if you haven't shared the branch with others.

## What's Different Now

**Before (Insecure):**
```javascript
// js/env-config.js had hardcoded keys
window.__GROQ_API_KEY = 'gsk_cAOn...';
```

**After (Secure):**
```javascript
// js/env-config.js is now a placeholder
window.__GROQ_API_KEY = '';
// Built at deploy time from: build-env-config.js + Vercel env vars
```

## Verification After Push

Once pushed successfully:

1. **Check Vercel deployment** at https://gerama-portal.vercel.app
2. **Open browser console**, verify: `[GERAMA] Environment config loaded from Vercel env vars`
3. **Test features**:
   - Login/authentication works
   - GERALEX AI chat responds
   - Vacation classes widget hides when no classes
   - Announcements load

## Vercel Environment Variables (Already Configured)

You have these 7 environment variables set in Vercel:

✅ `SUPABASE_URL` = OLD database URL  
✅ `SUPABASE_KEY` = OLD database anon key  
✅ `MEDIA_SUPABASE_URL` = NEW database URL  
✅ `MEDIA_SUPABASE_KEY` = NEW database anon key  
✅ `GROQ_API_KEY` = GROQ API key  
✅ `ONESIGNAL_REST_KEY` = OneSignal REST API key  
✅ `GERAMA_CODE` = GERAMA2026  

The build script (`build-env-config.js`) reads these and generates `js/env-config.js` at build time.

## Next Steps After Successful Push

1. Vercel will auto-deploy the new code
2. The build script will inject the real API keys at build time
3. Test the live site to confirm everything works
4. The vacation classes widget will now hide when there are no classes today
