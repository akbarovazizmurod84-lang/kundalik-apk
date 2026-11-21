package uz.loyiha.kundalik;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;
import java.util.Locale;

/**
 * Eslatmalar: har kuni belgilangan vaqtda ish kunlari uchun
 * bajarilgan ish kiritilganmi — tekshiradi va kiritilmagan bo'lsa bildirishnoma yuboradi.
 * Ma'lumotlar ilova ichidagi sahifadan (index.html) SharedPreferences'ga yoziladi.
 */
final class Reminder {
    static final String PREFS = "kundalik";
    static final String KEY_DATA = "data";
    static final String KEY_H = "soat";
    static final String KEY_M = "daqiqa";
    static final String CHANNEL = "eslatma";
    static final int EDIT_DAYS = 2;   // bugun + oxirgi 2 kun hali tahrirlanadi

    private Reminder() {}

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    /** Keyingi eslatmani o'rnatadi (bugun vaqt o'tgan bo'lsa — ertaga). */
    static void schedule(Context c) {
        SharedPreferences sp = prefs(c);
        int h = sp.getInt(KEY_H, 20);
        int m = sp.getInt(KEY_M, 0);

        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.HOUR_OF_DAY, h);
        cal.set(Calendar.MINUTE, m);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        if (cal.getTimeInMillis() <= System.currentTimeMillis() + 1000) {
            cal.add(Calendar.DAY_OF_MONTH, 1);
        }

        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        Intent i = new Intent(c, ReminderReceiver.class);
        PendingIntent pi = PendingIntent.getBroadcast(c, 1, i,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, cal.getTimeInMillis(), pi);
    }

    static String keyOf(Calendar d) {
        return String.format(Locale.US, "%04d-%02d-%02d",
                d.get(Calendar.YEAR), d.get(Calendar.MONTH) + 1, d.get(Calendar.DAY_OF_MONTH));
    }

    /** 0 = Dushanba ... 6 = Yakshanba */
    static int weekday(Calendar d) {
        return (d.get(Calendar.DAY_OF_WEEK) + 5) % 7;
    }

    /** Kiritilmagan (hali tahrirlash mumkin bo'lgan) ish kunlari ro'yxati. */
    static List<String> missing(Context c) {
        List<String> out = new ArrayList<>();
        String raw = prefs(c).getString(KEY_DATA, null);
        if (raw == null) return out;
        try {
            JSONObject root = new JSONObject(raw);
            JSONArray projects = root.optJSONArray("projects");
            JSONObject entries = root.optJSONObject("entries");
            if (projects == null) return out;
            for (int p = 0; p < projects.length(); p++) {
                JSONObject pr = projects.getJSONObject(p);
                String id = pr.optString("id");
                String name = pr.optString("name");
                String created = pr.optString("created", "");
                JSONArray days = pr.optJSONArray("days");
                JSONObject pe = entries != null ? entries.optJSONObject(id) : null;
                if (days == null) continue;
                for (int back = EDIT_DAYS; back >= 0; back--) {
                    Calendar d = Calendar.getInstance();
                    d.add(Calendar.DAY_OF_MONTH, -back);
                    String key = keyOf(d);
                    if (created.length() > 0 && key.compareTo(created) < 0) continue;
                    boolean scheduled = false;
                    int wd = weekday(d);
                    for (int k = 0; k < days.length(); k++) {
                        if (days.optInt(k, -1) == wd) { scheduled = true; break; }
                    }
                    if (!scheduled) continue;
                    if (pe != null && pe.has(key)) continue;
                    String when = back == 0 ? "bugun" : back == 1 ? "kecha" : "o'tgan kuni";
                    out.add("«" + name + "» — " + when + " kiritilmagan");
                }
            }
        } catch (Exception ignored) {
        }
        return out;
    }

    static void ensureChannel(Context c) {
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationManager nm = c.getSystemService(NotificationManager.class);
            if (nm != null && nm.getNotificationChannel(CHANNEL) == null) {
                NotificationChannel ch = new NotificationChannel(CHANNEL, "Eslatmalar",
                        NotificationManager.IMPORTANCE_HIGH);
                ch.setDescription("Bajarilgan ish kiritilmaganda eslatadi");
                nm.createNotificationChannel(ch);
            }
        }
    }

    /** Tekshiradi va kerak bo'lsa bildirishnoma yuboradi. test=true bo'lsa har doim yuboradi. */
    static void checkAndNotify(Context c, boolean test) {
        List<String> list = missing(c);
        String title;
        String text;
        if (list.isEmpty()) {
            if (!test) return;
            title = "Eslatmalar ishlayapti ✓";
            text = "Hozircha hammasi kiritilgan. Ish kunida kiritmasangiz shu yerda eslataman.";
        } else if (list.size() == 1) {
            title = "Bajarilgan ishni kiriting";
            text = list.get(0);
        } else {
            title = list.size() + " ta kun kiritilmagan";
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < list.size(); i++) {
                if (i > 0) sb.append('\n');
                sb.append(list.get(i));
            }
            text = sb.toString();
        }
        notify(c, title, text);
    }

    static void notify(Context c, String title, String text) {
        ensureChannel(c);
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        Intent open = new Intent(c, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(c, 2, open,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        Notification.Builder b = Build.VERSION.SDK_INT >= 26
                ? new Notification.Builder(c, CHANNEL)
                : new Notification.Builder(c);
        b.setSmallIcon(R.drawable.ic_notif)
                .setContentTitle(title)
                .setContentText(text)
                .setStyle(new Notification.BigTextStyle().bigText(text))
                .setColor(0xFF3550D8)
                .setAutoCancel(true)
                .setContentIntent(pi);
        if (Build.VERSION.SDK_INT < 26) {
            b.setPriority(Notification.PRIORITY_HIGH);
            b.setDefaults(Notification.DEFAULT_ALL);
        }
        try {
            nm.notify(100, b.build());
        } catch (SecurityException ignored) {
            // Bildirishnomaga ruxsat berilmagan
        }
    }
}
