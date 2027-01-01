package com.mohammed.calculator;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

public class CalcWidgetProvider extends AppWidgetProvider {
    private static PendingIntent modeIntent(Context context, String mode, int requestCode) {
        Intent intent = new Intent(context, MainActivity.class);
        intent.putExtra("calc_mode", mode);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK
            | Intent.FLAG_ACTIVITY_SINGLE_TOP
            | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        return PendingIntent.getActivity(
            context,
            requestCode,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        for (int widgetId : appWidgetIds) {
            RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.calc_widget);
            views.setOnClickPendingIntent(R.id.widget_btn_std, modeIntent(context, "std", 901));
            views.setOnClickPendingIntent(R.id.widget_btn_sci, modeIntent(context, "sci", 902));
            views.setOnClickPendingIntent(R.id.widget_btn_graph, modeIntent(context, "graph", 903));
            views.setOnClickPendingIntent(R.id.widget_btn_tools, modeIntent(context, "tools", 904));
            appWidgetManager.updateAppWidget(widgetId, views);
        }
    }
}
