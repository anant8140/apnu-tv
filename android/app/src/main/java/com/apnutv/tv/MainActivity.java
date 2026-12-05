package com.apnutv.tv;

import android.app.Activity;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/**
 * Apnu TV for Android TV, Google TV, Fire TV (and phones).
 *
 * The app shows the Apnu TV website in TV mode, so the channel list stays up to date
 * without app updates. Remote keys the page cannot see on its own (Back, CH+/CH−,
 * Info, colour keys) are passed to it as the same key codes the Samsung and LG apps use.
 */
public class MainActivity extends Activity {

    static final String HOME = "https://anant8140.github.io/apnu-tv/ApnuTV/";

    // Android remote key -> key code the web app understands.
    static int webKey(int keyCode) {
        switch (keyCode) {
            case KeyEvent.KEYCODE_BACK: return 461;            // LG Back (the page treats it as Back)
            case KeyEvent.KEYCODE_CHANNEL_UP: return 427;
            case KeyEvent.KEYCODE_CHANNEL_DOWN: return 428;
            case KeyEvent.KEYCODE_INFO: return 457;
            case KeyEvent.KEYCODE_GUIDE: return 10073;         // channel list
            case KeyEvent.KEYCODE_LAST_CHANNEL: return 10190;  // previous channel
            case KeyEvent.KEYCODE_PROG_RED: return 403;
            case KeyEvent.KEYCODE_PROG_GREEN: return 404;
            case KeyEvent.KEYCODE_PROG_YELLOW: return 405;
            case KeyEvent.KEYCODE_PROG_BLUE: return 406;
            case KeyEvent.KEYCODE_PAGE_UP: return 33;
            case KeyEvent.KEYCODE_PAGE_DOWN: return 34;
            default: return 0;
        }
    }

    private WebView web;
    private String home = HOME;
    private boolean showingError;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
                | WindowManager.LayoutParams.FLAG_FULLSCREEN);

        // For testing against a local copy: adb shell am start -n com.apnutv.tv/.MainActivity -e url http://10.0.2.2:8765/
        String override = getIntent() != null ? getIntent().getStringExtra("url") : null;
        if (override != null && override.startsWith("http")) home = override;

        web = new WebView(this);
        web.setBackgroundColor(Color.BLACK);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);   // sound starts at once, no tap needed
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);   // http:// streams
        s.setUserAgentString(s.getUserAgentString() + " ApnuTVAndroid/1.0");
        web.addJavascriptInterface(new Bridge(), "ApnuAndroid");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return false;   // keep every page inside the app
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request.isForMainFrame()) showError();
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public Bitmap getDefaultVideoPoster() {
                // No grey "play" picture before a channel starts.
                return Bitmap.createBitmap(1, 1, Bitmap.Config.ARGB_8888);
            }
        });

        setContentView(web);
        web.requestFocus();
        if (state != null) web.restoreState(state);
        else web.loadUrl(home);
    }

    private void showError() {
        showingError = true;
        String html = "<html><body style='background:#070b16;color:#fff;font-family:sans-serif;"
                + "display:flex;align-items:center;justify-content:center;height:100vh;margin:0;text-align:center'>"
                + "<div><h1 style='font-size:3em;margin:0 0 .4em'>Apnu TV</h1>"
                + "<p style='font-size:1.6em'>No internet connection.<br>Press OK to try again.</p></div>"
                + "<script>document.addEventListener('keydown',function(e){if(e.keyCode===13)ApnuAndroid.retry();});"
                + "setTimeout(function(){ApnuAndroid.retry();},15000);</script></body></html>";
        web.loadDataWithBaseURL(null, html, "text/html", "utf-8", null);
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent event) {
        int code = webKey(event.getKeyCode());
        if (code != 0) {
            if (showingError && event.getKeyCode() == KeyEvent.KEYCODE_BACK) return super.dispatchKeyEvent(event);
            if (event.getAction() == KeyEvent.ACTION_DOWN) {
                web.evaluateJavascript("document.dispatchEvent(new KeyboardEvent('keydown',"
                        + "{keyCode:" + code + ",which:" + code + ",bubbles:true}))", null);
            }
            return true;   // the page handles it (Back twice leaves the app through ApnuAndroid.exit)
        }
        return super.dispatchKeyEvent(event);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus && Build.VERSION.SDK_INT >= 19) {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onPause() {
        super.onPause();
        web.onPause();   // the page stops the stream when hidden and resumes it on return
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }

    /** Called from the page as window.ApnuAndroid. */
    class Bridge {
        @JavascriptInterface
        public void exit() {
            runOnUiThread(new Runnable() { public void run() { finish(); } });
        }

        @JavascriptInterface
        public void retry() {
            runOnUiThread(new Runnable() {
                public void run() { showingError = false; web.loadUrl(home); }
            });
        }
    }
}
