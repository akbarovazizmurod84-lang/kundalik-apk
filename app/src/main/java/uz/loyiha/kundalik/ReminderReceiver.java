package uz.loyiha.kundalik;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Har kuni belgilangan vaqtda ishga tushadi. */
public class ReminderReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent intent) {
        Reminder.checkAndNotify(c, false);
        Reminder.scheduleProject(c, 60000);   // ertangi eslatma
    }
}
