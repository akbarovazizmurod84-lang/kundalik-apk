package uz.loyiha.kundalik;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Nonushta, tushlik yoki kechki ovqat vaqtida ishga tushadi. */
public class MealReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent intent) {
        int i = intent.getIntExtra("meal", -1);
        if (i < 0 || i > 2) return;
        Reminder.notifyMeal(c, i);
        Reminder.scheduleMeal(c, i, 60000);   // ertangi shu vaqt
    }
}
