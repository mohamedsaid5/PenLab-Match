package com.glitch.penlabmatch;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowInsets;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import android.window.OnBackInvokedDispatcher;

import java.io.ByteArrayInputStream;
import java.io.IOException;

public final class MainActivity extends Activity {
    private static final int BACKGROUND = 0xff101119;
    private static final String ORIGIN = "https://appassets.androidplatform.net/";
    private static final String HOME = ORIGIN + "index.html";
    private WebView page;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(BACKGROUND);
        // On older versions the decor and adjustResize already reserve this space.
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((view, insets) -> {
                Insets safe = insets.getInsets(WindowInsets.Type.systemBars()
                        | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                view.setPadding(safe.left, safe.top, safe.right, safe.bottom);
                return WindowInsets.CONSUMED;
            });
        }

        page = new WebView(this);
        page.setBackgroundColor(BACKGROUND);
        WebSettings settings = page.getSettings();
        settings.setAllowContentAccess(false);
        settings.setAllowFileAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setDomStorageEnabled(true);
        settings.setJavaScriptEnabled(true);
        page.setWebViewClient(new LocalPageClient());
        root.addView(page);
        setContentView(root);
        page.loadUrl(HOME);

        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::goBack);
        }
    }

    private final class LocalPageClient extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            String url = request.getUrl().toString();
            if (url.startsWith(ORIGIN) && "GET".equals(request.getMethod())) {
                String asset = url.substring(ORIGIN.length());
                try {
                    if (HOME.equals(url)) {
                        return new WebResourceResponse("text/html", "UTF-8", getAssets().open("index.html"));
                    }
                    if (asset.matches("images/[0-9]{1,6}[.]jpg")) {
                        return new WebResourceResponse("image/jpeg", null, getAssets().open(asset));
                    }
                } catch (IOException missingAsset) {
                    // Never fall back to a network request.
                }
            }
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null,
                    new ByteArrayInputStream(new byte[0]));
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            String target = uri.toString();
            if (HOME.equals(target) || target.startsWith(HOME + "#")) return false;
            if (request.isForMainFrame() && request.hasGesture() && !request.isRedirect()
                    && "GET".equals(request.getMethod()) && "https".equalsIgnoreCase(uri.getScheme())
                    && uri.getHost() != null && !uri.getHost().isEmpty() && uri.getUserInfo() == null
                    && !"appassets.androidplatform.net".equalsIgnoreCase(uri.getHost())) {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, uri).addCategory(Intent.CATEGORY_BROWSABLE));
                } catch (ActivityNotFoundException noBrowser) {
                    Toast.makeText(MainActivity.this, "تعذّر فتح الرابط في المتصفح", Toast.LENGTH_SHORT).show();
                }
            }
            return true;
        }
    }

    @Override
    public void onBackPressed() {
        goBack();
    }

    private void goBack() {
        page.evaluateJavascript("window.matchBack && window.matchBack()", handled -> {
            if (!"true".equals(handled) && !isDestroyed()) finish();
        });
    }

    @Override
    protected void onDestroy() {
        ((FrameLayout) page.getParent()).removeView(page);
        page.destroy();
        super.onDestroy();
    }
}
