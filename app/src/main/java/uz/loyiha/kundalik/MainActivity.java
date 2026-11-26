package uz.loyiha.kundalik;

import android.Manifest;
import android.app.Activity;
import android.app.NotificationManager;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

/**
 * Loyiha kundaligi - Android ilovasi.
 * Interfeys assets/index.html da, ma'lumotlar telefonning o'zida saqlanadi.
 */
public class MainActivity extends Activity {
    private WebView veb;
    private boolean sahifaTayyor = false;
    private int kutilayotganOvqat = -1;   // bildirishnomadan kelgan ovqat (0,1,2)

    @Override
    protected void onCreate(Bundle saqlangan) {
        super.onCreate(saqlangan);
        veb = new WebView(this);
        veb.setBackgroundColor(Color.parseColor("#F3F5F9"));
        WebSettings s = veb.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setTextZoom(100);
        veb.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) {
                sahifaTayyor = true;
                ovqatniOch();
            }
        });
        kutilayotganOvqat = getIntent() != null ? getIntent().getIntExtra("meal", -1) : -1;
        veb.addJavascriptInterface(new Koprik(), "Android");
        setContentView(veb);
        veb.loadUrl("file:///android_asset/index.html");

        Reminder.ensureChannel(this);
        Reminder.schedule(this);
        askNotificationPermission();
    }

    private void askNotificationPermission() {
        if (Build.VERSION.SDK_INT >= 33
                && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 7);
        }
    }

    private boolean notificationsAllowed() {
        if (Build.VERSION.SDK_INT >= 33
                && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            return false;
        }
        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        return nm == null || nm.areNotificationsEnabled();
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        kutilayotganOvqat = intent.getIntExtra("meal", -1);
        ovqatniOch();
    }

    /** Ovqat bildirishnomasi bosilgan bo'lsa — shu ovqatni kiritish oynasini ochadi. */
    private void ovqatniOch() {
        if (!sahifaTayyor || veb == null || kutilayotganOvqat < 0) return;
        int i = kutilayotganOvqat;
        kutilayotganOvqat = -1;
        veb.evaluateJavascript("window.openMealFromNative && window.openMealFromNative(" + i + ")", null);
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (veb != null) veb.evaluateJavascript("window.refreshFromNative && window.refreshFromNative()", null);
    }

    @Override
    public void onBackPressed() {
        veb.evaluateJavascript("(window.handleBack && window.handleBack()) ? 'ha' : 'yoq'", value -> {
            if (value == null || !value.contains("ha")) finish();
        });
    }

    /** index.html dagi JavaScript shu yerga murojaat qiladi: window.Android.* */
    private class Koprik {
        @JavascriptInterface
        public String loadData() {
            return Reminder.prefs(MainActivity.this).getString(Reminder.KEY_DATA, null);
        }

        @JavascriptInterface
        public void saveData(String json) {
            Reminder.prefs(MainActivity.this).edit().putString(Reminder.KEY_DATA, json).apply();
        }

        @JavascriptInterface
        public void setReminder(int h, int m) {
            Reminder.prefs(MainActivity.this).edit()
                    .putInt(Reminder.KEY_H, h).putInt(Reminder.KEY_M, m).apply();
            Reminder.schedule(MainActivity.this);
        }

        @JavascriptInterface
        public void setMealTimes(String json) {
            try {
                org.json.JSONArray arr = new org.json.JSONArray(json);
                for (int i = 0; i < 3 && i < arr.length(); i++) {
                    org.json.JSONObject t = arr.getJSONObject(i);
                    Reminder.setMealTime(MainActivity.this, i, t.optInt("h", Reminder.MEAL_DEF_H[i]), t.optInt("m", 0));
                }
            } catch (Exception ignored) {
            }
            Reminder.schedule(MainActivity.this);
        }

        @JavascriptInterface
        public boolean notifAllowed() {
            return notificationsAllowed();
        }

        @JavascriptInterface
        public void requestNotif() {
            runOnUiThread(() -> {
                if (Build.VERSION.SDK_INT >= 33
                        && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
                        && shouldShowRequestPermissionRationale(Manifest.permission.POST_NOTIFICATIONS)) {
                    askNotificationPermission();
                    return;
                }
                // Aks holda sozlamalar oynasini ochamiz
                try {
                    Intent i = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS);
                    i.putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName());
                    startActivity(i);
                } catch (Exception e) {
                    askNotificationPermission();
                }
            });
        }

        @JavascriptInterface
        public void testNotify() {
            if (!notificationsAllowed()) {
                runOnUiThread(() -> {
                    Toast.makeText(MainActivity.this, "Avval bildirishnomalarga ruxsat bering", Toast.LENGTH_LONG).show();
                    askNotificationPermission();
                });
                return;
            }
            Reminder.checkAndNotify(MainActivity.this, true);
        }

        @JavascriptInterface
        public void copyText(String text) {
            runOnUiThread(() -> {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                if (cm != null) cm.setPrimaryClip(ClipData.newPlainText("Kundalik zaxira", text));
            });
        }
    }
}
