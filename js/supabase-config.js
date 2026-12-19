// Supabase Configuration for GERAMA Portal
// DUAL SUPABASE SETUP:
// - geramaSupabase (OLD): Auth, users, profiles, announcements, opportunities, all main data
// - mediaSupabase (NEW): Media storage only (old storage is full)
(function() {
    'use strict';

    function waitForSupabase() {
        if (typeof window.supabase !== 'undefined') {
            initializeSupabase();
        } else {
            setTimeout(waitForSupabase, 100);
        }
    }

    function initializeSupabase() {
        try {
            const { createClient } = window.supabase;

            // OLD DATABASE - Main data, auth, profiles, announcements
            var mainUrl = window.__SUPABASE_URL || 'https://obfhmyeghurqfxingwtu.supabase.co';
            var mainKey = window.__SUPABASE_KEY || '';

            // NEW DATABASE - Media storage only
            var mediaUrl = window.__MEDIA_SUPABASE_URL || 'https://ykffelsvpopmpeagyhse.supabase.co';
            var mediaKey = window.__MEDIA_SUPABASE_KEY || '';

            // Create both clients
            const geramaSupabaseClient = createClient(mainUrl, mainKey);
            const mediaSupabaseClient = createClient(mediaUrl, mediaKey);

            // Export to window for use across the application
            window.geramaSupabase = geramaSupabaseClient;    // Main database (OLD)
            window.mediaSupabase = mediaSupabaseClient;      // Media storage (NEW)
            window.GERAMA_SECRET_CODE = window.__GERAMA_CODE || 'GERAMA2026';

            console.log('[GERAMA] Dual Supabase initialized - Main DB (old) + Media DB (new)');
        } catch (error) {
            console.error('[GERAMA] Supabase init error:', error);
        }
    }

    waitForSupabase();
})();
